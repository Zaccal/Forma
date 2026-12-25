import { createContext, useContext, useState } from 'react'
import type { Action, Employee } from '../types'
import { emptyFilters } from '../lib/employees'

export function useEmployeesState(data: Employee[]) {
  const [employees, setEmployees] = useState(data)
  const [action, open] = useState<Action | null>(null)
  const [filters, setFilters] = useState(emptyFilters)
  const [archive, setArchive] = useState(false)
  function save(employee: Employee) {
    if (action?.type === 'add') {
      setEmployees([employee, ...employees])
      setArchive(false)
      setFilters(emptyFilters)
    } else {
      setEmployees(employees.map(row => (row.id === employee.id ? employee : row)))
    }
    open(null)
  }
  return { employees, action, open, save, filters, setFilters, archive, setArchive }
}
export const EmployeesContext = createContext<ReturnType<typeof useEmployeesState> | null>(null)
export function useEmployees() {
  const value = useContext(EmployeesContext)
  if (!value) throw new Error('EmployeesRoot is required')
  return value
}
