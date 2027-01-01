import type { Sizes } from '../types'

export const snapshot = '2026-12-25'

export const labels = {
  valid: 'Обеспечен',
  soon: 'Скоро замена',
  overdue: 'Требуется замена',
  missing: 'Не обеспечен',
}

export const sizeLabels: Record<keyof Sizes, string> = {
  clothes: 'Размер одежды',
  height: 'Рост, см',
  shoes: 'Размер обуви',
  gloves: 'Размер перчаток',
  hat: 'Размер головного убора',
}

export const norms = {
  suit: { name: 'Костюм х/б', quantity: '1 комплект', months: 12 },
  boots: { name: 'Ботинки', quantity: '1 пара', months: 12 },
  helmet: { name: 'Каска', quantity: '1 шт.', months: 24 },
}

export function employeeFilters(archived: boolean) {
  return [{ id: 'archived', value: archived }]
}
