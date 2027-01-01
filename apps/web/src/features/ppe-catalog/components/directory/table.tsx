import Link from 'next/link'
import { Button } from '@Forma/ui/components/button'
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@Forma/ui/components/empty'
import { IconHelmet } from '@tabler/icons-react'
import { useTable } from '@tanstack/react-table'
import DataTable from '@/components/data-table'
import { features } from '@/components/data-table/features'
import { usePpeCatalog } from '../../hooks/use-ppe-catalog'
import { categories, defaultFilters, seasons } from '../../lib/constants'
import PpeActions from '../ppe-actions'
import PpeStatus from '../ppe-status'
import { columns } from './columns'

const dropdowns = [
  {
    name: 'category',
    label: 'Категория',
    items: [
      { value: '', label: 'Все категории' },
      ...categories.map(value => ({ value, label: value })),
    ],
  },
  {
    name: 'season',
    label: 'Сезонность',
    items: [{ value: '', label: 'Все сезоны' }, ...seasons.map(value => ({ value, label: value }))],
  },
  {
    name: 'status',
    label: 'Статус позиции',
    items: [
      { value: '', label: 'Все статусы' },
      { value: 'active', label: 'Активные' },
      { value: 'archived', label: 'В архиве' },
    ],
  },
]

export default function PpeTable() {
  const { items, columnFilters, setColumnFilters, open } = usePpeCatalog()
  const table = useTable({
    features,
    columns,
    data: items,
    getRowId: item => item.id,
    state: { columnFilters },
    onColumnFiltersChange: setColumnFilters,
  })
  const count = table.getRowModel().rows.length

  return (
    <>
      <DataTable.Filters
        table={table}
        defaultFilters={defaultFilters}
        dropdowns={dropdowns}
        searchLabel="Поиск по наименованию или артикулу"
        placeholder="Наименование или артикул"
        className="xl:grid-cols-[minmax(12rem,1fr)_15rem_12rem_10rem_auto]"
      />
      {!count ? (
        <Empty className="border-t">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <IconHelmet aria-hidden />
            </EmptyMedia>
            <EmptyTitle>Позиции не найдены</EmptyTitle>
            <EmptyDescription>
              {items.length
                ? 'Попробуйте изменить поиск или фильтры.'
                : 'Добавьте первую позицию в справочник предприятия.'}
            </EmptyDescription>
          </EmptyHeader>
          <Button
            variant="outline"
            onClick={() => (items.length ? table.resetColumnFilters(true) : open({ type: 'add' }))}
          >
            {items.length ? 'Показать все позиции' : 'Добавить СИЗ'}
          </Button>
        </Empty>
      ) : (
        <DataTable.Rows table={table}>
          {item => (
            <>
              <Link href={`/ppe-catalog/${item.id}`} className="min-w-0 space-y-2 wrap-anywhere">
                <p className="font-medium">{item.name}</p>
                <p className="text-xs text-muted-foreground">
                  {item.article} · {item.category}
                </p>
                <p>
                  {item.unit} · {item.wearMonths} мес. · {item.season}
                </p>
                <PpeStatus item={item} />
              </Link>
              <PpeActions item={item} />
            </>
          )}
        </DataTable.Rows>
      )}
      <div className="border-t px-4 py-3 text-sm text-muted-foreground" role="status">
        Найдено позиций: {count} из {items.length}
      </div>
    </>
  )
}
