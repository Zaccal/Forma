import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@Forma/ui/components/sheet'
import { useEmployees } from '../../hooks/use-employees'
import type { SheetAction } from '../../types'
import EmployeeDetailsForm from './forms/employee-details-form'
import EmployeeTransferForm from './forms/employee-transfer-form'

const titles = {
  add: 'Добавить сотрудника',
  edit: 'Редактировать данные',
  transfer: 'Перевести на другой участок',
}

export default function EmployeeSheet({ action }: { action: SheetAction }) {
  const { open } = useEmployees()
  const current = action.type === 'add' ? undefined : action.employee

  return (
    <Sheet
      open
      onOpenChange={visible => {
        if (!visible) open(null)
      }}
    >
      <SheetContent className="data-[side=right]:w-full data-[side=right]:sm:max-w-md">
        <SheetHeader>
          <SheetTitle>{titles[action.type]}</SheetTitle>
          <SheetDescription>
            {current?.name ?? 'Новая карточка сотрудника'} · Демо-данные до перезагрузки
          </SheetDescription>
        </SheetHeader>
        {action.type === 'transfer' ? (
          <EmployeeTransferForm employee={action.employee} />
        ) : (
          <EmployeeDetailsForm employee={current} />
        )}
      </SheetContent>
    </Sheet>
  )
}
