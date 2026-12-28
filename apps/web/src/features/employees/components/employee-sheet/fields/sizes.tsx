import type {
  EmployeeDetailsInput,
  EmployeeDetailsValues,
} from '@/features/employees/schemas/employee-details.schema'
import { sizeLabels } from '@/features/employees/lib/employees'
import type { Sizes } from '@/features/employees/types'
import { Field, FieldLabel } from '@Forma/ui/components/field'
import { Input } from '@Forma/ui/components/input'
import { Controller, useFormContext } from 'react-hook-form'

const sizeKeys = Object.keys(sizeLabels) as (keyof Sizes)[]

export default function EmployeeSizeFields() {
  const { control } = useFormContext<EmployeeDetailsInput, unknown, EmployeeDetailsValues>()

  return (
    <fieldset className="grid grid-cols-2 gap-3 border-t pt-4">
      {sizeKeys.map(key => (
        <Controller
          key={key}
          name={`sizes.${key}`}
          control={control}
          render={({ field }) => (
            <Field>
              <FieldLabel htmlFor={`employee-${key}`}>{sizeLabels[key]}</FieldLabel>
              <Input {...field} id={`employee-${key}`} />
            </Field>
          )}
        />
      ))}
    </fieldset>
  )
}
