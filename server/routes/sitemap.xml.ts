import { asc } from 'drizzle-orm'
import { db, schema } from 'hub:db'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event)
  const baseUrl = String(config.public.siteUrl || '').replace(/\/$/, '')

  const poems = await db
    .select({
      id: schema.poems.id,
      updatedAt: schema.poems.updatedAt,
    })
    .from(schema.poems)
    .orderBy(asc(schema.poems.id))

  const urls = [
    `<url><loc>${baseUrl}/</loc></url>`,
    ...poems.map((poem) => {
      const lastmod = poem.updatedAt instanceof Date
        ? poem.updatedAt.toISOString()
        : new Date(poem.updatedAt).toISOString()
      return `<url><loc>${baseUrl}/poems/${poem.id}</loc><lastmod>${lastmod}</lastmod></url>`
    }),
  ]

  setResponseHeaders(event, {
    'Content-Type': 'application/xml; charset=utf-8',
    'Cache-Control': 'public, max-age=3600',
  })

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
  ].join('\n')
})
