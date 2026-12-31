import { EmployeeProfile } from '@/features/employees'

export default async function EmployeePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  return <EmployeeProfile id={id} />
}
