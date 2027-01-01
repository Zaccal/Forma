import type { Employee } from '../types'

export function isEmployeeIdTaken(employees: Employee[], employeeId: string, currentId?: string) {
  return employees.some(row => row.id !== currentId && row.employeeId === employeeId)
}
