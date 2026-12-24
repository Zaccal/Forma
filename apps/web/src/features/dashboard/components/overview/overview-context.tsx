import { createContext, useContext } from 'react'
import type { useDashboardState } from '../../hooks/use-dashboard-state'

type DashboardContextValue = ReturnType<typeof useDashboardState>

export const DashboardContext = createContext<DashboardContextValue | null>(null)

export function useDashboard() {
  const context = useContext(DashboardContext)

  if (!context) {
    throw new Error('useDashboard must be used within Overview.Root')
  }

  return context
}
