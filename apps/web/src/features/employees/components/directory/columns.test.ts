import assert from 'node:assert/strict'
import { test } from 'node:test'
import { constructTable } from '@tanstack/table-core'
import { storeReactivityBindings } from '@tanstack/table-core/store-reactivity-bindings'
import { features } from '@/components/data-table/features'
import { demoEmployees } from '../../data/demo-data'
import { employeeFilters } from '../../lib/constants'
import { shortName } from '../../utils/short-name'
import { columns } from './columns'

test('employee search combines names, initials or numbers with exact filters', () => {
  const employee = demoEmployees[0]!
  const archived = { ...employee, id: 'archived', archived: true }
  const testFeatures = { ...features, coreReactivityFeature: storeReactivityBindings() }
  const table = constructTable({
    features: testFeatures,
    columns,
    data: [...demoEmployees, archived],
    initialState: { columnFilters: employeeFilters(false), columnVisibility: { archived: false } },
  })
  const results = () => table.getRowModel().rows.map(row => row.original)
  assert.deepEqual(results(), demoEmployees)
  assert.equal(shortName(employee.name), 'Иванов А. В.')
  table.getColumn('site')?.setFilterValue('Участок №1')
  table.getColumn('role')?.setFilterValue('Слесарь')
  table.getColumn('status')?.setFilterValue('overdue')
  for (const search of ['иванов а. в.', 'Алексей Викторович', '0042']) {
    table.getColumn('search')?.setFilterValue(search)
    assert.deepEqual(results(), [employee])
  }
  for (const [id, value] of Object.entries({ site: 'Участок №2', role: 'Слес', status: 'soon' })) {
    const column = table.getColumn(id)!
    const previous = column.getFilterValue()
    column.setFilterValue(value)
    assert.deepEqual(results(), [])
    column.setFilterValue(previous)
  }
  table.setColumnFilters(employeeFilters(true))
  assert.deepEqual(results(), [archived])
  table.resetColumnFilters()
  assert.deepEqual(results(), demoEmployees)
})
