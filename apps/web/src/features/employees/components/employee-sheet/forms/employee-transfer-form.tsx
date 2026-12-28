import { useEmployees } from '@/features/employees/hooks/use-employees'
import {
  createEmployeeTransferSchema,
  type EmployeeTransferValues,
} from '@/features/employees/schemas/employee-transfer.schema'
import type { Employee } from '@/features/employees/types'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import * as EmployeeForm from '../employee-form'

export default function EmployeeTransferForm({ employee }: { employee: Employee }) {
  const { save } = useEmployees()
  const form = useForm<EmployeeTransferValues>({
    resolver: zodResolver(createEmployeeTransferSchema(employee.site)),
    defaultValues: { site: '' },
  })

  function submit({ site }: EmployeeTransferValues) {
    save({ ...employee, site }, `Перевод · ${employee.site} → ${site}`)
  }

  return (
    <EmployeeForm.Root form={form} onSubmit={submit}>
      <EmployeeForm.Body>
        <p>Текущий участок · {employee.site}</p>
        <EmployeeForm.Site currentSite={employee.site} />
      </EmployeeForm.Body>
      <EmployeeForm.Footer submitLabel="Перевести" />
    </EmployeeForm.Root>
  )
}
