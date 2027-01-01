import { usePpeCatalog } from '@/features/ppe-catalog/hooks/use-ppe-catalog'
import {
  ppeDetailsDefaults,
  ppeDetailsSchema,
  type PpeDetailsValues,
} from '@/features/ppe-catalog/schemas/ppe-item.schema'
import type { PpeItem } from '@/features/ppe-catalog/types'
import { isArticleTaken } from '@/features/ppe-catalog/utils/is-article-taken'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import * as PpeForm from '../ppe-form'

export default function PpeDetailsForm({ item }: { item?: PpeItem }) {
  const { items, save } = usePpeCatalog()
  const form = useForm<PpeDetailsValues>({
    resolver: zodResolver(ppeDetailsSchema),
    defaultValues: item ?? ppeDetailsDefaults,
  })

  function submit(values: PpeDetailsValues) {
    if (isArticleTaken(items, values.article, item?.id)) {
      return form.setError('article', {
        message: 'Этот артикул уже используется, в том числе в архиве.',
      })
    }

    save(
      item
        ? { ...item, ...values }
        : { ...values, id: crypto.randomUUID(), sizes: [], archived: false },
      item ? 'Данные СИЗ обновлены' : 'СИЗ добавлено в каталог',
    )
  }

  return (
    <PpeForm.Root form={form} onSubmit={submit}>
      <PpeForm.Body>
        <PpeForm.Details />
        {!item && (
          <p className="pb-2 text-muted-foreground">
            После создания карточки добавьте доступные варианты в меню «Управлять размерами».
          </p>
        )}
      </PpeForm.Body>
      <PpeForm.Footer submitLabel={item ? 'Сохранить' : 'Добавить СИЗ'} />
    </PpeForm.Root>
  )
}
