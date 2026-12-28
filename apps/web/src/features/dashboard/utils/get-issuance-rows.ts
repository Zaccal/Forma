import { DAY } from '../lib/constants'
import type { DashboardData, IssuanceRow } from '../types'
import { addMonths } from './add-months'

export function getIssuanceRows(data: DashboardData): IssuanceRow[] {
  return data.issuances.map(issuance => {
    const expiresAt = addMonths(issuance.issuedAt, issuance.wearMonths)
    const daysRemaining = Math.round((Date.parse(expiresAt) - Date.parse(data.asOf)) / DAY)
    const department = data.departments.find(department => department.id === issuance.departmentId)
    const item = data.items.find(item => item.id === issuance.itemId)
    if (!department || !item) throw new Error(`Unknown dashboard reference: ${issuance.id}`)
    return {
      ...issuance,
      department,
      item,
      expiresAt,
      daysRemaining,
      // The replacement date itself is included in the red, action-required state
      status: daysRemaining <= 0 ? 'overdue' : daysRemaining <= 30 ? 'soon' : 'valid',
    }
  })
}
