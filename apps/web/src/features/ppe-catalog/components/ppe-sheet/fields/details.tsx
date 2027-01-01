import type { PpeDetailsValues } from '@/features/ppe-catalog/schemas/ppe-item.schema'
import { Field, FieldError, FieldLabel } from '@Forma/ui/components/field'
import { Input } from '@Forma/ui/components/input'
import { Textarea } from '@Forma/ui/components/textarea'
import { useFormContext } from 'react-hook-form'
import PpeSelectFields from './selects'

const fields = [
  { name: 'name', label: 'Наименование' },
  { name: 'article', label: 'Артикул' },
] as const

export default function PpeDetailsFields() {
  const {
    register,
    formState: { errors },
  } = useFormContext<PpeDetailsValues>()

  return (
    <>
      {fields.map(({ name, label }) => (
        <Field key={name} data-invalid={Boolean(errors[name])}>
          <FieldLabel htmlFor={`ppe-${name}`}>{label}</FieldLabel>
          <Input
            {...register(name)}
            id={`ppe-${name}`}
            required
            aria-invalid={Boolean(errors[name])}
            aria-describedby={errors[name] ? `ppe-${name}-error` : undefined}
          />
          <FieldError id={`ppe-${name}-error`} errors={[errors[name]]} />
        </Field>
      ))}
      <PpeSelectFields />
      <Field data-invalid={Boolean(errors.wearMonths)}>
        <FieldLabel htmlFor="ppe-wear">Срок носки по умолчанию, мес.</FieldLabel>
        <Input
          {...register('wearMonths', { valueAsNumber: true })}
          type="number"
          min={1}
          step={1}
          id="ppe-wear"
          required
          aria-invalid={Boolean(errors.wearMonths)}
          aria-describedby="ppe-wear-error"
        />
        <FieldError id="ppe-wear-error" errors={[errors.wearMonths]} />
      </Field>
      <Field data-invalid={Boolean(errors.description)}>
        <FieldLabel htmlFor="ppe-description">Описание</FieldLabel>
        <Textarea
          {...register('description')}
          id="ppe-description"
          rows={4}
          className="text-sm md:text-sm"
          aria-invalid={Boolean(errors.description)}
          aria-describedby="ppe-description-error"
        />
        <FieldError id="ppe-description-error" errors={[errors.description]} />
      </Field>
    </>
  )
}
