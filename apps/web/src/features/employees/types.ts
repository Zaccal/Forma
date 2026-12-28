import type { ReplacementStatus } from '../dashboard/types'
import type { EmployeeDetailsValues } from './schemas/employee-details.schema'

export type Coverage = ReplacementStatus | 'missing'
export type Sizes = EmployeeDetailsValues['sizes']
export interface Issue {
  item: 'suit' | 'boots' | 'helmet'
  size: string
  issued: string
}
export interface Employee extends EmployeeDetailsValues {
  id: string
  issues: Issue[]
  history: { date: string; action: string }[]
  archived?: boolean
}

export type SheetAction =
  | { type: 'add' }
  | { type: 'edit'; employee: Employee }
  | { type: 'transfer'; employee: Employee }

export type ArchiveAction =
  | { type: 'archive'; employee: Employee }
  | { type: 'restore'; employee: Employee }

export type Action = SheetAction | ArchiveAction
