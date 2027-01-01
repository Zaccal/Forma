import Link from 'next/link'
import { constructFilterFn, createColumnHelper } from '@tanstack/react-table'
import type { features } from '@/components/data-table/features'
import type { Employee } from '../../types'
import { coverage } from '../../utils/coverage'
import { shortName } from '../../utils/short-name'
import CoverageBadge from '../coverage-badge'
import EmployeeActions from '../employee-actions'

function normalize(value: string) {
  return value.toLowerCase().replace(/[.\s]/g, '').replaceAll('ё', 'е')
}

const column = createColumnHelper<typeof features, Employee>()

export const columns = column.columns([
  column.accessor(({ name, employeeId }) => [name, shortName(name), employeeId].map(normalize), {
    id: 'search',
    header: 'Сотрудник',
    filterFn: constructFilterFn({
      resolveFilterValue: normalize,
      filter: (values: string[], query: string) => values.some(value => value.includes(query)),
    }),
    cell: ({ row: { original: employee } }) => (
      <Link
        className="flex items-center gap-3 font-medium hover:underline"
        title={employee.name}
        href={`/employees/${employee.id}`}
      >
        <span
          aria-hidden
          className="grid size-9 place-items-center rounded-full bg-muted text-xs text-muted-foreground"
        >
          {employee.name
            .split(' ')
            .slice(0, 2)
            .map(word => word[0])
            .join('')}
        </span>
        {shortName(employee.name)}
      </Link>
    ),
  }),
  column.accessor('employeeId', {
    header: 'Таб. №',
    cell: ({ getValue }) => (
      <span className="tabular-nums text-muted-foreground">{getValue()}</span>
    ),
  }),
  column.accessor('role', { header: 'Должность', filterFn: 'equals' }),
  column.accessor('site', { header: 'Участок', filterFn: 'equals' }),
  column.accessor(coverage, {
    id: 'status',
    header: 'Статус СИЗ',
    filterFn: 'equals',
    cell: ({ row }) => <CoverageBadge employee={row.original} />,
  }),
  column.accessor(employee => Boolean(employee.archived), { id: 'archived', filterFn: 'equals' }),
  column.display({
    id: 'actions',
    header: () => <span className="sr-only">Действия</span>,
    cell: ({ row }) => <EmployeeActions employee={row.original} />,
  }),
])
