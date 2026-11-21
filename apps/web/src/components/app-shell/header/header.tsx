'use client'

import { usePathname } from 'next/navigation'
import { navigationItems, navigationItemsFooter } from '../constants'
import { SidebarTrigger } from '@Forma/ui/components/sidebar'

export default function Header() {
  const pathname = usePathname()
  const title = [...navigationItems, ...navigationItemsFooter].find(
    item => item.href === pathname,
  )?.title

  return (
    <header className="border-b border-muted-foreground w-full px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl flex items-center">
        <SidebarTrigger />
        <span>{title}</span>
      </div>
    </header>
  )
}
