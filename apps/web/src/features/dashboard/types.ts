export interface Department {
  id: string
  name: string
  warehouse: string
  keeper: string
  employeeCount: number
}

export interface PpeItem {
  id: string
  name: string
  size: string
  unit: string
}

export interface Issuance {
  id: string
  departmentId: string
  employee: string
  employeeId: string
  role: string
  itemId: string
  quantity: number
  issuedAt: string
  wearMonths: number
}

export interface Stock {
  departmentId: string
  itemId: string
  available: number
}

export interface DashboardData {
  asOf: string
  departments: Department[]
  items: PpeItem[]
  issuances: Issuance[]
  stock: Stock[]
}

export type ReplacementStatus = 'overdue' | 'soon' | 'valid'

export interface IssuanceRow extends Issuance {
  department: Department
  item: PpeItem
  expiresAt: string
  daysRemaining: number
  status: ReplacementStatus
}

export interface DemandRow {
  department: Department
  item: PpeItem
  required: number
  available: number
  shortage: number
}
