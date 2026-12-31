import { z } from 'zod/mini'
import { categories, seasons, units } from '../lib/constants'

const text = z.string().check(z.trim())
const detailsSchema = z.object({
  name: text.check(
    z.minLength(1, 'Введите наименование.'),
    z.maxLength(200, 'Не более 200 символов.'),
  ),
  article: text.check(z.minLength(1, 'Введите артикул.'), z.maxLength(80, 'Не более 80 символов.')),
  category: z.enum(categories),
  description: text.check(z.maxLength(2000, 'Не более 2000 символов.')),
  unit: z.enum(units),
  wearMonths: z
    .number({ error: 'Введите срок носки в месяцах.' })
    .check(
      z.int('Введите целое число месяцев.'),
      z.gte(1, 'Срок носки должен быть не менее 1 месяца.'),
    ),
  season: z.enum(seasons),
})

export type PpeDetailsValues = z.infer<typeof detailsSchema>

export const ppeDetailsDefaults: PpeDetailsValues = {
  name: '',
  article: '',
  category: 'Спецодежда',
  description: '',
  unit: 'Комплект',
  wearMonths: 12,
  season: 'Всесезонная',
}

export function createPpeDetailsSchema(
  items: { id: string; article: string }[],
  currentId?: string,
) {
  return detailsSchema.check(
    z.refine(
      ({ article }) =>
        !items.some(
          item =>
            item.id !== currentId &&
            item.article.trim().toLocaleLowerCase('ru') === article.toLocaleLowerCase('ru'),
        ),
      { path: ['article'], error: 'Этот артикул уже используется, в том числе в архиве.' },
    ),
  )
}

export const ppeSizesSchema = z.object({
  sizes: z
    .array(
      z.object({
        label: text.check(
          z.minLength(1, 'Укажите размер или удалите пустую строку.'),
          z.maxLength(80, 'Не более 80 символов.'),
          z.overwrite(value => value.replace(/\s+/g, ' ')),
        ),
      }),
    )
    .check(
      z.maxLength(100, 'Можно указать не более 100 размеров.'),
      z.refine(
        rows => new Set(rows.map(row => row.label.toLocaleLowerCase('ru'))).size === rows.length,
        'Размеры не должны повторяться.',
      ),
    ),
})

export type PpeSizesValues = z.infer<typeof ppeSizesSchema>
