export const categories = [
  'Спецодежда',
  'Спецобувь',
  'Защита рук',
  'Защита головы',
  'Защита органов дыхания',
  'Защита глаз',
  'Прочее',
] as const

export const units = ['Комплект', 'Пара', 'Штука'] as const
export const seasons = ['Всесезонная', 'Летняя', 'Зимняя', 'Демисезонная'] as const

export const defaultFilters = {
  search: '',
  category: '',
  season: '',
  status: 'active',
}
