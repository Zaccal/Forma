import { z } from 'zod/mini'

export const siteSchema = z.string().check(z.trim(), z.minLength(1, 'Выберите участок.'))

export const employeeTransferSchema = z.object({ site: siteSchema })

export type EmployeeTransferValues = z.infer<typeof employeeTransferSchema>
