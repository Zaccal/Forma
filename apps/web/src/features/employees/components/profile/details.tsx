import { sizeLabels } from '../../lib/constants'
import type { Employee, Sizes } from '../../types'

function Details({ title, entries }: { title: string; entries: string[][] }) {
  return (
    <section className="min-w-0 border bg-card p-5">
      <h2 className="mb-3 text-lg font-semibold">{title}</h2>
      <dl className="divide-y text-sm">
        {entries.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-5 py-3">
            <dt className="text-muted-foreground">{label}</dt>
            <dd className="text-right font-medium wrap-anywhere">{value || '—'}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

export default function General({ employee: e }: { employee: Employee }) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Details
        title="Личные данные"
        entries={[
          ['ФИО', e.name],
          ['Табельный номер', e.employeeId],
          ['Должность', e.role],
          ['Участок', e.site],
          ['Статус', e.archived ? 'В архиве' : 'Работает'],
        ]}
      />
      <Details
        title="Размеры"
        entries={Object.entries(sizeLabels).map(([key, label]) => [
          label,
          e.sizes[key as keyof Sizes],
        ])}
      />
    </div>
  )
}
