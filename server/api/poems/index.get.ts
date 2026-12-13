import { and, asc, count, desc, eq, exists, inArray, isNull } from 'drizzle-orm'
import { db, schema } from 'hub:db'
import { containsNormalized } from '../../utils/search'

const pageSize = 24

export default defineEventHandler(async (event) => {
  const query = getQuery(event)
  const search = typeof query.search === 'string' ? query.search.trim() : ''
  const collection = typeof query.collection === 'string' ? query.collection.trim() : ''
  const form = typeof query.form === 'string' ? query.form.trim() : ''
  const language = typeof query.language === 'string' ? query.language.trim() : ''
  const theme = typeof query.theme === 'string' ? query.theme.trim() : ''
  const meter = typeof query.meter === 'string' ? query.meter.trim() : ''
  const rhymeScheme = typeof query.rhymeScheme === 'string' ? query.rhymeScheme.trim() : ''
  const contentType = query.contentType === 'poem' || query.contentType === 'document'
    ? query.contentType
    : ''
  const calligram = query.calligram === 'true'
  const sort = typeof query.sort === 'string' ? query.sort : 'date-desc'
  const parsedPage = Number(query.page)
  const page = Number.isInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1
  const offset = (page - 1) * pageSize

  const filters = [
    search
      ? containsNormalized(schema.poems.searchText, search)
      : undefined,
    collection ? eq(schema.poems.collection, collection) : undefined,
    form ? eq(schema.poems.form, form) : undefined,
    language
      ? exists(
          db
            .select({ poemId: schema.poemLanguages.poemId })
            .from(schema.poemLanguages)
            .innerJoin(schema.languages, eq(schema.languages.id, schema.poemLanguages.languageId))
            .where(
              and(
                eq(schema.poemLanguages.poemId, schema.poems.id),
                eq(schema.languages.name, language),
              ),
            ),
        )
      : undefined,
    theme
      ? exists(
          db
            .select({ poemId: schema.poemThemes.poemId })
            .from(schema.poemThemes)
            .innerJoin(schema.themes, eq(schema.themes.id, schema.poemThemes.themeId))
            .where(
              and(
                eq(schema.poemThemes.poemId, schema.poems.id),
                eq(schema.themes.name, theme),
              ),
            ),
        )
      : undefined,
    meter ? eq(schema.poems.meter, meter) : undefined,
    rhymeScheme ? eq(schema.poems.rhymeScheme, rhymeScheme) : undefined,
    contentType ? eq(schema.poems.contentType, contentType) : undefined,
    calligram ? eq(schema.poems.isCalligram, true) : undefined,
  ].filter(Boolean)
  const where = filters.length > 0 ? and(...filters) : undefined
  const isTitleSort = sort === 'title-asc' || sort === 'title-desc'

  const [poems, countRows] = await Promise.all([
    (isTitleSort
      ? db
        .select({
          id: schema.poems.id,
          documentOrder: schema.poems.documentOrder,
          title: schema.poems.title,
          contentType: schema.poems.contentType,
          excerpt: schema.poems.excerpt,
          collection: schema.poems.collection,
          form: schema.poems.form,
          meter: schema.poems.meter,
          rhymeScheme: schema.poems.rhymeScheme,
          isCalligram: schema.poems.isCalligram,
        })
        .from(schema.poems)
        .where(where)
      : db
      .select({
        id: schema.poems.id,
        documentOrder: schema.poems.documentOrder,
        title: schema.poems.title,
        contentType: schema.poems.contentType,
        excerpt: schema.poems.excerpt,
        collection: schema.poems.collection,
        form: schema.poems.form,
        meter: schema.poems.meter,
        rhymeScheme: schema.poems.rhymeScheme,
        isCalligram: schema.poems.isCalligram,
      })
      .from(schema.poems)
      .where(where)
      .orderBy(
        asc(isNull(schema.poems.creationDate)),
        sort === 'date-asc' ? asc(schema.poems.creationDate) : desc(schema.poems.creationDate),
        sort === 'date-asc' ? asc(schema.poems.documentOrder) : desc(schema.poems.documentOrder),
      )
      .limit(pageSize)
      .offset(offset)),
    db.select({ total: count() }).from(schema.poems).where(where),
  ])

  const collator = new Intl.Collator('fr', { sensitivity: 'base', numeric: true })
  const sortedPoems = isTitleSort
    ? poems
      .sort((left, right) => {
        const titleOrder = collator.compare(left.title, right.title)
        const order = titleOrder || left.documentOrder - right.documentOrder
        return sort === 'title-desc' ? -order : order
      })
      .slice(offset, offset + pageSize)
    : poems

  const poemIds = sortedPoems.map((poem) => poem.id)
  const [languages, themes, images] = await Promise.all([
    poemIds.length > 0
      ? db
          .select({
            poemId: schema.poemLanguages.poemId,
            name: schema.languages.name,
          })
          .from(schema.poemLanguages)
          .innerJoin(schema.languages, eq(schema.languages.id, schema.poemLanguages.languageId))
          .where(inArray(schema.poemLanguages.poemId, poemIds))
      : [],
    poemIds.length > 0
      ? db
          .select({
            poemId: schema.poemThemes.poemId,
            name: schema.themes.name,
          })
          .from(schema.poemThemes)
          .innerJoin(schema.themes, eq(schema.themes.id, schema.poemThemes.themeId))
          .where(inArray(schema.poemThemes.poemId, poemIds))
      : [],
    poemIds.length > 0
      ? db
          .select({
            poemId: schema.media.poemId,
            url: schema.media.cloudinaryUrl,
            originalFilename: schema.media.originalFilename,
          })
          .from(schema.media)
          .where(and(
            inArray(schema.media.poemId, poemIds),
            eq(schema.media.kind, 'image'),
          ))
      : [],
  ])

  const languagesByPoem = new Map<number, string[]>()
  for (const item of languages) {
    const names = languagesByPoem.get(item.poemId) ?? []
    names.push(item.name)
    languagesByPoem.set(item.poemId, names)
  }

  const themesByPoem = new Map<number, string[]>()
  for (const item of themes) {
    const names = themesByPoem.get(item.poemId) ?? []
    names.push(item.name)
    themesByPoem.set(item.poemId, names)
  }

  const imagesByPoem = new Map(images.map((image) => [image.poemId, image]))

  const total = countRows[0]?.total ?? 0
  return {
    data: sortedPoems.map((poem) => ({
      ...poem,
      languages: languagesByPoem.get(poem.id) ?? [],
      themes: themesByPoem.get(poem.id) ?? [],
      image: imagesByPoem.get(poem.id) ?? null,
    })),
    pagination: {
      page,
      pageSize,
      total,
      totalPages: Math.ceil(total / pageSize),
    },
  }
})
