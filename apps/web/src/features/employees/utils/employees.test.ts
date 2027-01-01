import { test } from 'node:test'
import assert from 'node:assert/strict'
import { demoEmployees } from '../data/demo-data'
import { coverage } from './coverage'
import { issueDetails } from './issue-details'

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
