import { describe, expect, it } from 'vitest'
import { normalizeEmail, validatePassword } from '../server/utils/password'

function expectValidationError(run: () => unknown) {
  try {
    run()
  }
  catch (error) {
    expect((error as { statusCode?: number }).statusCode).toBe(422)
    return
  }
  throw new Error('Une erreur de validation était attendue.')
}

describe('normalizeEmail', () => {
  it('nettoie et met en minuscules', () => {
    expect(normalizeEmail('  Admin@Example.COM ')).toBe('admin@example.com')
  })

  it('renvoie une chaîne vide pour une valeur non textuelle', () => {
    expect(normalizeEmail(42)).toBe('')
  })
})

describe('validatePassword', () => {
  it('accepte un mot de passe robuste', () => {
    expect(validatePassword('Abcdefgh1234!')).toBe('Abcdefgh1234!')
  })

  it('refuse un mot de passe trop court', () => {
    expectValidationError(() => validatePassword('Abcdef1234!'))
  })

  it('refuse un mot de passe trop long', () => {
    expectValidationError(() => validatePassword(`${'A'.repeat(121)}abc1234!`))
  })

  it('refuse un mot de passe trop simple', () => {
    expectValidationError(() => validatePassword('abcdefghijkl'))
  })
})
