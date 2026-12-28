import { test } from 'node:test'
import assert from 'node:assert/strict'
import { demoEmployees } from '../data/demo-data'
import { coverage } from './coverage'
import { issueDetails } from './issue-details'
import { matches } from './matches'
import { shortName } from './short-name'

test('sample records show all coverage states', () => {
  assert.deepEqual(demoEmployees.slice(0, 4).map(coverage), ['overdue', 'soon', 'valid', 'missing'])
  assert.equal(coverage({ ...demoEmployees[0]!, issues: [] }), 'missing')
})

test('issued items follow the sample dates and wear periods', () => {
  assert.deepEqual(
    demoEmployees[0]!.issues.map(issueDetails).map(({ deadline, status }) => [deadline, status]),
    [
      ['2026-12-01', 'overdue'],
      ['2027-01-15', 'soon'],
      ['2028-08-01', 'valid'],
    ],
  )
})

test('search accepts initials, full names and numbers and combines all filters', () => {
  const employee = demoEmployees[0]!
  assert.equal(shortName(employee.name), 'Иванов А. В.')
  for (const search of ['иванов а. в.', 'Алексей Викторович', '0042']) {
    const filters = { search, site: 'Участок №1', role: 'Слесарь', status: 'overdue' }
    assert.deepEqual(
      demoEmployees.filter(row => matches(row, filters)),
      [employee],
    )
    for (const change of [{ site: 'Участок №2' }, { role: 'Мастер' }, { status: 'soon' }])
      assert.equal(matches(employee, { ...filters, ...change }), false)
  }
})
