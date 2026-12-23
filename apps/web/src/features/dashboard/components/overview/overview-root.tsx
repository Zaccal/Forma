'use client'

import { useDashboardState } from '../../hooks/use-dashboard-state'
import type { DashboardData } from '../../types'
import { DashboardContext } from './overview-context'

interface OverviewRootProps {
  children: React.ReactElement | React.ReactElement[]
  data: DashboardData
}

export default function OverviewRoot({ data, children }: OverviewRootProps) {
  const value = useDashboardState(data)

  return (
    <DashboardContext.Provider value={value}>
      <div className="w-full min-w-0 space-y-4 px-4 pb-8 wrap-anywhere sm:space-y-6 sm:px-6 lg:px-8">
        {children}
      </div>
    </DashboardContext.Provider>
  )
}
