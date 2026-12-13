import { describe, expect, it } from 'vitest'
import { normalizeSearchTerm } from '../server/utils/search'

describe('normalizeSearchTerm', () => {
  it('supprime les accents et la casse', () => {
    expect(normalizeSearchTerm('Été à Paris')).toBe('ete a paris')
  })

  it('convertit les ligatures', () => {
    expect(normalizeSearchTerm('Cœur et œuvre')).toBe('coeur et oeuvre')
    expect(normalizeSearchTerm('Æther')).toBe('aether')
  })

  it('uniformise les apostrophes', () => {
    expect(normalizeSearchTerm('L’amour d‘été')).toBe("l'amour d'ete")
  })

  it('laisse le texte simple intact', () => {
    expect(normalizeSearchTerm('un poeme ordinaire')).toBe('un poeme ordinaire')
  })
})
