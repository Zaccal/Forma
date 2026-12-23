import { Button } from '@Forma/ui/components/button'
import { IconDownload } from '@tabler/icons-react'
import { useDashboard } from './overview-context'

interface OverviewHeaderProps {
  children?: React.ReactElement | React.ReactElement[]
}

export function OverviewHeader({ children }: OverviewHeaderProps) {
  return <div className="flex flex-wrap items-start justify-between gap-4 pt-3">{children}</div>
}

export function OverviewHeading() {
  return (
    <div>
      <div className="mb-2 flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
        <span>Обеспечение спецодеждой</span>
        <span className="border px-2 py-0.5 text-xs normal-case tracking-normal">Демо-данные</span>
      </div>
      <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Всё под контролем</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Состояние складов, сроки замены и потребности ваших участков.
      </p>
    </div>
  )
}

export function OverviewExport() {
  const { demand, exportDemand } = useDashboard()

  return (
    <Button size="xl" disabled={demand.length === 0} onClick={exportDemand}>
      <IconDownload aria-hidden="true" />
      Выгрузить потребность
    </Button>
  )
}
