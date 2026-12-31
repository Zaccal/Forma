import assert from 'node:assert/strict'
import { test } from 'node:test'
import { demoCatalog } from '../data/demo-data'
import { defaultFilters } from '../lib/constants'
import { matches } from '../utils/matches'
import { createPpeDetailsSchema, ppeDetailsDefaults, ppeSizesSchema } from './ppe-item.schema'

const item = demoCatalog.items[0]!
const add = createPpeDetailsSchema(demoCatalog.items)

test('details trim text and accept the catalog examples', () => {
  for (const row of demoCatalog.items) {
    assert.equal(createPpeDetailsSchema(demoCatalog.items, row.id).safeParse(row).success, true)
  }
  const result = add.parse({
    ...item,
    name: ' Новый костюм ',
    article: ' NEW-01 ',
    description: ' Описание ',
  })
  assert.equal(result.name, 'Новый костюм')
  assert.equal(result.article, 'NEW-01')
  assert.equal(result.description, 'Описание')
})

test('required text and unsupported reference values are rejected', () => {
  assert.equal(add.safeParse(ppeDetailsDefaults).success, false)
  for (const field of ['name', 'article'])
    assert.equal(add.safeParse({ ...item, article: 'NEW', [field]: '  ' }).success, false)
  for (const field of ['category', 'unit', 'season'])
    assert.equal(add.safeParse({ ...item, article: 'NEW', [field]: 'unknown' }).success, false)
})

test('articles remain unique, including archived records, and can be retained on edit', () => {
  const archivedItems = [{ ...item, archived: true }]
  const archived = createPpeDetailsSchema(archivedItems)
  const result = archived.safeParse({
    ...item,
    article: ` ${item.article.toLocaleLowerCase('ru')} `,
  })
  assert.ok(!result.success)
  assert.deepEqual(result.error.issues[0]?.path, ['article'])
  assert.equal(createPpeDetailsSchema(demoCatalog.items, item.id).safeParse(item).success, true)
  assert.equal(
    createPpeDetailsSchema(demoCatalog.items, item.id).safeParse({
      ...item,
      article: demoCatalog.items[1]!.article,
    }).success,
    false,
  )
})

test('wear duration must be a positive, finite integer', () => {
  for (const wearMonths of [0, -1, 1.5, NaN, Infinity, '12', '']) {
    assert.equal(add.safeParse({ ...item, article: 'NEW', wearMonths }).success, false)
  }
  assert.equal(add.safeParse({ ...item, article: 'NEW', wearMonths: 1 }).success, true)
})

test('sizes support clothing and universal variants, and allow clearing the list', () => {
  assert.deepEqual(
    ppeSizesSchema.parse({ sizes: [{ label: ' 50–52  /  170–176 ' }, { label: 'Универсальный' }] })
      .sizes,
    [{ label: '50–52 / 170–176' }, { label: 'Универсальный' }],
  )
  assert.deepEqual(ppeSizesSchema.parse({ sizes: [] }), { sizes: [] })
  assert.equal(ppeSizesSchema.safeParse({ sizes: [{ label: ' ' }] }).success, false)
})

test('duplicate normalized sizes cannot be saved', () => {
  for (const labels of [
    ['L', ' l '],
    ['50 / 170', '50  /  170'],
  ]) {
    assert.equal(
      ppeSizesSchema.safeParse({ sizes: labels.map(label => ({ label })) }).success,
      false,
    )
  }
})

test('filters combine search, category, season and status', () => {
  assert.equal(matches(item, { ...defaultFilters, search: '  КОСТЮМ ' }), true)
  assert.equal(matches(item, { ...defaultFilters, search: item.article.toLowerCase() }), true)
  assert.equal(
    matches(item, { ...defaultFilters, category: item.category, season: item.season }),
    true,
  )
  assert.equal(matches(item, { ...defaultFilters, category: 'Спецобувь' }), false)
  assert.equal(matches(item, { ...defaultFilters, season: 'Зимняя' }), false)
  assert.equal(matches({ ...item, archived: true }, defaultFilters), false)
  assert.equal(
    matches({ ...item, archived: true }, { ...defaultFilters, status: 'archived' }),
    true,
  )
  assert.equal(matches(item, { ...defaultFilters, status: '' }), true)
  assert.equal(matches({ ...item, archived: true }, { ...defaultFilters, status: '' }), true)
  assert.equal(
    matches({ ...item, name: 'Куртка утеплённая' }, { ...defaultFilters, search: 'утепленная' }),
    true,
  )
})

test('warehouse demo references catalog records and retains zero balances', () => {
  assert.ok(demoCatalog.availability.length > 0)
  assert.ok(demoCatalog.availability.some(row => row.available === 0))
  for (const row of demoCatalog.availability)
    assert.ok(demoCatalog.items.some(entry => entry.id === row.itemId))
  const keys = demoCatalog.availability.map(row => `${row.itemId}:${row.warehouseId}`)
  assert.equal(new Set(keys).size, keys.length)
})
