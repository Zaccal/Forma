import type {
  EmployeeDetailsInput,
  EmployeeDetailsValues,
} from '@/features/employees/schemas/employee-details.schema'
import { Field, FieldError, FieldLabel } from '@Forma/ui/components/field'
import { Input } from '@Forma/ui/components/input'
import { Controller, useFormContext } from 'react-hook-form'

const fields = [
  { name: 'name', label: 'ФИО' },
  { name: 'employeeId', label: 'Табельный номер' },
  { name: 'role', label: 'Должность' },
] as const

export default function EmployeeDetailsFields() {
  const { control } = useFormContext<EmployeeDetailsInput, unknown, EmployeeDetailsValues>()

  return fields.map(({ name, label }) => (
    <Controller
      key={name}
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          <FieldLabel htmlFor={`employee-${name}`}>{label}</FieldLabel>
          <Input {...field} id={`employee-${name}`} required aria-invalid={fieldState.invalid} />
          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
        </Field>
      )}
    />
  ))
}
