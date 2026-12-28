import type { DashboardData, DemandRow, IssuanceRow } from '../types'

export function getDemand(
  data: DashboardData,
  rows: IssuanceRow[],
  horizonDays: number,
): DemandRow[] {
  const demand = new Map<string, DemandRow>()
  for (const row of rows) {
    if (row.daysRemaining > horizonDays) continue
    const key = `${row.departmentId}:${row.itemId}`
    const current = demand.get(key) ?? {
      department: row.department,
      item: row.item,
      required: 0,
      shortage: 0,
      available:
        data.stock.find(
          stock => stock.departmentId === row.departmentId && stock.itemId === row.itemId,
        )?.available ?? 0,
    }
    current.required += row.quantity
    current.shortage = Math.max(0, current.required - current.available)
    demand.set(key, current)
  }
  return [...demand.values()].sort(
    (a, b) => b.shortage - a.shortage || a.department.name.localeCompare(b.department.name, 'ru'),
  )
}
