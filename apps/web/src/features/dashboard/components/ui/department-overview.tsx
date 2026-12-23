import { Card, CardHeader, CardTitle, CardDescription } from '@Forma/ui/components/card'
import { IconBuildingWarehouse } from '@tabler/icons-react'
import { Button } from '@Forma/ui/components/button'
import type { Department, IssuanceRow } from '../../types'
import StatusBadge from './status-badge'

interface DepartmentOverviewProps {
  departments: Department[]
  rows: IssuanceRow[]
  selectedId: string
  onSelect: (id: string) => void
}

export default function DepartmentOverview({
  departments,
  rows,
  selectedId,
  onSelect,
}: DepartmentOverviewProps) {
  return (
    <Card
      className="min-w-0 gap-0 border py-0 ring-0"
      role="region"
      aria-labelledby="departments-title"
    >
      <CardHeader className="flex flex-wrap items-center justify-between gap-3 border-b p-5">
        <div>
          <CardTitle className="font-sans text-base font-semibold">
            <h2 id="departments-title">Участки и склады</h2>
          </CardTitle>
          <CardDescription className="mt-1 text-sm">
            Отдельный склад и ответственный на каждом участке
          </CardDescription>
        </div>
        <span className="bg-muted px-2.5 py-1 text-sm tabular-nums">
          {departments.length} из {departments.length}
        </span>
      </CardHeader>
      <ul className="grid divide-y">
        {departments.map(department => {
          const siteRows = rows.filter(row => row.departmentId === department.id)
          const overdue = siteRows.filter(row => row.status === 'overdue').length
          const soon = siteRows.filter(row => row.status === 'soon').length
          const selected = selectedId === department.id
          return (
            <li key={department.id}>
              <button
                type="button"
                aria-pressed={selected}
                aria-label={`${department.name}, ${department.warehouse}. Показать сводку`}
                onClick={() => onSelect(selected ? 'all' : department.id)}
                className="group flex w-full flex-wrap items-center gap-3 border-l-2 border-l-transparent p-4 text-left transition-colors hover:bg-muted/60 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring aria-pressed:border-l-primary aria-pressed:bg-primary/5 sm:flex-nowrap sm:px-5"
              >
                <div className="flex size-10 shrink-0 items-center justify-center bg-muted text-muted-foreground group-aria-pressed:bg-primary/10 group-aria-pressed:text-primary">
                  <IconBuildingWarehouse className="size-5" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1 basis-36">
                  <div className="text-sm font-semibold">
                    {department.name}{' '}
                    <span className="ml-1 font-normal text-muted-foreground">
                      · {department.employeeCount} чел.
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm text-muted-foreground">{department.warehouse}</p>
                </div>
                <div className="hidden text-right text-sm text-muted-foreground 2xl:block">
                  {department.keeper}
                  <span className="block text-xs">Кладовщик</span>
                </div>
                <div className="ml-auto flex flex-col items-end gap-1">
                  <StatusBadge status={overdue ? 'overdue' : soon ? 'soon' : 'valid'} />
                  {(overdue > 0 || soon > 0) && (
                    <span className="text-xs text-muted-foreground">
                      {overdue} к замене · {soon} скоро
                    </span>
                  )}
                </div>
              </button>
            </li>
          )
        })}
      </ul>
      <div className="flex min-h-14 items-center justify-between gap-3 border-t px-5 py-3">
        <span className="text-sm text-muted-foreground">Выберите участок для подробной сводки</span>
        {selectedId !== 'all' && (
          <Button variant="ghost" className="text-sm" onClick={() => onSelect('all')}>
            Сбросить
          </Button>
        )}
      </div>
    </Card>
  )
}
