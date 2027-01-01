import { createContext, useContext, useState } from 'react'
import type { ColumnFiltersState } from '@tanstack/react-table'
import type { Action, Employee } from '../types'
import { snapshot } from '../lib/constants'
import { toast } from 'sonner'
import { employeeFilters } from '../utils/employee-filters'

export function useEmployeesState(data: Employee[]) {
  const [employees, setEmployees] = useState(data)
  const [action, open] = useState<Action | null>(null)
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>(employeeFilters(false))
  const archive = columnFilters.some(filter => filter.id === 'archived' && filter.value === true)

  function save(employee: Employee, description: string) {
    const updated = {
      ...employee,
      history: [{ date: snapshot, action: description }, ...employee.history],
    }
    if (action?.type === 'add') {
      setEmployees([updated, ...employees])
      setColumnFilters(employeeFilters(false))
    } else {
      setEmployees(employees.map(row => (row.id === employee.id ? updated : row)))
    }
    open(null)
    toast.success(description)
  }
  return { employees, action, open, save, columnFilters, setColumnFilters, archive }
}

export const EmployeesContext = createContext<ReturnType<typeof useEmployeesState> | null>(null)

export function useEmployees() {
  const value = useContext(EmployeesContext)
  if (!value) throw new Error('EmployeesRoot is required')
  return value
}
