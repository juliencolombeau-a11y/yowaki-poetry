import { findUserByEmail } from '../../utils/auth'
import { normalizeEmail } from '../../utils/password'
import { enforceRateLimit, resetRateLimit } from '../../utils/rate-limit'

const loginRateLimit = {
  max: 10,
  windowSeconds: 15 * 60,
}

export default defineEventHandler(async (event) => {
  const body = await readBody<{ email?: unknown, password?: unknown }>(event)
  const email = normalizeEmail(body?.email)
  const password = typeof body?.password === 'string' ? body.password : ''

  await enforceRateLimit(event, 'login', {
    ...loginRateLimit,
    identifier: email || 'anonymous',
  })

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !password) {
    throw createError({ statusCode: 422, statusMessage: 'Adresse e-mail ou mot de passe invalide.' })
  }

  const user = await findUserByEmail(email)
  const passwordMatches = user ? await verifyPassword(user.passwordHash, password) : false

  if (!user || !passwordMatches) {
    throw createError({ statusCode: 401, statusMessage: 'Adresse e-mail ou mot de passe incorrect.' })
  }

  await setUserSession(event, {
    user: { id: user.id, email: user.email, role: user.role },
    loggedInAt: new Date(),
  })

  await resetRateLimit(event, 'login', email)

  return { user: { id: user.id, email: user.email, role: user.role } }
})
