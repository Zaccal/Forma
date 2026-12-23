import { useDashboard } from './overview-context'

export function OverviewSectionHeading() {
  const { selectedDepartment, summary } = useDashboard()

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm" aria-live="polite">
        <p className="font-medium">
          {selectedDepartment
            ? `${selectedDepartment.name} · ${selectedDepartment.warehouse}`
            : 'Сводка по всем участкам'}
        </p>
        <p className="text-muted-foreground">
          {summary.overdue > 0
            ? 'Красным отмечены СИЗ, которые пора заменить.'
            : 'Просроченных СИЗ нет.'}
        </p>
      </div>
    </>
  )
}
