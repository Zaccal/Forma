import type { defaultFilters } from '../lib/constants'
import type { PpeItem } from '../types'

function normalize(value: string) {
  return value.trim().toLocaleLowerCase('ru').replace(/ё/g, 'е')
}

export function matches(item: PpeItem, filters: typeof defaultFilters) {
  const search = normalize(filters.search)
  return (
    (!search || normalize(`${item.name} ${item.article}`).includes(search)) &&
    (!filters.category || item.category === filters.category) &&
    (!filters.season || item.season === filters.season) &&
    (!filters.status || (filters.status === 'archived' ? item.archived : !item.archived))
  )
}
