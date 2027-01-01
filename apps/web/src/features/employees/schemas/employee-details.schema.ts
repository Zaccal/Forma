import { z } from 'zod/mini'
import { siteSchema } from './employee-transfer.schema'

const text = z.string().check(z.trim())
const size = z._default(text, '')
const sizes = z.object({
  clothes: size,
  height: size,
  shoes: size,
  gloves: size,
  hat: size,
})

export const employeeDetailsDefaults = {
  name: '',
  employeeId: '',
  role: '',
  site: '',
  sizes: sizes.parse({}),
}

export const employeeDetailsSchema = z.object({
  name: text.check(
    z.minLength(1, 'Введите ФИО.'),
    z.overwrite(name => name.replace(/\s+/g, ' ')),
  ),
  employeeId: text.check(z.minLength(1, 'Введите табельный номер.')),
  role: text.check(z.minLength(1, 'Введите должность.')),
  site: siteSchema,
  sizes: z.prefault(sizes, {}),
})

export type EmployeeDetailsInput = z.input<typeof employeeDetailsSchema>
export type EmployeeDetailsValues = z.infer<typeof employeeDetailsSchema>
