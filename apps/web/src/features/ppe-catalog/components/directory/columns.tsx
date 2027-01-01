import Link from 'next/link'
import {
  constructFilterFn,
  createColumnHelper,
  filterFn_includesString,
} from '@tanstack/react-table'
import type { features } from '@/components/data-table/features'
import type { PpeItem } from '../../types'
import PpeActions from '../ppe-actions'
import PpeStatus from '../ppe-status'

function normalize(value: string) {
  return value.trim().toLocaleLowerCase('ru').replaceAll('ё', 'е')
}

const column = createColumnHelper<typeof features, PpeItem>()

export const columns = column.columns([
  column.accessor(item => `${item.name} ${item.article}`, {
    id: 'search',
    header: 'Наименование',
    filterFn: constructFilterFn({
      ...filterFn_includesString,
      resolveFilterValue: normalize,
      resolveDataValue: normalize,
    }),
    cell: ({ row: { original: item } }) => (
      <>
        <Link href={`/ppe-catalog/${item.id}`} className="font-medium hover:underline">
          {item.name}
        </Link>
        <p className="mt-1 text-xs text-muted-foreground">{item.article}</p>
      </>
    ),
  }),
  column.accessor('category', { header: 'Категория', filterFn: 'equals' }),
  column.accessor('unit', { header: 'Ед. измерения' }),
  column.accessor('wearMonths', {
    header: 'Срок носки',
    cell: ({ getValue }) => <span className="tabular-nums">{getValue()} мес.</span>,
  }),
  column.accessor('season', {
    header: 'Сезонность',
    filterFn: 'equals',
    cell: ({ getValue }) => <span className="text-muted-foreground">{getValue()}</span>,
  }),
  column.accessor(item => (item.archived ? 'archived' : 'active'), {
    id: 'status',
    header: 'Статус',
    filterFn: 'equals',
    cell: ({ row }) => <PpeStatus item={row.original} />,
  }),
  column.display({
    id: 'actions',
    header: () => <span className="sr-only">Действия</span>,
    cell: ({ row }) => <PpeActions item={row.original} />,
  }),
])
