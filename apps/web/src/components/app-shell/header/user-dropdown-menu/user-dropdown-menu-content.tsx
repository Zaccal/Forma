import { authClient } from '@/lib/auth-client'
import {
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from '@Forma/ui/components/dropdown-menu'
import { IconLogout, IconUser } from '@tabler/icons-react'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'

export default function UserDropdownMenuContent() {
  const router = useRouter()

  function signOutHandler() {
    toast.promise(
      authClient.signOut().then(({ error }) => {
        if (error) throw new Error(error.message)

        router.refresh()
      }),
      {
        loading: 'Выход из аккаунта...',
        success: 'Вы успешно вышли из аккаунта',
        error: 'Не удалось выйти из аккаунта. Попробуйте ещё раз.',
      },
    )
  }

  return (
    <>
      <DropdownMenuSeparator />
      <DropdownMenuGroup>
        <DropdownMenuItem>
          <IconUser />
          Мой профиль
        </DropdownMenuItem>
      </DropdownMenuGroup>
      <DropdownMenuSeparator />
      <DropdownMenuGroup>
        <DropdownMenuItem onClick={signOutHandler} variant="destructive">
          <IconLogout />
          Выйти
        </DropdownMenuItem>
      </DropdownMenuGroup>
    </>
  )
}
