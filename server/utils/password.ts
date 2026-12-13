import { createError } from 'h3'

export function normalizeEmail(value: unknown): string {
  return typeof value === 'string' ? value.trim().toLowerCase() : ''
}

export function validatePassword(value: unknown): string {
  if (typeof value !== 'string' || value.length < 12 || value.length > 128) {
    throw createError({
      statusCode: 422,
      statusMessage: 'Le mot de passe doit contenir entre 12 et 128 caractères.',
    })
  }

  const characterClasses = [
    /[a-z]/,
    /[A-Z]/,
    /\d/,
    /[^A-Za-z0-9]/,
  ].filter((pattern) => pattern.test(value)).length

  if (characterClasses < 3) {
    throw createError({
      statusCode: 422,
      statusMessage:
        'Le mot de passe doit mélanger au moins trois types de caractères : minuscules, majuscules, chiffres ou symboles.',
    })
  }

  return value
}
