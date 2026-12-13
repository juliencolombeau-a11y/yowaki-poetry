import { sql, type SQL, type SQLWrapper } from 'drizzle-orm'

export function normalizeSearchTerm(value: string) {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/œ/g, 'oe')
    .replace(/æ/g, 'ae')
    .replace(/[’‘]/g, '\'')
}

export function containsNormalized(column: SQLWrapper, term: string): SQL {
  return sql`instr(${column}, ${normalizeSearchTerm(term)}) > 0`
}
