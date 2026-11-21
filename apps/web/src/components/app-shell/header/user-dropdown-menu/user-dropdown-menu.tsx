import { authClient } from '@/lib/auth-client'
import { Avatar, AvatarImage, AvatarFallback } from '@Forma/ui/components/avatar'
import { getInitials } from '@/utils/get-initials'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@Forma/ui/components/dropdown-menu'
import { Skeleton } from '@Forma/ui/components/skeleton'
import UserDropdownMenuContent from './user-dropdown-menu-content'

export default function UserDorpdownMenu() {
  const { data: session, error, isPending } = authClient.useSession()

  return (
    <>
      {!isPending ? (
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Avatar>
                <AvatarImage src={session?.user.image ?? ''} alt="user avatar" />
                <AvatarFallback>{getInitials(session?.user.name)}</AvatarFallback>
              </Avatar>
            }
          />

          <DropdownMenuContent className="w-60">
            <DropdownMenuGroup>
              <DropdownMenuItem disableHighlight>
                <div className="flex items-center gap-2.5">
                  <Avatar>
                    <AvatarImage src={session?.user.image ?? ''} alt="user avatar" />
                    <AvatarFallback>{getInitials(session?.user.name)}</AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col">
                    <span className="font-semibold text-sm">{session?.user.name}</span>
                    <span className="text-xs">{session?.user.email}</span>
                  </div>
                </div>
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <UserDropdownMenuContent />
          </DropdownMenuContent>
        </DropdownMenu>
      ) : (
        <Skeleton className="w-8 h-8 rounded-full" />
      )}

      {error && (
        <div className="flex items-center gap-2.5">
          <Avatar>
            <AvatarFallback>{getInitials()}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="font-semibold text-sm">Профиль недоступен</span>
            <span className="text-xs">Не удалось подтвердить вашу сессию</span>
          </div>
        </div>
      )}
    </>
  )
}
