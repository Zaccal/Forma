import {
  Empty,
  EmptyHeader,
  EmptyDescription,
  EmptyMedia,
  EmptyTitle,
} from '@Forma/ui/components/empty'
import {
  Table,
  TableCaption,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from '@Forma/ui/components/table'
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from '@Forma/ui/components/card'
import { useState } from 'react'
import { IconChevronLeft, IconChevronRight, IconShieldCheck } from '@tabler/icons-react'
import { Button } from '@Forma/ui/components/button'
import { cn } from '@Forma/ui/lib/utils'
import type { IssuanceRow } from '../../types'
import { formatDate } from '../../utils/format-date'
import StatusBadge from './status-badge'
import IssuanceMobileList from './issuance-mobile-list'

const PAGE_SIZE = 5 as const
type Filter = 'all' | 'overdue' | 'soon'

export default function ReplacementAlerts({ rows }: { rows: IssuanceRow[] }) {
  const [filter, setFilter] = useState<Filter>('all')
  const [page, setPage] = useState(0)
  const filtered = rows.filter(row => filter === 'all' || row.status === filter)
  const lastPage = Math.max(0, Math.ceil(filtered.length / PAGE_SIZE) - 1)
  const currentPage = Math.min(page, lastPage)
  const visibleRows = filtered.slice(currentPage * PAGE_SIZE, (currentPage + 1) * PAGE_SIZE)
  const filters = [
    { id: 'all', label: 'Все', count: rows.length },
    {
      id: 'overdue',
      label: 'Нужна замена',
      count: rows.filter(row => row.status === 'overdue').length,
    },
    {
      id: 'soon',
      label: 'В течение 30 дней',
      count: rows.filter(row => row.status === 'soon').length,
    },
  ] as const

  return (
    <Card
      className="min-w-0 gap-0 border py-0 ring-0"
      role="region"
      aria-labelledby="replacements-title"
    >
      <CardHeader className="flex flex-wrap items-center justify-between gap-4 border-b p-4 sm:p-5">
        <div className="min-w-0">
          <CardTitle className="font-sans text-base font-semibold">
            <h2 id="replacements-title">Контроль сроков носки</h2>
          </CardTitle>
          <CardDescription className="mt-1 text-sm">
            Сотрудники, которым требуется или скоро потребуется замена
          </CardDescription>
        </div>
        <div
          className="flex w-full min-w-0 flex-wrap gap-1 sm:w-auto"
          role="group"
          aria-label="Статус замены"
        >
          {filters.map(item => (
            <Button
              key={item.id}
              variant={filter === item.id ? 'secondary' : 'ghost'}
              className="h-auto min-h-11 max-w-full flex-auto whitespace-normal py-2 text-sm sm:min-h-9 sm:flex-none"
              aria-pressed={filter === item.id}
              onClick={() => {
                setFilter(item.id)
                setPage(0)
              }}
            >
              {item.label}
              <span className="ml-1 text-muted-foreground tabular-nums">{item.count}</span>
            </Button>
          ))}
        </div>
      </CardHeader>
      {filtered.length === 0 ? (
        <Empty className="px-5 py-12" role="status">
          <EmptyHeader>
            <EmptyMedia>
              <IconShieldCheck aria-hidden="true" className="size-9 text-success" />
            </EmptyMedia>
            <EmptyTitle className="font-sans">Нет СИЗ, требующих внимания</EmptyTitle>
            <EmptyDescription>
              Для выбранного участка и статуса замена не требуется.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <>
          <CardContent className="min-w-0 px-0">
            <IssuanceMobileList rows={visibleRows} variant="replacements" />
            <Table
              className="w-full min-w-210 text-left text-sm"
              containerProps={{
                className: 'hidden md:block',
                role: 'region',
                'aria-label': 'Сроки носки сотрудников',
                tabIndex: 0,
              }}
            >
              <TableCaption className="sr-only">
                Даты выдачи, сроки носки и даты замены спецодежды
              </TableCaption>
              <TableHeader className="bg-muted/40 text-muted-foreground">
                <TableRow>
                  {[
                    'Сотрудник',
                    'Участок',
                    'Спецодежда / СИЗ',
                    'Выдано',
                    'Срок носки',
                    'Дата замены',
                  ].map(label => (
                    <TableHead key={label} scope="col" className="px-5 py-3 text-muted-foreground">
                      {label}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {visibleRows.map(row => (
                  <TableRow
                    key={row.id}
                    className={cn(
                      'hover:bg-muted/30',
                      row.status === 'overdue' && 'bg-destructive/3',
                    )}
                  >
                    <TableCell className="px-5 py-4 whitespace-normal">
                      <div className="font-medium">{row.employee}</div>
                      <div className="mt-1 text-xs text-muted-foreground">
                        {row.employeeId} · {row.role}
                      </div>
                    </TableCell>
                    <TableCell className="px-5 py-4 whitespace-nowrap">
                      {row.department.name}
                    </TableCell>
                    <TableCell className="px-5 py-4 whitespace-normal">
                      <div>{row.item.name}</div>
                      <div className="mt-1 text-xs text-muted-foreground">
                        {row.item.size} · {row.quantity} {row.item.unit}
                      </div>
                    </TableCell>
                    <TableCell className="px-5 py-4 whitespace-nowrap tabular-nums">
                      {formatDate(row.issuedAt, true)}
                    </TableCell>
                    <TableCell className="px-5 py-4 whitespace-nowrap">
                      {row.wearMonths} мес.
                    </TableCell>
                    <TableCell className="px-5 py-3 whitespace-normal">
                      <div
                        className={cn(
                          'mb-1.5 whitespace-nowrap font-medium tabular-nums',
                          row.status === 'overdue' && 'text-destructive',
                        )}
                      >
                        {formatDate(row.expiresAt, true)}
                      </div>
                      <StatusBadge status={row.status}>
                        {row.daysRemaining < 0
                          ? `Просрочено: ${Math.abs(row.daysRemaining)} дн.`
                          : row.daysRemaining === 0
                            ? 'Замена сегодня'
                            : `Через ${row.daysRemaining} дн.`}
                      </StatusBadge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
          <CardFooter className="flex-wrap justify-between gap-3 px-4 py-3 sm:px-5">
            <p className="text-sm text-muted-foreground" aria-live="polite">
              {currentPage * PAGE_SIZE + 1}–
              {Math.min((currentPage + 1) * PAGE_SIZE, filtered.length)} из {filtered.length}{' '}
              записей
            </p>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="icon"
                className="size-11 sm:size-8"
                aria-label="Предыдущая страница"
                disabled={currentPage === 0}
                onClick={() => setPage(currentPage - 1)}
              >
                <IconChevronLeft aria-hidden="true" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="size-11 sm:size-8"
                aria-label="Следующая страница"
                disabled={currentPage === lastPage}
                onClick={() => setPage(currentPage + 1)}
              >
                <IconChevronRight aria-hidden="true" />
              </Button>
            </div>
          </CardFooter>
        </>
      )}
    </Card>
  )
}
