import AppSidebar from '@/components/app-shell/app-sidebar/app-sidebar'
import Header from '@/components/app-shell/header/header'
import { SidebarProvider } from '@Forma/ui/components/sidebar'

interface LayoutProps {
  children: React.ReactNode
}

export default function Layout({ children }: LayoutProps) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="min-w-0 flex-1">
        <Header />
        {children}
      </main>
    </SidebarProvider>
  )
}
