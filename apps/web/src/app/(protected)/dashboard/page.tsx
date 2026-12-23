import Dashboard from '@/features/dashboard'
import { demoDashboardData } from '@/features/dashboard/data/demo-data'

export default function DashboardPage() {
  return <Dashboard data={demoDashboardData} />
}
