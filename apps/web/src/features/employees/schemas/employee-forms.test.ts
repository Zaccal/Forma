import assert from 'node:assert/strict'
import { test } from 'node:test'
import { demoEmployees, sites } from '../data/demo-data'
import { createEmployeeDetailsSchema, employeeDetailsDefaults } from './employee-details.schema'
import { createEmployeeTransferSchema } from './employee-transfer.schema'

const employee = demoEmployees[0]!
const add = createEmployeeDetailsSchema(demoEmployees)

test('add trims fields, normalizes the name and fills blank sizes', () => {
  const values = add.parse({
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
  const result = add.safeParse({ ...employeeDetailsDefaults, name: '   ' })
  assert.ok(!result.success)
  assert.deepEqual(
    result.error.issues.map(issue => issue.path),
    [['name'], ['employeeId'], ['role'], ['site']],
  )
})

test('an employee number can only be reused by its owner on edit', () => {
  const edit = createEmployeeDetailsSchema(demoEmployees, employee.id)
  assert.equal(edit.safeParse(employee).success, true)
  assert.equal(
    edit.safeParse({ ...employee, employeeId: demoEmployees[1]!.employeeId }).success,
    false,
  )
  const duplicate = add.safeParse({ ...employee, employeeId: ` ${employee.employeeId} ` })
  assert.ok(!duplicate.success)
  assert.deepEqual(duplicate.error.issues[0]?.path, ['employeeId'])
})

test('transfer requires only a different site', () => {
  const transfer = createEmployeeTransferSchema(employee.site)
  assert.equal(transfer.safeParse({ site: '' }).success, false)
  assert.equal(transfer.safeParse({ site: employee.site }).success, false)
  const destination = sites.find(site => site !== employee.site)
  assert.deepEqual(transfer.parse({ ...employee, site: destination }), { site: destination })
})
