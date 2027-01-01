import { usePpeCatalog } from '@/features/ppe-catalog/hooks/use-ppe-catalog'
import { ppeSizesSchema, type PpeSizesValues } from '@/features/ppe-catalog/schemas/ppe-item.schema'
import type { PpeItem } from '@/features/ppe-catalog/types'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import * as PpeForm from '../ppe-form'

export default function PpeSizesForm({ item }: { item: PpeItem }) {
  const { save } = usePpeCatalog()
  const form = useForm<PpeSizesValues>({
    resolver: zodResolver(ppeSizesSchema),
    defaultValues: { sizes: item.sizes.map(label => ({ label })) },
  })

  function submit({ sizes }: PpeSizesValues) {
    save({ ...item, sizes: sizes.map(row => row.label) }, 'Размеры обновлены')
  }

  return (
    <PpeForm.Root form={form} onSubmit={submit}>
      <PpeForm.Body>
        <PpeForm.Sizes />
      </PpeForm.Body>
      <PpeForm.Footer submitLabel="Сохранить" />
    </PpeForm.Root>
  )
}
