import { normalizeSearchTerm } from './search'

interface SearchablePoem {
  title: string
  body: string
  excerpt?: string | null
  collection?: string | null
  stanza?: string | null
}

export function buildPoemSearchFields(poem: SearchablePoem) {
  const normalize = (value: string | null | undefined) => (value ? normalizeSearchTerm(value) : '')

  return {
    searchTitle: normalize(poem.title),
    searchText: [poem.title, poem.body, poem.excerpt, poem.collection, poem.stanza]
      .filter((value): value is string => Boolean(value))
      .map((value) => normalizeSearchTerm(value))
      .join('\n'),
  }
}
