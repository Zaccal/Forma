import AppSidebar from '@/components/app-shell/app-sidebar/app-sidebar'
import { SidebarProvider, SidebarTrigger } from '@Forma/ui/components/sidebar'

interface LayoutProps {
  children: React.ReactNode
}

export default function Layout({ children }: LayoutProps) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main>
        <SidebarTrigger />
        {children}
      </main>
    </SidebarProvider>
  )
}
