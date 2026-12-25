import Link from 'next/link'
import { Button } from '@Forma/ui/components/button'
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from '@Forma/ui/components/dropdown-menu'
import {
  IconDots,
  IconId,
  IconPencil,
  IconArrowsExchange,
  IconArchive,
  IconRestore,
} from '@tabler/icons-react'
import { useEmployees } from '../../hooks/use-employees'
import type { Employee } from '../../types'

export default function EmployeeActions({
  employee,
  profile = false,
}: {
  employee: Employee
  profile?: boolean
}) {
  const { open } = useEmployees()
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant={profile ? 'outline' : 'ghost'}
            size="icon-lg"
            aria-label={`Действия · ${employee.name}`}
          />
        }
      >
        <IconDots />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="w-60 [&_[role=menuitem]]:min-h-10 [&_[role=menuitem]]:text-sm"
      >
        {!profile && (
          <DropdownMenuItem render={<Link href={`/dashboard/employees/${employee.id}`} />}>
            <IconId />
            Открыть карточку
          </DropdownMenuItem>
        )}
        {employee.archived ? (
          <DropdownMenuItem onClick={() => open({ type: 'restore', employee })}>
            <IconRestore />
            Восстановить
          </DropdownMenuItem>
        ) : (
          <>
            {!profile && (
              <DropdownMenuItem onClick={() => open({ type: 'edit', employee })}>
                <IconPencil />
                Редактировать
              </DropdownMenuItem>
            )}
            <DropdownMenuItem onClick={() => open({ type: 'transfer', employee })}>
              <IconArrowsExchange />
              Перевести на другой участок
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              variant="destructive"
              onClick={() => open({ type: 'archive', employee })}
            >
              <IconArchive />
              Архивировать
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
