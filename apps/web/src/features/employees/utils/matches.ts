import type { emptyFilters } from '../lib/constants'
import type { Employee } from '../types'
import { coverage } from './coverage'
import { shortName } from './short-name'

export function matches(employee: Employee, filters: typeof emptyFilters) {
  const normalize = (value: string) =>
    value.toLowerCase().replace(/[.\s]/g, '').replaceAll('ё', 'е')
  const query = normalize(filters.search)
  return (
    (!filters.site || filters.site === employee.site) &&
    (!filters.role || filters.role === employee.role) &&
    (!filters.status || filters.status === coverage(employee)) &&
    [employee.name, shortName(employee.name), employee.employeeId].some(text =>
      normalize(text).includes(query),
    )
  )
}
