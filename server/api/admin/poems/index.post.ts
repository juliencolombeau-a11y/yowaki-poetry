import { desc } from 'drizzle-orm'
import { db, schema } from 'hub:db'
import { requireAdmin } from '../../../utils/auth'
import { normalizePoemLanguages, replacePoemLanguages } from '../../../utils/poem-languages'
import { normalizePoemThemes, replacePoemThemes } from '../../../utils/poem-themes'
import { buildPoemSearchFields } from '../../../utils/poem-search'

function nullableText(value: unknown): string | null {
  if (value === null || value === undefined) {
    return null
  }
  if (typeof value !== 'string') {
    throw createError({ statusCode: 422, statusMessage: 'Une métadonnée textuelle est invalide.' })
  }
  return value.trim() || null
}

export default defineEventHandler(async (event) => {
  await requireAdmin(event)

  const body = await readBody<Record<string, unknown>>(event)
  if (!body || typeof body.title !== 'string' || !body.title.trim()) {
    throw createError({ statusCode: 422, statusMessage: 'Le titre est obligatoire.' })
  }
  if (typeof body.body !== 'string') {
    throw createError({ statusCode: 422, statusMessage: 'Le texte de la ressource est invalide.' })
  }
  const contentType = body.contentType === undefined ? 'poem' : body.contentType
  if (contentType !== 'poem' && contentType !== 'document') {
    throw createError({ statusCode: 422, statusMessage: 'Le type de ressource est invalide.' })
  }
  if (contentType === 'poem' && !body.body.trim()) {
    throw createError({ statusCode: 422, statusMessage: 'Le texte du poème est obligatoire.' })
  }
  if (body.isCalligram !== undefined && typeof body.isCalligram !== 'boolean') {
    throw createError({ statusCode: 422, statusMessage: 'Le champ calligramme est invalide.' })
  }
  if (body.ratingsEnabled !== undefined && body.ratingsEnabled !== true) {
    throw createError({ statusCode: 422, statusMessage: 'Les notes sont activées par défaut à la création.' })
  }
  if (body.commentsEnabled !== undefined && body.commentsEnabled !== true) {
    throw createError({ statusCode: 422, statusMessage: 'Les commentaires sont activés par défaut à la création.' })
  }

  const languages = body.languages === undefined ? undefined : normalizePoemLanguages(body.languages)
  const themes = body.themes === undefined ? undefined : normalizePoemThemes(body.themes)

  const title = body.title.trim()
  const poemBody = body.body.trim() ? body.body : ''
  const excerpt = nullableText(body.excerpt)
  const collection = nullableText(body.collection)
  const form = nullableText(body.form)
  const stanza = nullableText(body.stanza)
  const meter = nullableText(body.meter)
  const rhymeScheme = nullableText(body.rhymeScheme)
  const creationDate = nullableText(body.creationDate)
  const notes = nullableText(body.notes)
  const searchFields = buildPoemSearchFields({
    title,
    body: poemBody,
    excerpt,
    collection,
    stanza,
  })

  const [lastPoem] = await db
    .select({ documentOrder: schema.poems.documentOrder })
    .from(schema.poems)
    .orderBy(desc(schema.poems.documentOrder))
    .limit(1)

  const now = new Date()
  const [poem] = await db
    .insert(schema.poems)
    .values({
      documentOrder: (lastPoem?.documentOrder ?? 0) + 1,
      title,
      body: poemBody,
      excerpt,
      collection,
      form,
      stanza,
      meter,
      rhymeScheme,
      creationDate,
      notes,
      ...searchFields,
      isCalligram: body.isCalligram === true,
      contentType,
      createdAt: now,
      updatedAt: now,
    })
    .returning()

  if (!poem) {
    throw createError({ statusCode: 500, statusMessage: 'Impossible de créer le poème.' })
  }

  if (languages !== undefined) {
    await replacePoemLanguages(poem.id, languages)
  }

  if (themes !== undefined) {
    await replacePoemThemes(poem.id, themes)
  }

  setResponseStatus(event, 201)
  return poem
})
