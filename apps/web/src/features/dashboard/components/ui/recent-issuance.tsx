import { Empty, EmptyHeader, EmptyDescription } from '@Forma/ui/components/empty'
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
} from '@Forma/ui/components/card'
import { IconPackageExport } from '@tabler/icons-react'
import { formatDate } from '../../utils/format-date'
import type { IssuanceRow } from '../../types'
import IssuanceMobileList from './issuance-mobile-list'

interface RecentIssuanceProps {
  rows: IssuanceRow[]
}

export default function RecentIssuance({ rows }: RecentIssuanceProps) {
  return (
    <Card
      className="min-w-0 gap-0 border py-0 ring-0"
      role="region"
      aria-labelledby="issuance-title"
    >
      <CardHeader className="flex flex-wrap items-center justify-between gap-2 border-b p-4 sm:p-5">
        <div className="min-w-0">
          <CardTitle className="font-sans text-base font-semibold">
            <h2 id="issuance-title">Последние выдачи</h2>
          </CardTitle>
          <CardDescription className="mt-1 text-sm">
            Пять последних операций за 30 дней
          </CardDescription>
        </div>
        <span className="text-sm text-muted-foreground">Всего операций: {rows.length}</span>
      </CardHeader>
      {rows.length === 0 ? (
        <Empty className="p-8 md:p-8" role="status">
          <EmptyHeader>
            <EmptyDescription>За последние 30 дней выдач не было.</EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <CardContent className="min-w-0 px-0">
          <IssuanceMobileList rows={rows.slice(0, 5)} variant="recent" />
          <Table
            className="w-full min-w-200 text-left text-sm"
            containerProps={{
              className: 'hidden md:block',
              role: 'region',
              'aria-label': 'Последние выдачи СИЗ',
              tabIndex: 0,
            }}
          >
            <TableCaption className="sr-only">
              Недавние выдачи с датой следующей замены и ответственным кладовщиком
            </TableCaption>
            <TableHeader className="bg-muted/40 text-muted-foreground">
              <TableRow>
                {[
                  'Дата',
                  'Сотрудник',
                  'Выдано',
                  'Участок / кладовщик',
                  'Срок носки',
                  'Следующая замена',
                ].map(label => (
                  <TableHead key={label} scope="col" className="px-5 py-3 text-muted-foreground">
                    {label}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.slice(0, 5).map(row => (
                <TableRow key={row.id} className="hover:bg-muted/30">
                  <TableCell className="px-5 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <IconPackageExport className="size-4 text-primary" aria-hidden="true" />
                      {formatDate(row.issuedAt)}
                    </div>
                  </TableCell>
                  <TableCell className="px-5 py-4 font-medium whitespace-normal">
                    {row.employee}
                  </TableCell>
                  <TableCell className="px-5 py-4 whitespace-normal">
                    {row.item.name}
                    <span className="mt-1 block text-xs text-muted-foreground">
                      {row.quantity} {row.item.unit} · {row.item.size}
                    </span>
                  </TableCell>
                  <TableCell className="px-5 py-4 whitespace-normal">
                    {row.department.name}
                    <span className="mt-1 block text-xs text-muted-foreground">
                      {row.department.keeper}
                    </span>
                  </TableCell>
                  <TableCell className="px-5 py-4 whitespace-normal">
                    {row.wearMonths} мес.
                  </TableCell>
                  <TableCell className="px-5 py-4 whitespace-nowrap tabular-nums">
                    {formatDate(row.expiresAt, true)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      )}
    </Card>
  )
}
