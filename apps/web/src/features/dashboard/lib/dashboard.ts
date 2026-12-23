import type { DashboardData, DemandRow, IssuanceRow } from '../types'

const DAY = 86_400_000

export function addMonths(date: string, months: number) {
  const result = new Date(`${date}T00:00:00Z`)
  const day = result.getUTCDate()
  result.setUTCDate(1)
  result.setUTCMonth(result.getUTCMonth() + months)
  const lastDay = new Date(
    Date.UTC(result.getUTCFullYear(), result.getUTCMonth() + 1, 0),
  ).getUTCDate()
  result.setUTCDate(Math.min(day, lastDay))
  return result.toISOString().slice(0, 10)
}

export function addDays(date: string, days: number) {
  return new Date(Date.parse(`${date}T00:00:00Z`) + days * DAY).toISOString().slice(0, 10)
}

export function formatDate(date: string, long = false) {
  return new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: long ? 'long' : 'short',
    ...(long ? { year: 'numeric' as const } : {}),
    timeZone: 'UTC',
  }).format(new Date(`${date}T00:00:00Z`))
}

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

export function createDemandCsv(rows: DemandRow[], asOf: string, horizonDays: number) {
  const cells = [
    [
      'Данные',
      'Дата среза',
      'План до',
      'Участок',
      'Склад',
      'СИЗ',
      'Размер',
      'Ед. изм.',
      'Потребность',
      'На складе',
      'К закупке',
    ],
    ...rows.map(row => [
      'Демо',
      asOf,
      addDays(asOf, horizonDays),
      row.department.name,
      row.department.warehouse,
      row.item.name,
      row.item.size,
      row.item.unit,
      row.required,
      row.available,
      row.shortage,
    ]),
  ]
  return (
    '\uFEFF' +
    cells
      .map(row =>
        row
          .map(value => {
            const text = String(value)
            const safe = /^[=+@\-\t\r]/.test(text) ? `'${text}` : text
            return `"${safe.replaceAll('"', '""')}"`
          })
          .join(';'),
      )
      .join('\r\n')
  )
}
