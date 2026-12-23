'use client'

import type { DashboardData } from './types'
import Overview from './components/overview'

export default function Dashboard({ data }: { data: DashboardData }) {
  return (
    <Overview.Root data={data}>
      <Overview.Header>
        <Overview.Heading />
        <Overview.Export />
      </Overview.Header>

      <Overview.Toolbar>
        <Overview.DepartmentFilter />
        <Overview.Date />
      </Overview.Toolbar>

      <Overview.Stats />
      <Overview.SectionHeading />

      <Overview.Grid>
        <Overview.Department />
        <Overview.Summary />
      </Overview.Grid>

      <Overview.ReplacementAlerts />
      <Overview.RecentIssuance />
      <Overview.Footer />
    </Overview.Root>
  )
}
