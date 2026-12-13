import { eq } from 'drizzle-orm'
import { createError, getRequestHeaders, getRequestIP, setResponseHeader, type H3Event } from 'h3'
import { db, schema } from 'hub:db'

interface RateLimitOptions {
  max: number
  windowSeconds: number
  identifier?: string
}

async function hashValue(value: string) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value))
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('')
}

function requestFingerprint(event: H3Event, identifier?: string) {
  const headers = getRequestHeaders(event)
  const cloudflareRequest = (event.context.cloudflare as
    | { request?: { headers?: Headers } }
    | undefined)?.request
  const ip = cloudflareRequest?.headers?.get('cf-connecting-ip')
    || headers['cf-connecting-ip']
    || getRequestIP(event, { xForwardedFor: true })
    || ''

  return ip || identifier || 'unknown'
}

async function rateLimitKey(bucket: string, fingerprint: string) {
  return `${bucket}:${await hashValue(fingerprint)}`
}

export async function enforceRateLimit(event: H3Event, bucket: string, options: RateLimitOptions) {
  const key = await rateLimitKey(bucket, requestFingerprint(event, options.identifier))
  const now = Math.floor(Date.now() / 1000)

  const [existing] = await db
    .select({
      windowStart: schema.authRateLimits.windowStart,
      count: schema.authRateLimits.count,
    })
    .from(schema.authRateLimits)
    .where(eq(schema.authRateLimits.key, key))
    .limit(1)

  if (!existing || now - existing.windowStart >= options.windowSeconds) {
    await db
      .insert(schema.authRateLimits)
      .values({ key, windowStart: now, count: 1, updatedAt: now })
      .onConflictDoUpdate({
        target: schema.authRateLimits.key,
        set: { windowStart: now, count: 1, updatedAt: now },
      })
    return
  }

  if (existing.count >= options.max) {
    const retryAfter = Math.max(options.windowSeconds - (now - existing.windowStart), 1)
    setResponseHeader(event, 'Retry-After', retryAfter)
    throw createError({
      statusCode: 429,
      statusMessage: 'Trop de tentatives de connexion. Réessaie dans quelques minutes.',
    })
  }

  await db
    .update(schema.authRateLimits)
    .set({ count: existing.count + 1, updatedAt: now })
    .where(eq(schema.authRateLimits.key, key))
}

export async function resetRateLimit(event: H3Event, bucket: string, identifier?: string) {
  const key = await rateLimitKey(bucket, requestFingerprint(event, identifier))
  await db.delete(schema.authRateLimits).where(eq(schema.authRateLimits.key, key))
}
