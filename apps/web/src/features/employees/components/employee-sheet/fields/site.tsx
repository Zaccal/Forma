import type { EmployeeTransferValues } from '@/features/employees/schemas/employee-transfer.schema'
import { sites } from '@/features/employees/data/demo-data'
import { Field, FieldError, FieldLabel } from '@Forma/ui/components/field'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@Forma/ui/components/select'
import { Controller, useFormContext } from 'react-hook-form'

export default function EmployeeSiteField({ currentSite }: { currentSite?: string }) {
  const { control } = useFormContext<EmployeeTransferValues>()

  return (
    <Controller
      name="site"
      control={control}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          <FieldLabel htmlFor="employee-site">Участок</FieldLabel>
          <Select
            name={field.name}
            value={field.value || null}
            onValueChange={value => field.onChange(value ?? '')}
            disabled={field.disabled}
            required
          >
            <SelectTrigger
              id="employee-site"
              ref={field.ref}
              onBlur={field.onBlur}
              aria-invalid={fieldState.invalid}
              className="w-full min-w-0 bg-card text-sm data-[size=default]:h-10"
            >
              <SelectValue placeholder="Выберите участок" />
            </SelectTrigger>
            <SelectContent>
              {sites.map(site => (
                <SelectItem
                  key={site}
                  value={site}
                  disabled={site === currentSite}
                  className="text-sm"
                >
                  {site}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
        </Field>
      )}
    />
  )
}
