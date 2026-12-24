'use client'

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@Forma/ui/components/sidebar'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { navigationItems, navigationItemsFooter } from '../constants'

export default function AppSidebar() {
  const pathname = usePathname()
  const { setOpenMobile } = useSidebar()

  function isActive(href: string) {
    return pathname === href || (href !== '/dashboard' && pathname.startsWith(`${href}/`))
  }

  function handleNavigate() {
    setOpenMobile(false)
  }

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-3">
          <Image src={'/favicon/favicon.svg'} alt="Forma-Logo" width={48} height={48} />
          <span className="font-bold text-2xl">Forma.kz</span>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <nav aria-label="Основная навигация">
            <SidebarMenu className="gap-1">
              {navigationItems.map(item => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    className="h-10 text-sm"
                    isActive={isActive(item.href)}
                    render={
                      <Link
                        href={{ pathname: item.href }}
                        aria-current={isActive(item.href) ? 'page' : undefined}
                        onNavigate={handleNavigate}
                      />
                    }
                  >
                    <item.icon aria-hidden="true" />
                    <span>{item.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </nav>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="border-t border-sidebar-border">
        <nav aria-label="Настройки">
          <SidebarMenu>
            {navigationItemsFooter.map(items => (
              <SidebarMenuItem key={items.href}>
                <SidebarMenuButton
                  className="h-10 text-sm"
                  isActive={isActive(items.href)}
                  render={
                    <Link
                      href={{ pathname: items.href }}
                      aria-current={isActive(items.href) ? 'page' : undefined}
                      onNavigate={handleNavigate}
                    />
                  }
                >
                  <items.icon aria-hidden="true" />
                  <span>{items.title}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </nav>
      </SidebarFooter>
    </Sidebar>
  )
}
