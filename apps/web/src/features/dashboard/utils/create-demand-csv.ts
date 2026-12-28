import { demandCsvHeaders } from '../lib/constants'
import type { DemandRow } from '../types'
import { addDays } from './add-days'

export function createDemandCsv(rows: DemandRow[], asOf: string, horizonDays: number) {
  const cells = [
    demandCsvHeaders,
    ...rows.map(row => [
      'Демо',
      asOf,
      addDays(asOf, horizonDays),
      row.department.name,
      row.department.warehouse,
      row.item.name,
      row.item.size,
      row.item.unit,
      row.required,
      row.available,
      row.shortage,
    ]),
  ]
  return (
    '\uFEFF' +
    cells
      .map(row =>
        row
          .map(value => {
            const text = String(value)
            const safe = /^[=+@\-\t\r]/.test(text) ? `'${text}` : text
            return `"${safe.replaceAll('"', '""')}"`
          })
          .join(';'),
      )
      .join('\r\n')
  )
}
