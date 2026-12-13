import { describe, expect, it } from 'vitest'
import { buildPoemSearchFields } from '../server/utils/poem-search'

describe('buildPoemSearchFields', () => {
  it('normalise le titre et le texte cherchable', () => {
    const fields = buildPoemSearchFields({
      title: 'Été brûlant',
      body: 'Un amour d’été à Paris',
      excerpt: 'Un extrait',
      collection: 'Saisons',
      stanza: 'Quatrains',
    })

    expect(fields.searchTitle).toBe('ete brulant')
    expect(fields.searchText).toBe("ete brulant\nun amour d'ete a paris\nun extrait\nsaisons\nquatrains")
  })

  it('ignore les champs vides', () => {
    const fields = buildPoemSearchFields({
      title: 'Tristesse',
      body: 'Le ciel pleure',
      excerpt: null,
      collection: null,
    })

    expect(fields.searchText).toBe('tristesse\nle ciel pleure')
  })
})
