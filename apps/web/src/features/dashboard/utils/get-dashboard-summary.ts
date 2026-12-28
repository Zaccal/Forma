import type { DashboardData } from '../types'
import { addDays } from './add-days'
import { getIssuanceRows } from './get-issuance-rows'

export function getDashboardSummary(data: DashboardData, departmentId: string) {
  const departments = data.departments.filter(
    department => departmentId === 'all' || department.id === departmentId,
  )
  const rows = getIssuanceRows(data).filter(
    row => departmentId === 'all' || row.departmentId === departmentId,
  )
  const alerts = rows
    .filter(row => row.status !== 'valid')
    .sort((a, b) => a.expiresAt.localeCompare(b.expiresAt))
  const recent = rows
    .filter(row => row.issuedAt >= addDays(data.asOf, -29) && row.issuedAt <= data.asOf)
    .sort((a, b) => b.issuedAt.localeCompare(a.issuedAt) || a.id.localeCompare(b.id))
  return {
    departments,
    rows,
    alerts,
    recent,
    employees: departments.reduce((sum, department) => sum + department.employeeCount, 0),
    issued: recent.reduce((sum, row) => sum + row.quantity, 0),
    overdue: alerts.filter(row => row.status === 'overdue').length,
    soon: alerts.filter(row => row.status === 'soon').length,
  }
}
