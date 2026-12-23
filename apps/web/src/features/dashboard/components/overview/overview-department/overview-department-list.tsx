import type { Department, IssuanceRow } from '@/features/dashboard/types'
import { Button } from '@Forma/ui/components/button'
import { IconBuildingWarehouse } from '@tabler/icons-react'
import type { Dispatch, SetStateAction } from 'react'
import StatusBadge from '../../ui/status-badge'

interface OverviewDepartmentItemProps {
  department: Department
  onSelect: Dispatch<SetStateAction<string>>
  selected: boolean
  overdue: number
  soon: number
}

interface OverviewDepartmentListProps {
  departments: Department[]
  rows: IssuanceRow[]
  selectedId: string
  onSelect: Dispatch<SetStateAction<string>>
  children: (props: OverviewDepartmentItemProps) => React.ReactNode
}

function OverviewDepartmentListRoot({
  children,
  departments,
  rows,
  onSelect,
  selectedId,
}: OverviewDepartmentListProps) {
  return (
    <ul className="grid divide-y">
      {departments.map(department => {
        const siteRows = rows.filter(row => row.departmentId === department.id)
        const overdue = siteRows.filter(row => row.status === 'overdue').length
        const soon = siteRows.filter(row => row.status === 'soon').length
        const selected = selectedId === department.id
        return children({
          department,
          onSelect,
          overdue,
          selected,
          soon,
        })
      })}
    </ul>
  )
}

function OverviewDepartmentItems({
  department,
  onSelect,
  selected,
  overdue,
  soon,
}: OverviewDepartmentItemProps) {
  return (
    <li>
      <Button
        variant="ghost"
        type="button"
        aria-pressed={selected}
        aria-label={`${department.name}, ${department.warehouse}. Показать сводку`}
        onClick={() => onSelect(selected ? 'all' : department.id)}
        className="group grid h-auto w-full grid-cols-[auto_minmax(0,1fr)] items-start justify-start gap-3 whitespace-normal border-l-2 border-l-transparent p-4 text-left hover:bg-muted/60 aria-pressed:border-l-primary aria-pressed:bg-primary/5 sm:flex sm:items-center sm:px-5"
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
        <div className="col-start-2 flex min-w-0 flex-col items-start gap-1 sm:ml-auto sm:items-end">
          <StatusBadge status={overdue ? 'overdue' : soon ? 'soon' : 'valid'} />
          {(overdue > 0 || soon > 0) && (
            <span className="text-xs text-muted-foreground">
              {overdue} к замене · {soon} скоро
            </span>
          )}
        </div>
      </Button>
    </li>
  )
}

export const OverviewDepartmentList = {
  Root: OverviewDepartmentListRoot,
  Items: OverviewDepartmentItems,
}
