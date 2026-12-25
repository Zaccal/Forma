import type { ReplacementStatus } from '../dashboard/types'

export type Coverage = ReplacementStatus | 'missing'
export type Sizes = Record<'clothes' | 'height' | 'shoes' | 'gloves' | 'hat', string>
export interface Issue {
  item: 'suit' | 'boots' | 'helmet'
  size: string
  issued: string
}
export interface Employee {
  id: string
  number: string
  name: string
  role: string
  site: string
  sizes: Sizes
  issues: Issue[]
  history: { date: string; action: string }[]
  archived?: boolean
}

export type Action =
  | { type: 'add' }
  | { type: 'edit' | 'transfer' | 'archive' | 'restore'; employee: Employee }
