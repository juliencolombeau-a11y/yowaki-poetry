import { eq, inArray } from 'drizzle-orm'
import { db, schema } from 'hub:db'

export function normalizePoemThemes(value: unknown): string[] {
  if (!Array.isArray(value) || value.some((theme) => typeof theme !== 'string')) {
    throw createError({ statusCode: 422, statusMessage: 'La liste des thèmes est invalide.' })
  }

  return [...new Set(value.map((theme: string) => theme.trim()).filter(Boolean))]
}

export async function replacePoemThemes(poemId: number, value: unknown) {
  const names = normalizePoemThemes(value)

  if (names.length > 0) {
    await db
      .insert(schema.themes)
      .values(names.map((name) => ({ name })))
      .onConflictDoNothing()
  }

  const themes = names.length > 0
    ? await db
        .select({ id: schema.themes.id })
        .from(schema.themes)
        .where(inArray(schema.themes.name, names))
    : []

  if (themes.length !== names.length) {
    throw createError({ statusCode: 500, statusMessage: 'Impossible d’enregistrer les thèmes du poème.' })
  }

  await db
    .delete(schema.poemThemes)
    .where(eq(schema.poemThemes.poemId, poemId))

  if (themes.length > 0) {
    await db
      .insert(schema.poemThemes)
      .values(themes.map((theme) => ({ poemId, themeId: theme.id })))
  }
}
