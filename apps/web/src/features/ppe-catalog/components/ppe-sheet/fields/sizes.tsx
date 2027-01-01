import type { PpeSizesValues } from '@/features/ppe-catalog/schemas/ppe-item.schema'
import { Button } from '@Forma/ui/components/button'
import { Field, FieldDescription, FieldError, FieldLabel } from '@Forma/ui/components/field'
import { Input } from '@Forma/ui/components/input'
import { IconPlus, IconTrash } from '@tabler/icons-react'
import { useFieldArray, useFormContext } from 'react-hook-form'

export default function PpeSizeFields() {
  const {
    control,
    register,
    formState: { errors },
  } = useFormContext<PpeSizesValues>()
  const { fields, append, remove } = useFieldArray({ control, name: 'sizes' })

  return (
    <>
      <FieldDescription>
        Укажите размеры одежды, обуви или «Универсальный». Для одежды можно добавить рост: 50–52 /
        170–176.
      </FieldDescription>
      {!fields.length && (
        <p className="border border-dashed p-4 text-muted-foreground">Размеры пока не заданы.</p>
      )}
      {fields.map((row, index) => (
        <Field key={row.id} data-invalid={Boolean(errors.sizes?.[index])}>
          <FieldLabel htmlFor={`ppe-size-${row.id}`}>Размер {index + 1}</FieldLabel>
          <div className="flex gap-2">
            <Input
              {...register(`sizes.${index}.label`)}
              id={`ppe-size-${row.id}`}
              aria-invalid={Boolean(errors.sizes?.[index])}
              aria-describedby={`ppe-size-error-${row.id}`}
            />
            <Button
              type="button"
              variant="outline"
              size="xl"
              aria-label={`Удалить размер ${index + 1}`}
              onClick={() => remove(index)}
            >
              <IconTrash aria-hidden />
            </Button>
          </div>
          <FieldError id={`ppe-size-error-${row.id}`} errors={[errors.sizes?.[index]?.label]} />
        </Field>
      ))}
      <FieldError errors={[errors.sizes, errors.sizes?.root]} />
      <Button
        type="button"
        variant="outline"
        size="xl"
        className="w-full"
        disabled={fields.length >= 100}
        onClick={() => append({ label: '' })}
      >
        <IconPlus aria-hidden />
        Добавить размер
      </Button>
    </>
  )
}
