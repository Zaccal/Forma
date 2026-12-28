import { describe, test } from 'node:test'
import assert from 'node:assert/strict'
import { demoDashboardData } from '../data/demo-data'
import type { DashboardData } from '../types'
import { addDays } from './add-days'
import { addMonths } from './add-months'
import { createDemandCsv } from './create-demand-csv'
import { getDashboardSummary } from './get-dashboard-summary'
import { getDemand } from './get-demand'
import { getIssuanceRows } from './get-issuance-rows'

function fixture(): DashboardData {
  return {
    asOf: '2026-11-28',
    departments: [
      {
        id: 'a',
        name: 'Участок А',
        warehouse: 'Склад А',
        keeper: 'Кладовщик А',
        employeeCount: 10,
      },
      {
        id: 'b',
        name: 'Участок Б',
        warehouse: 'Склад Б',
        keeper: 'Кладовщик Б',
        employeeCount: 20,
      },
    ],
    items: [{ id: 'suit', name: 'Костюм', size: '50', unit: 'компл.' }],
    issuances: [
      {
        id: '1',
        departmentId: 'a',
        employee: 'Иванов',
        employeeId: '01',
        role: 'Слесарь',
        itemId: 'suit',
        quantity: 2,
        issuedAt: '2025-11-28',
        wearMonths: 12,
      },
    ],
    stock: [
      { departmentId: 'a', itemId: 'suit', available: 1 },
      { departmentId: 'b', itemId: 'suit', available: 100 },
    ],
  }
}

describe('dashboard calculations', () => {
  test('calendar wear periods clamp to the last day of a month, including leap years', () => {
    assert.equal(addMonths('2024-02-29', 12), '2025-02-28')
    assert.equal(addMonths('2026-01-31', 1), '2026-02-28')
    assert.equal(addMonths('2023-11-30', 3), '2024-02-29')
  })

  test('today is action-required; the upcoming window includes day 30 but not 31', () => {
    const data = fixture()
    const base = data.issuances[0]!
    data.issuances = [-1, 0, 1, 30, 31].map(days => ({
      ...base,
      id: String(days),
      issuedAt: addMonths(addDays(data.asOf, days), -12),
    }))
    assert.deepEqual(
      getIssuanceRows(data).map(row => row.status),
      ['overdue', 'overdue', 'soon', 'soon', 'valid'],
    )
  })

  test('demand groups quantities but never covers a local shortage with another warehouse stock', () => {
    const data = fixture()
    data.issuances.push({ ...data.issuances[0]!, id: '2', quantity: 1 })
    data.issuances.push({ ...data.issuances[0]!, id: '3', departmentId: 'b' })
    const rows = getDemand(data, getIssuanceRows(data), 30)
    assert.deepEqual(
      rows.map(row => [row.department.id, row.required, row.shortage]),
      [
        ['a', 3, 2],
        ['b', 2, 0],
      ],
    )
  })

  test('forecast includes overdue items, excludes out-of-range dates, and separates sizes', () => {
    const data = fixture()
    data.items.push({ ...data.items[0]!, id: 'suit-52', size: '52' })
    data.issuances.push({
      ...data.issuances[0]!,
      id: '2',
      itemId: 'suit-52',
      issuedAt: '2025-11-01',
    })
    data.issuances.push({ ...data.issuances[0]!, id: '3', issuedAt: '2025-12-29' })
    const rows = getIssuanceRows(data)
    const demand = getDemand(data, rows, 30)
    assert.equal(demand.length, 2)
    assert.equal(demand.find(row => row.item.size === '52')?.shortage, 2)
    assert.equal(
      demand.reduce((sum, row) => sum + row.required, 0),
      4,
    )
    assert.equal(
      getDemand(data, rows, 60).reduce((sum, row) => sum + row.required, 0),
      6,
    )
  })

  test('site filter scopes counts and alerts; issuance window includes today and the prior 29 days', () => {
    const data = fixture()
    const base = data.issuances[0]!
    data.issuances.push(
      ...[-30, -29, 0, 1].map(days => ({
        ...base,
        id: `recent-${days}`,
        issuedAt: addDays(data.asOf, days),
      })),
    )
    assert.equal(getDashboardSummary(data, 'a').issued, 4)
    assert.equal(getDashboardSummary(data, 'b').employees, 20)
    assert.deepEqual(getDashboardSummary(data, 'b').alerts, [])
    assert.equal(getDashboardSummary(data, 'all').employees, 30)
  })

  test('CSV includes snapshot, period, site, sizes and safe escaped text', () => {
    const data = fixture()
    data.items[0]!.name = '=СИЗ; "Тест"'
    const csv = createDemandCsv(getDemand(data, getIssuanceRows(data), 30), data.asOf, 30)
    assert.ok(csv.startsWith('\uFEFF'))
    assert.ok(csv.includes('"\'=СИЗ; ""Тест"""'))
    assert.ok(csv.includes('"2026-12-28"'))
    assert.ok(csv.includes('"Участок А";"Склад А"'))
    assert.ok(csv.includes('"50";"компл.";"2";"1";"1"'))
  })

  test('demo has seven distinct warehouses, coherent totals, and a healthy-site empty state', () => {
    const data = demoDashboardData
    assert.equal(new Set(data.departments.map(site => site.warehouse)).size, 7)
    assert.ok(data.issuances.every(row => row.issuedAt <= data.asOf))
    const summary = getDashboardSummary(data, 'all')
    assert.equal(summary.employees, 248)
    assert.ok(summary.overdue > 0)
    assert.ok(summary.soon > 0)
    assert.equal(getDashboardSummary(data, 'site-7').alerts.length, 0)
    assert.equal(getDemand(data, getDashboardSummary(data, 'site-7').rows, 30).length, 0)
  })
})
