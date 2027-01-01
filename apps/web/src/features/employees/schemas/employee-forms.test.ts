import assert from 'node:assert/strict'
import { test } from 'node:test'
import { demoEmployees, sites } from '../data/demo-data'
import { isEmployeeIdTaken } from '../utils/is-employee-id-taken'
import { employeeDetailsDefaults, employeeDetailsSchema } from './employee-details.schema'
import { employeeTransferSchema } from './employee-transfer.schema'

const employee = demoEmployees[0]!

test('add trims fields, normalizes the name and fills blank sizes', () => {
  const values = employeeDetailsSchema.parse({
    name: '  Иванов   Иван  ',
    employeeId: ' 0099 ',
    role: ' Мастер ',
    site: employee.site,
    sizes: { shoes: ' 42 ' },
  })
  assert.deepEqual(values, {
    name: 'Иванов Иван',
    employeeId: '0099',
    role: 'Мастер',
    site: employee.site,
    sizes: { clothes: '', height: '', shoes: '42', gloves: '', hat: '' },
  })
})

test('blank required fields report errors at their field paths', () => {
  const result = employeeDetailsSchema.safeParse({ ...employeeDetailsDefaults, name: '   ' })
  assert.ok(!result.success)
  assert.deepEqual(
    result.error.issues.map(issue => issue.path),
    [['name'], ['employeeId'], ['role'], ['site']],
  )
})

test('an employee number can only be reused by its owner on edit', () => {
  const { employeeId } = employeeDetailsSchema.parse({
    ...employee,
    employeeId: ` ${employee.employeeId} `,
  })
  assert.equal(isEmployeeIdTaken(demoEmployees, employeeId), true)
  assert.equal(isEmployeeIdTaken(demoEmployees, employeeId, employee.id), false)
  assert.equal(isEmployeeIdTaken(demoEmployees, demoEmployees[1]!.employeeId, employee.id), true)
})

test('transfer requires a nonblank site and returns only the trimmed destination', () => {
  assert.equal(employeeTransferSchema.safeParse({ site: '   ' }).success, false)
  const destination = sites.find(site => site !== employee.site)
  assert.ok(destination)
  assert.deepEqual(employeeTransferSchema.parse({ ...employee, site: ` ${destination} ` }), {
    site: destination,
  })
})
