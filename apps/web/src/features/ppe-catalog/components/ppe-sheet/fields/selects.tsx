import { categories, seasons, units } from '@/features/ppe-catalog/lib/constants'
import type { PpeDetailsValues } from '@/features/ppe-catalog/schemas/ppe-item.schema'
import { Field, FieldError, FieldLabel } from '@Forma/ui/components/field'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@Forma/ui/components/select'
import { Controller, useFormContext } from 'react-hook-form'

const selects = [
  { name: 'category', label: 'Категория', values: categories },
  { name: 'unit', label: 'Единица измерения', values: units },
  { name: 'season', label: 'Сезонность', values: seasons },
] as const

export default function PpeSelectFields() {
  const { control } = useFormContext<PpeDetailsValues>()

  return selects.map(({ name, label, values }) => (
    <Controller
      key={name}
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          <FieldLabel htmlFor={`ppe-${name}`}>{label}</FieldLabel>
          <Select
            name={field.name}
            value={field.value}
            onValueChange={value => field.onChange(value ?? '')}
            required
          >
            <SelectTrigger
              id={`ppe-${name}`}
              ref={field.ref}
              onBlur={field.onBlur}
              aria-invalid={fieldState.invalid}
              aria-describedby={fieldState.invalid ? `ppe-${name}-error` : undefined}
              className="w-full min-w-0 text-sm data-[size=default]:h-10"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {values.map(value => (
                <SelectItem key={value} value={value} className="text-sm">
                  {value}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <FieldError id={`ppe-${name}-error`} errors={[fieldState.error]} />
        </Field>
      )}
    />
  ))
}
