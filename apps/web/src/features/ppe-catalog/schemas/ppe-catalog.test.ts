import assert from 'node:assert/strict'
import { test } from 'node:test'
import { demoCatalog } from '../data/demo-data'
import { isArticleTaken } from '../utils/is-article-taken'
import { ppeDetailsDefaults, ppeDetailsSchema, ppeSizesSchema } from './ppe-item.schema'

const item = demoCatalog.items[0]!

test('details trim text and accept the catalog examples', () => {
  for (const row of demoCatalog.items) {
    assert.equal(ppeDetailsSchema.safeParse(row).success, true)
  }
  const result = ppeDetailsSchema.parse({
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
  assert.equal(ppeDetailsSchema.safeParse(ppeDetailsDefaults).success, false)
  for (const field of ['name', 'article'])
    assert.equal(
      ppeDetailsSchema.safeParse({ ...item, article: 'NEW', [field]: '  ' }).success,
      false,
    )
  for (const field of ['category', 'unit', 'season'])
    assert.equal(
      ppeDetailsSchema.safeParse({ ...item, article: 'NEW', [field]: 'unknown' }).success,
      false,
    )
})

test('articles remain unique, including archived records, and can be retained on edit', () => {
  const archivedItems = [{ ...item, archived: true }]
  const { article } = ppeDetailsSchema.parse({
    ...item,
    article: ` ${item.article.toLocaleLowerCase('ru')} `,
  })
  assert.equal(isArticleTaken(archivedItems, article), true)
  assert.equal(isArticleTaken(demoCatalog.items, article, item.id), false)
  assert.equal(isArticleTaken(demoCatalog.items, demoCatalog.items[1]!.article, item.id), true)
})

test('wear duration must be a positive, finite integer', () => {
  for (const wearMonths of [0, -1, 1.5, NaN, Infinity, '12', '']) {
    assert.equal(ppeDetailsSchema.safeParse({ ...item, article: 'NEW', wearMonths }).success, false)
  }
  assert.equal(ppeDetailsSchema.safeParse({ ...item, article: 'NEW', wearMonths: 1 }).success, true)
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

test('warehouse demo references catalog records and retains zero balances', () => {
  assert.ok(demoCatalog.availability.length > 0)
  assert.ok(demoCatalog.availability.some(row => row.available === 0))
  for (const row of demoCatalog.availability)
    assert.ok(demoCatalog.items.some(entry => entry.id === row.itemId))
  const keys = demoCatalog.availability.map(row => `${row.itemId}:${row.warehouseId}`)
  assert.equal(new Set(keys).size, keys.length)
})
