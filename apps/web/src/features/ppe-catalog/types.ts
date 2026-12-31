import type { PpeDetailsValues } from './schemas/ppe-item.schema'

export interface PpeItem extends PpeDetailsValues {
  id: string
  sizes: string[]
  archived: boolean
}

export interface WarehouseAvailability {
  itemId: string
  warehouseId: string
  warehouse: string
  available: number
  unit: string
}

export interface CatalogData {
  items: PpeItem[]
  availability: WarehouseAvailability[]
  asOf: string
}

export type SheetAction =
  | { type: 'add' }
  | { type: 'edit'; item: PpeItem }
  | { type: 'sizes'; item: PpeItem }
export type ArchiveAction = { type: 'archive'; item: PpeItem } | { type: 'restore'; item: PpeItem }
export type CatalogAction = SheetAction | ArchiveAction
