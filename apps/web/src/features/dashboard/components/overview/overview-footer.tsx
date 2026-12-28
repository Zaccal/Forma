import { formatDate } from '../../utils/format-date'
import { useDashboard } from './overview-context'
import RecentIssuance from '../ui/recent-issuance'
import ReplacementAlerts from '../ui/replacement-alerts'

export function OverviewFooter() {
  const { data } = useDashboard()

  return (
    <>
      <p className="text-xs leading-relaxed text-muted-foreground">
        Демонстрационный обзор. Показатели и выгрузка рассчитаны по примерным данным на{' '}
        {formatDate(data.asOf, true)}.
      </p>
    </>
  )
}

export function OverviewReplacementAlerts() {
  const { departmentId, summary } = useDashboard()

  return <ReplacementAlerts key={departmentId} rows={summary.alerts} />
}

export function OverviewRecentIssuance() {
  const { summary } = useDashboard()

  return <RecentIssuance rows={summary.recent} />
}
