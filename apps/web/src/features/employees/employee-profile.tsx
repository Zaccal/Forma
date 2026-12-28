'use client'
import Link from 'next/link'
import { IconArrowLeft, IconPencil } from '@tabler/icons-react'
import { Button } from '@Forma/ui/components/button'
import { Badge } from '@Forma/ui/components/badge'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@Forma/ui/components/tabs'
import EmployeeActions from './components/employee-actions'
import CoverageBadge from './components/coverage-badge'
import General from './components/profile/details'
import { Issued, History, Norms } from './components/profile/equipment'
import { useEmployees } from './hooks/use-employees'
import { snapshot } from './lib/constants'
import { dateLabel } from './utils/date-label'

const tabs = [
  { title: 'Общая информация', Content: General },
  { title: 'Выданные СИЗ', Content: Issued },
  { title: 'История операций', Content: History },
  { title: 'Нормы обеспечения', Content: Norms },
]
export default function EmployeeProfile({ id }: { id: string }) {
  const { employees, open } = useEmployees()
  const employee = employees.find(e => e.id === id)
  const back = (
    <Link
      href="/dashboard/employees"
      className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
    >
      <IconArrowLeft size={16} />
      Все сотрудники
    </Link>
  )
  if (!employee)
    return (
      <>
        {back}
        <h1 className="text-2xl font-semibold">Сотрудник не найден</h1>
      </>
    )
  return (
    <>
      {back}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="min-w-0 space-y-2 wrap-anywhere">
          <div className="flex flex-wrap items-center gap-2">
            <CoverageBadge employee={employee} />
            {employee.archived && <Badge>В архиве</Badge>}
            <Badge variant="outline">Демо · {dateLabel(snapshot)}</Badge>
          </div>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{employee.name}</h1>
          <p className="text-sm text-muted-foreground">
            Таб. № {employee.employeeId} · {employee.role} · {employee.site}
          </p>
        </div>
        <div className="flex gap-2">
          {!employee.archived && (
            <Button size="lg" className="text-sm" onClick={() => open({ type: 'edit', employee })}>
              <IconPencil />
              Редактировать
            </Button>
          )}
          <EmployeeActions employee={employee} profile />
        </div>
      </div>
      <Tabs defaultValue={0} className="min-w-0 space-y-5">
        <TabsList aria-label="Карточка сотрудника">
          {tabs.map(({ title }, index) => (
            <TabsTrigger key={title} value={index}>
              {title}
            </TabsTrigger>
          ))}
        </TabsList>
        {tabs.map(({ title, Content }, index) => (
          <TabsContent key={title} value={index}>
            <Content employee={employee} />
          </TabsContent>
        ))}
      </Tabs>
    </>
  )
}
