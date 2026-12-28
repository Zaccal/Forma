import { IconCalendar } from '@tabler/icons-react'
import { useDashboard } from './overview-context'
import { Label } from '@Forma/ui/components/label'
import { formatDate } from '../../utils/format-date'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@Forma/ui/components/select'

interface OverviewToolbarProps {
  children?: React.ReactElement | React.ReactElement[]
}

export function OverviewToolbar({ children }: OverviewToolbarProps) {
  return <div className="flex flex-wrap items-center justify-between gap-3">{children}</div>
}

export function OverviewDepartmentFilter() {
  const { data, departmentId, setDepartmentId, selectedDepartment } = useDashboard()

  return (
    <div className="flex w-full min-w-0 flex-col items-stretch gap-2 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
      <Label htmlFor="dashboard-department" className="text-sm font-medium">
        Участок
      </Label>

      <Select value={departmentId} onValueChange={value => setDepartmentId(value ?? 'all')}>
        <SelectTrigger
          id="dashboard-department"
          className="min-h-11 w-full min-w-0 data-[size=default]:h-auto sm:min-h-8 sm:w-72"
        >
          <SelectValue className="min-w-0 whitespace-normal" placeholder="Выберите участок">
            {selectedDepartment
              ? `${selectedDepartment.name} `
              : `Все участки (${data.departments.length})`}
          </SelectValue>
        </SelectTrigger>

        <SelectContent className="[**:data-[slot=select-item]:min-h-11 sm:**:data-[slot=select-item]:min-h-0">
          <SelectItem value="all">Все участки ({data.departments.length})</SelectItem>

          {data.departments.map(department => (
            <SelectItem
              key={department.id}
              value={department.id}
              className="[&>span]:min-w-0 [&>span]:whitespace-normal [&>span]:wrap-anywhere"
            >
              {department.name} · {department.warehouse}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {selectedDepartment && (
        <span className="text-sm text-muted-foreground">
          Кладовщик: {selectedDepartment.keeper}
        </span>
      )}
    </div>
  )
}

export function OverviewDate() {
  const { data } = useDashboard()

  return (
    <p className="flex items-center gap-2 text-sm text-muted-foreground">
      <IconCalendar className="size-4 shrink-0" aria-hidden="true" />
      Срез на {formatDate(data.asOf, true)}
    </p>
  )
}
