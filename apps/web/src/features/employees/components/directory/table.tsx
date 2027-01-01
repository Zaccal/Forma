import Link from 'next/link'
import { Button } from '@Forma/ui/components/button'
import { useTable } from '@tanstack/react-table'
import DataTable from '@/components/data-table'
import { features } from '@/components/data-table/features'
import { useEmployees } from '../../hooks/use-employees'
import { labels } from '../../lib/constants'
import { sites } from '../../data/demo-data'
import CoverageBadge from '../coverage-badge'
import EmployeeActions from '../employee-actions'
import { columns } from './columns'
import { employeeFilters } from '../../utils/employee-filters'

export default function EmployeeTable() {
  const { employees, archive, columnFilters, setColumnFilters } = useEmployees()
  const table = useTable({
    features,
    columns,
    data: employees,
    getRowId: employee => employee.id,
    initialState: { columnVisibility: { archived: false } },
    state: { columnFilters },
    onColumnFiltersChange: setColumnFilters,
  })
  const count = table.getRowModel().rows.length
  const defaults = employeeFilters(archive)
  const roles = [...new Set(employees.map(e => e.role))].sort((a, b) => a.localeCompare(b, 'ru'))
  const dropdowns = [
    {
      name: 'site',
      label: 'Участок',
      items: [
        { value: '', label: 'Все участки' },
        ...sites.map(site => ({ value: site, label: site })),
      ],
    },
    {
      name: 'role',
      label: 'Должность',
      items: [
        { value: '', label: 'Все должности' },
        ...roles.map(role => ({ value: role, label: role })),
      ],
    },
    {
      name: 'status',
      label: 'Статус СИЗ',
      items: [
        { value: '', label: 'Все статусы СИЗ' },
        ...Object.entries(labels).map(([value, label]) => ({ value, label })),
      ],
    },
  ]

  return (
    <>
      <DataTable.Filters
        table={table}
        defaultFilters={defaults}
        dropdowns={dropdowns}
        searchLabel="Поиск по ФИО или табельному номеру"
        placeholder="ФИО или табельный номер"
        className="xl:grid-cols-[minmax(15rem,1fr)_10rem_12rem_14rem_auto]"
      />
      {count ? (
        <>
          <DataTable.Rows table={table}>
            {employee => (
              <>
                <Link
                  className="min-w-0 space-y-2 wrap-anywhere"
                  href={`/employees/${employee.id}`}
                >
                  <p className="font-medium">{employee.name}</p>
                  <p className="text-muted-foreground">
                    № {employee.employeeId} · {employee.role} · {employee.site}
                  </p>
                  <CoverageBadge employee={employee} />
                </Link>
                <EmployeeActions employee={employee} />
              </>
            )}
          </DataTable.Rows>
          <div className="border-t px-4 py-3 text-sm text-muted-foreground" role="status">
            Найдено сотрудников · {count}
          </div>
        </>
      ) : (
        <div className="border-t py-12 text-center text-sm text-muted-foreground">
          <p>{archive ? 'В архиве нет подходящих записей' : 'Сотрудники не найдены'}</p>
          {columnFilters.length > defaults.length && (
            <Button variant="link" onClick={() => table.setColumnFilters(defaults)}>
              Сбросить фильтры
            </Button>
          )}
        </div>
      )}
    </>
  )
}
