import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from '@Forma/ui/components/table'
import StatusBadge from '../../../dashboard/components/ui/status-badge'
import { norms } from '../../lib/constants'
import { dateLabel } from '../../utils/date-label'
import { issueDetails } from '../../utils/issue-details'
import type { Employee } from '../../types'

function Records({ columns, children }: { columns: string[]; children: React.ReactNode }) {
  return (
    <Table
      className="text-sm [&_td]:p-4 [&_th]:px-4"
      containerProps={{ className: 'border bg-card' }}
    >
      <TableHeader className="bg-muted/50">
        <TableRow>
          {columns.map(label => (
            <TableHead key={label}>{label}</TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>{children}</TableBody>
    </Table>
  )
}
export function Issued({ employee }: { employee: Employee }) {
  if (!employee.issues.length)
    return (
      <p className="border bg-card p-8 text-center text-sm text-muted-foreground">
        СИЗ ещё не выдавались.
      </p>
    )
  return (
    <Records columns={['СИЗ', 'Размер', 'Выдано', 'Заменить до', 'Статус']}>
      {employee.issues.map(issueDetails).map(item => (
        <TableRow key={item.item}>
          <TableCell className="font-medium">{item.name}</TableCell>
          <TableCell>{item.size}</TableCell>
          <TableCell>{dateLabel(item.issued)}</TableCell>
          <TableCell>{dateLabel(item.deadline)}</TableCell>
          <TableCell>
            <StatusBadge status={item.status}>
              {{ valid: 'Действует', soon: 'Скоро замена', overdue: 'Просрочено' }[item.status]}
            </StatusBadge>
          </TableCell>
        </TableRow>
      ))}
    </Records>
  )
}
export function Norms({ employee }: { employee: Employee }) {
  return (
    <Records columns={['СИЗ', 'Норма', 'Срок носки', 'Выдача']}>
      {Object.entries(norms).map(([key, norm]) => (
        <TableRow key={key}>
          <TableCell className="font-medium">{norm.name}</TableCell>
          <TableCell>{norm.quantity}</TableCell>
          <TableCell>{norm.months} мес.</TableCell>
          <TableCell>
            {employee.issues.some(issue => issue.item === key) ? (
              'Выдано'
            ) : (
              <span className="text-destructive">Не выдано</span>
            )}
          </TableCell>
        </TableRow>
      ))}
    </Records>
  )
}
export function History({ employee }: { employee: Employee }) {
  const events = [
    ...employee.history,
    ...employee.issues.map(issueDetails).map(item => ({
      date: item.issued,
      action: `Выдача · ${item.name}${item.size === '—' ? '' : ' · ' + item.size}`,
    })),
  ].sort((a, b) => b.date.localeCompare(a.date))
  return (
    <ol className="divide-y border bg-card">
      {events.map(({ date, action }, i) => (
        <li className="flex gap-6 p-4 text-sm" key={i}>
          <time dateTime={date} className="text-muted-foreground tabular-nums">
            {dateLabel(date)}
          </time>
          {action}
        </li>
      ))}
    </ol>
  )
}
