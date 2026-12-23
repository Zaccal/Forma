import { IconCalendar } from '@tabler/icons-react'
import { useDashboard } from './overview-context'
import { formatDate } from '../lib/dashboard'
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
    <div className="flex flex-wrap items-center gap-3">
      <label htmlFor="dashboard-department" className="text-sm font-medium">
        Участок
      </label>

      <Select value={departmentId} onValueChange={value => setDepartmentId(value ?? 'all')}>
        <SelectTrigger id="dashboard-department" className="w-48 sm:w-72">
          <SelectValue placeholder="Выберите участок">
            {selectedDepartment
              ? `${selectedDepartment.name} `
              : `Все участки (${data.departments.length})`}
          </SelectValue>
        </SelectTrigger>

        <SelectContent>
          <SelectItem value="all">Все участки ({data.departments.length})</SelectItem>

          {data.departments.map(department => (
            <SelectItem key={department.id} value={department.id}>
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
      <IconCalendar className="size-4" aria-hidden="true" />
      Срез на {formatDate(data.asOf, true)}
    </p>
  )
}
