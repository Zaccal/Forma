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
      <main className="w-full">
        <Header />
        <div className="wrapper">{children}</div>
      </main>
    </SidebarProvider>
  )
}
