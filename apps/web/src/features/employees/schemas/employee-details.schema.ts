import { z } from 'zod/mini'
import type { Employee } from '../types'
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

const employeeDetailsSchema = z.object({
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

export function createEmployeeDetailsSchema(employees: Employee[], currentId?: string) {
  return employeeDetailsSchema.check(
    z.refine(
      ({ employeeId }) => !employees.some(e => e.id !== currentId && e.employeeId === employeeId),
      { path: ['employeeId'], error: 'Этот табельный номер уже используется.' },
    ),
  )
}
