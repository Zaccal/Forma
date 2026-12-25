'use client'
import { EmployeesContext, useEmployeesState } from './hooks/use-employees'
import EmployeeSheet from './components/ui/employee-sheet'
import type { Employee } from './types'

export default function EmployeesRoot({
  children,
  data,
}: {
  children: React.ReactNode
  data: Employee[]
}) {
  const state = useEmployeesState(data)
  return (
    <EmployeesContext.Provider value={state}>
      <div className="min-w-0 space-y-5 px-4 pt-3 pb-8 sm:space-y-6 sm:px-6 lg:px-8">
        {children}
      </div>
      {state.action && <EmployeeSheet action={state.action} />}
    </EmployeesContext.Provider>
  )
}
