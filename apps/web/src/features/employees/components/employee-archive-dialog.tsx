import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@Forma/ui/components/alert-dialog'
import { useEmployees } from '../hooks/use-employees'
import type { ArchiveAction } from '../types'

export default function EmployeeArchiveDialog({ action }: { action: ArchiveAction }) {
  const { open, save } = useEmployees()
  const { employee } = action
  const archiving = action.type === 'archive'

  function confirm() {
    save(
      { ...employee, archived: archiving },
      archiving ? 'Перемещён в архив' : 'Восстановлен из архива',
    )
  }

  return (
    <AlertDialog
      open
      onOpenChange={visible => {
        if (!visible) open(null)
      }}
    >
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            {archiving ? 'Архивировать сотрудника?' : 'Восстановить сотрудника?'}
          </AlertDialogTitle>
          <AlertDialogDescription>
            {employee.name}{' '}
            {archiving
              ? 'исчезнет из основного списка и статистики. Карточку можно восстановить из архива.'
              : 'вернётся в основной список сотрудников.'}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Отмена</AlertDialogCancel>
          <AlertDialogAction variant={archiving ? 'destructive' : 'default'} onClick={confirm}>
            {archiving ? 'Архивировать' : 'Восстановить'}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
