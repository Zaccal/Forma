import { useEmployees } from '@/features/employees/hooks/use-employees'
import {
  employeeDetailsDefaults,
  employeeDetailsSchema,
  type EmployeeDetailsInput,
  type EmployeeDetailsValues,
} from '@/features/employees/schemas/employee-details.schema'
import type { Employee } from '@/features/employees/types'
import { isEmployeeIdTaken } from '@/features/employees/utils/is-employee-id-taken'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import * as EmployeeForm from '../employee-form'

export default function EmployeeDetailsForm({ employee }: { employee?: Employee }) {
  const { employees, save } = useEmployees()
  const form = useForm<EmployeeDetailsInput, unknown, EmployeeDetailsValues>({
    resolver: zodResolver(employeeDetailsSchema),
    defaultValues: employee ?? employeeDetailsDefaults,
  })

  function submit(values: EmployeeDetailsValues) {
    if (isEmployeeIdTaken(employees, values.employeeId, employee?.id)) {
      return form.setError('employeeId', { message: 'Этот табельный номер уже используется.' })
    }

    if (!employee) {
      return save(
        { ...values, id: crypto.randomUUID(), issues: [], history: [] },
        'Создана карточка',
      )
    }

    save(
      { ...employee, ...values },
      employee.site !== values.site
        ? `Изменены данные · ${employee.site} → ${values.site}`
        : 'Обновлены данные сотрудника',
    )
  }

  return (
    <EmployeeForm.Root form={form} onSubmit={submit}>
      <EmployeeForm.Body>
        <EmployeeForm.Details />
        <EmployeeForm.Site />
        <EmployeeForm.Sizes />
      </EmployeeForm.Body>
      <EmployeeForm.Footer submitLabel={employee ? 'Сохранить' : 'Добавить'} />
    </EmployeeForm.Root>
  )
}
