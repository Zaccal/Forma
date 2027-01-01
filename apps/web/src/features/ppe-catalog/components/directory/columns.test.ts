import assert from 'node:assert/strict'
import { test } from 'node:test'
import { constructTable } from '@tanstack/table-core'
import { storeReactivityBindings } from '@tanstack/table-core/store-reactivity-bindings'
import { features } from '@/components/data-table/features'
import { demoCatalog } from '../../data/demo-data'
import { defaultFilters } from '../../lib/constants'
import { columns } from './columns'

test('catalog search combines name or article with category, season and status', () => {
  const item = demoCatalog.items[0]!
  const archived = { ...item, id: 'archived', archived: true }
  const data = [...demoCatalog.items, archived]
  const testFeatures = { ...features, coreReactivityFeature: storeReactivityBindings() }
  const table = constructTable({
    features: testFeatures,
    columns,
    data,
    initialState: { columnFilters: defaultFilters },
  })
  const results = () => table.getRowModel().rows.map(row => row.original)
  assert.deepEqual(results(), demoCatalog.items)
  const search = table.getColumn('search')!
  search.setFilterValue('утепленная')
  assert.deepEqual(
    results().map(row => row.name),
    ['Куртка утеплённая'],
  )
  search.setFilterValue('  КОСТЮМ ')
  assert.deepEqual(results(), [item])
  search.setFilterValue(item.article.toLowerCase())
  table.getColumn('category')?.setFilterValue(item.category)
  table.getColumn('season')?.setFilterValue(item.season)
  assert.deepEqual(results(), [item])
  table.getColumn('category')?.setFilterValue('Спецобувь')
  assert.deepEqual(results(), [])
  table.getColumn('category')?.setFilterValue('')
  table.getColumn('season')?.setFilterValue('Зимняя')
  assert.deepEqual(results(), [])
  table.getColumn('season')?.setFilterValue('')
  table.getColumn('status')?.setFilterValue('archived')
  assert.deepEqual(results(), [archived])
  table.getColumn('status')?.setFilterValue('')
  assert.deepEqual(results(), [item, archived])
  table.resetColumnFilters(true)
  assert.deepEqual(results(), data)
  table.setColumnFilters(defaultFilters)
  assert.deepEqual(results(), demoCatalog.items)
})
