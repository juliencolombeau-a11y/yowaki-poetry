import { eq } from 'drizzle-orm'
import { db, schema } from 'hub:db'

export async function findUserByEmail(email: string) {
  const rows = await db
    .select({
      id: schema.users.id,
      email: schema.users.email,
      passwordHash: schema.users.passwordHash,
      role: schema.users.role,
    })
    .from(schema.users)
    .where(eq(schema.users.email, email))
    .limit(1)

  return rows[0] ?? null
}

export async function requireAdmin(event: Parameters<typeof requireUserSession>[0]) {
  const session = await requireUserSession(event)

  if (session.user?.role !== 'admin') {
    throw createError({ statusCode: 403, statusMessage: 'Droits administrateur requis.' })
  }

  return session
}
