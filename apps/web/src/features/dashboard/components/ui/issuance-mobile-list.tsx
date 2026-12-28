import { cn } from '@Forma/ui/lib/utils'
import { formatDate } from '../../utils/format-date'
import type { IssuanceRow } from '../../types'
import StatusBadge from './status-badge'

interface IssuanceMobileListProps {
  rows: IssuanceRow[]
  variant: 'replacements' | 'recent'
}

export default function IssuanceMobileList({ rows, variant }: IssuanceMobileListProps) {
  const showStatus = variant === 'replacements'

  return (
    <ul
      className="min-w-0 divide-y md:hidden"
      aria-label={showStatus ? 'Сроки носки сотрудников' : 'Последние выдачи СИЗ'}
    >
      {rows.map(row => (
        <li
          key={row.id}
          className={cn(
            'min-w-0 space-y-3 p-4 text-sm wrap-anywhere sm:p-5',
            showStatus && row.status === 'overdue' && 'bg-destructive/3',
          )}
        >
          <div>
            <p className="font-semibold">{row.employee}</p>
            {showStatus && (
              <p className="mt-1 text-xs text-muted-foreground">
                {row.employeeId} · {row.role}
              </p>
            )}
            <p className="mt-1 text-muted-foreground">{row.department.name}</p>
          </div>
          <div>
            <p className="font-medium">{row.item.name}</p>
            <p className="mt-1 text-xs text-muted-foreground">
              {row.quantity} {row.item.unit} · Размер: {row.item.size}
            </p>
          </div>
          <dl className="grid grid-cols-2 gap-3">
            <div className="min-w-0">
              <dt className="text-xs text-muted-foreground">Выдано</dt>
              <dd className="mt-1 tabular-nums">{formatDate(row.issuedAt, true)}</dd>
            </div>
            <div className="min-w-0">
              <dt className="text-xs text-muted-foreground">Срок носки</dt>
              <dd className="mt-1">{row.wearMonths} мес.</dd>
            </div>
            <div className="col-span-2 min-w-0">
              <dt className="text-xs text-muted-foreground">Следующая замена</dt>
              <dd className="mt-1 flex flex-wrap items-center gap-2">
                <span
                  className={cn(
                    'tabular-nums',
                    showStatus && row.status === 'overdue' && 'font-medium text-destructive',
                  )}
                >
                  {formatDate(row.expiresAt, true)}
                </span>
                {showStatus && (
                  <StatusBadge status={row.status}>
                    {row.daysRemaining < 0
                      ? `Просрочено: ${Math.abs(row.daysRemaining)} дн.`
                      : row.daysRemaining === 0
                        ? 'Замена сегодня'
                        : `Через ${row.daysRemaining} дн.`}
                  </StatusBadge>
                )}
              </dd>
            </div>
            {!showStatus && (
              <div className="col-span-2 min-w-0">
                <dt className="text-xs text-muted-foreground">Кладовщик</dt>
                <dd className="mt-1">{row.department.keeper}</dd>
              </div>
            )}
          </dl>
        </li>
      ))}
    </ul>
  )
}
