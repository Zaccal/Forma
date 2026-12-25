import { EmployeesRoot } from '@/features/employees'
import { demoEmployees } from '@/features/employees/data/demo-data'

export default function EmployeesLayout({ children }: { children: React.ReactNode }) {
  return <EmployeesRoot data={demoEmployees}>{children}</EmployeesRoot>
}
