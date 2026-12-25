import { Input } from '@Forma/ui/components/input'
import { Button } from '@Forma/ui/components/button'
import { IconSearch, IconFilterOff } from '@tabler/icons-react'
import DashboardSelect from '../../../dashboard/components/ui/dashboard-select'
import { useEmployees } from '../../hooks/use-employees'
import { emptyFilters, labels } from '../../lib/employees'
import { sites } from '../../data/demo-data'

export default function Filters() {
  const { employees, filters, setFilters } = useEmployees()
  const roles = [...new Set(employees.map(e => e.role))].sort((a, b) => a.localeCompare(b, 'ru'))
  return (
    <div className="grid gap-2 p-4 sm:grid-cols-2 xl:grid-cols-[minmax(15rem,1fr)_10rem_12rem_14rem_auto]">
      <div className="relative">
        <IconSearch aria-hidden className="absolute top-3 left-3 size-4 text-muted-foreground" />
        <Input
          type="search"
          aria-label="Поиск по ФИО или табельному номеру"
          placeholder="ФИО или табельный номер"
          className="h-10 pl-9 md:text-sm text-sm"
          value={filters.search}
          onChange={e => setFilters({ ...filters, search: e.target.value })}
        />
      </div>
      <DashboardSelect
        aria-label="Участок"
        value={filters.site}
        onChange={e => setFilters({ ...filters, site: e.target.value })}
      >
        <option value="">Все участки</option>
        {sites.map(site => (
          <option key={site}>{site}</option>
        ))}
      </DashboardSelect>
      <DashboardSelect
        aria-label="Должность"
        value={filters.role}
        onChange={e => setFilters({ ...filters, role: e.target.value })}
      >
        <option value="">Все должности</option>
        {roles.map(role => (
          <option key={role}>{role}</option>
        ))}
      </DashboardSelect>
      <DashboardSelect
        aria-label="Статус СИЗ"
        value={filters.status}
        onChange={e => setFilters({ ...filters, status: e.target.value })}
      >
        <option value="">Все статусы СИЗ</option>
        {Object.entries(labels).map(([key, label]) => (
          <option key={key} value={key}>
            {label}
          </option>
        ))}
      </DashboardSelect>
      <Button
        variant="outline"
        size="xl"
        disabled={!Object.values(filters).some(Boolean)}
        onClick={() => setFilters(emptyFilters)}
        aria-label="Сбросить фильтры"
        title="Сбросить фильтры"
      >
        <IconFilterOff />
        <span className="xl:hidden">Сбросить фильтры</span>
      </Button>
    </div>
  )
}
