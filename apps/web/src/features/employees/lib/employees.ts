import { addDays, addMonths } from '../../dashboard/lib/dashboard'
import type { Employee, Coverage, Issue, Sizes } from '../types'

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

export function dateLabel(date: string) {
  return date.slice(2).split('-').reverse().join('.')
}

export function issueDetails(issue: Issue) {
  const norm = norms[issue.item]
  const deadline = addMonths(issue.issued, norm.months)
  const status =
    deadline <= snapshot ? 'overdue' : deadline <= addDays(snapshot, 30) ? 'soon' : 'valid'
  return { ...issue, name: norm.name, deadline, status } as const
}

export function coverage({ issues }: Employee): Coverage {
  if (Object.keys(norms).some(key => !issues.some(issue => issue.item === key))) return 'missing'
  const statuses = issues.map(issue => issueDetails(issue).status)
  return statuses.includes('overdue') ? 'overdue' : statuses.includes('soon') ? 'soon' : 'valid'
}

export function shortName(name: string) {
  const [surname, ...rest] = name.split(' ')
  return [surname, ...rest.map(part => part[0] + '.')].join(' ')
}

export const emptyFilters = { search: '', site: '', role: '', status: '' }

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
