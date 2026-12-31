import { demoDashboardData } from '../../dashboard/data/demo-data'
import type { CatalogData, PpeItem } from '../types'

// Replace this snapshot at the layout boundary with an authorized, organization-scoped API.
const items: PpeItem[] = [
  {
    id: 'suit',
    name: 'Костюм х/б',
    article: 'СО-001',
    category: 'Спецодежда',
    description: 'Хлопчатобумажный рабочий костюм: куртка и брюки.',
    unit: 'Комплект',
    wearMonths: 12,
    season: 'Летняя',
    sizes: ['46–48 / 170–176', '50–52 / 170–176', '54–56 / 182–188'],
    archived: false,
  },
  {
    id: 'boots',
    name: 'Ботинки защитные',
    article: 'СБ-001',
    category: 'Спецобувь',
    description: 'Рабочие ботинки с защитным подноском и нескользящей подошвой.',
    unit: 'Пара',
    wearMonths: 12,
    season: 'Демисезонная',
    sizes: ['39', '40', '41', '42', '43', '44', '45'],
    archived: false,
  },
  {
    id: 'gloves',
    name: 'Перчатки',
    article: 'ЗР-001',
    category: 'Защита рук',
    description: 'Трикотажные рабочие перчатки с защитным покрытием.',
    unit: 'Пара',
    wearMonths: 1,
    season: 'Всесезонная',
    sizes: ['S', 'M', 'L', 'XL'],
    archived: false,
  },
  {
    id: 'helmet',
    name: 'Каска',
    article: 'ЗГ-001',
    category: 'Защита головы',
    description: 'Защитная каска с регулируемым оголовьем.',
    unit: 'Штука',
    wearMonths: 24,
    season: 'Всесезонная',
    sizes: ['Универсальный'],
    archived: false,
  },
  {
    id: 'jacket',
    name: 'Куртка утеплённая',
    article: 'СО-002',
    category: 'Спецодежда',
    description: 'Утеплённая рабочая куртка для холодного времени года.',
    unit: 'Штука',
    wearMonths: 24,
    season: 'Зимняя',
    sizes: ['48–50 / 170–176', '52–54 / 182–188'],
    archived: false,
  },
]

// Reuse the warehouse demo snapshot; catalog actions never change warehouse quantities.
const catalogIds: Record<string, string> = {
  'suit-50': 'suit',
  'boots-42': 'boots',
  'gloves-l': 'gloves',
  helmet: 'helmet',
  'jacket-52': 'jacket',
}

export const demoCatalog: CatalogData = {
  items,
  asOf: demoDashboardData.asOf,
  availability: demoDashboardData.stock.flatMap(stock => {
    const itemId = catalogIds[stock.itemId]
    const department = demoDashboardData.departments.find(row => row.id === stock.departmentId)
    const stockItem = demoDashboardData.items.find(row => row.id === stock.itemId)
    return itemId && department && stockItem
      ? [
          {
            itemId,
            warehouseId: department.id,
            warehouse: department.warehouse,
            available: stock.available,
            unit: stockItem.unit,
          },
        ]
      : []
  }),
}
