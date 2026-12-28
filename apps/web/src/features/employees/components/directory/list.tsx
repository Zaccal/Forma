import Link from 'next/link'
import { Button } from '@Forma/ui/components/button'
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from '@Forma/ui/components/table'
import { useEmployees } from '../../hooks/use-employees'
import { emptyFilters } from '../../lib/constants'
import { matches } from '../../utils/matches'
import { shortName } from '../../utils/short-name'
import CoverageBadge from '../coverage-badge'
import EmployeeActions from '../employee-actions'

export default function List() {
  const { employees, archive, filters, setFilters } = useEmployees()
  const rows = employees.filter(e => Boolean(e.archived) === archive && matches(e, filters))
  if (!rows.length)
    return (
      <div className="border-t py-12 text-center text-sm text-muted-foreground">
        <p>{archive ? 'В архиве нет подходящих записей' : 'Сотрудники не найдены'}</p>
        {Object.values(filters).some(Boolean) && (
          <Button variant="link" onClick={() => setFilters(emptyFilters)}>
            Сбросить фильтры
          </Button>
        )}
      </div>
    )
  return (
    <>
      <Table
        className="text-sm [&_td]:px-4 [&_td]:py-3 [&_th]:px-4"
        containerProps={{ className: 'hidden lg:block' }}
      >
        <TableHeader className="border-t bg-muted/50 [&_th]:text-muted-foreground">
          <TableRow>
            {['Сотрудник', 'Таб. №', 'Должность', 'Участок', 'Статус СИЗ'].map(label => (
              <TableHead key={label}>{label}</TableHead>
            ))}
            <TableHead>
              <span className="sr-only">Действия</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map(e => (
            <TableRow key={e.id}>
              <TableCell>
                <Link
                  className="flex items-center gap-3 font-medium hover:underline"
                  title={e.name}
                  href={`/dashboard/employees/${e.id}`}
                >
                  <span
                    aria-hidden
                    className="grid size-9 place-items-center rounded-full bg-muted text-xs text-muted-foreground"
                  >
                    {e.name
                      .split(' ')
                      .slice(0, 2)
                      .map(word => word[0])
                      .join('')}
                  </span>
                  {shortName(e.name)}
                </Link>
              </TableCell>
              <TableCell className="tabular-nums text-muted-foreground">{e.employeeId}</TableCell>
              <TableCell>{e.role}</TableCell>
              <TableCell>{e.site}</TableCell>
              <TableCell>
                <CoverageBadge employee={e} />
              </TableCell>
              <TableCell className="text-right">
                <EmployeeActions employee={e} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <ul className="lg:hidden">
        {rows.map(e => (
          <li key={e.id} className="flex justify-between gap-2 border-t p-4 text-sm">
            <Link className="min-w-0 space-y-2 wrap-anywhere" href={`/dashboard/employees/${e.id}`}>
              <p className="font-medium">{e.name}</p>
              <p className="text-muted-foreground">
                № {e.employeeId} · {e.role} · {e.site}
              </p>
              <CoverageBadge employee={e} />
            </Link>
            <EmployeeActions employee={e} />
          </li>
        ))}
      </ul>
      <div className="border-t px-4 py-3 text-sm text-muted-foreground" aria-live="polite">
        Найдено сотрудников · {rows.length}
      </div>
    </>
  )
}
