'use client'

import { usePathname } from 'next/navigation'
import { navigationItems, navigationItemsFooter } from '../constants'
import { SidebarTrigger } from '@Forma/ui/components/sidebar'
import UserDorpdownMenu from './user-dropdown-menu/user-dropdown-menu'
import NotificationMenu from './notification-menu'

export default function Header() {
  const pathname = usePathname()
  const title = [...navigationItems, ...navigationItemsFooter].find(
    item => item.href === pathname,
  )?.title

  return (
    <header className="border-b border-muted-foreground w-full px-4 sm:px-6 lg:px-8">
      <div className="py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <SidebarTrigger />
          <span className="font-semibold text-xl">{title}</span>
        </div>

        <div className="flex items-center gap-4">
          <NotificationMenu />
          <UserDorpdownMenu />
        </div>
      </div>
    </header>
  )
}
