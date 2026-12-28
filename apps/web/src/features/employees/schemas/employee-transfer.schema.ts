import { z } from 'zod/mini'

export const siteSchema = z.string().check(z.trim(), z.minLength(1, 'Выберите участок.'))

export function createEmployeeTransferSchema(currentSite: string) {
  return z.object({
    site: siteSchema.check(z.refine(site => site !== currentSite, 'Выберите другой участок.')),
  })
}

export type EmployeeTransferValues = z.infer<ReturnType<typeof createEmployeeTransferSchema>>
