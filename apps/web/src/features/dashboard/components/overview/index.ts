import OverviewDepartment from './overview-department/overview-department'
import {
  OverviewFooter,
  OverviewRecentIssuance,
  OverviewReplacementAlerts,
} from './overview-footer'
import { OverviewGrid } from './overview-grid'
import { OverviewExport, OverviewHeader, OverviewHeading } from './overview-header'
import OverviewRoot from './overview-root'
import { OverviewSectionHeading } from './overview-section-heading'
import { OverviewStats } from './overview-stats'
import OverviewSummary from './overview-summary/overview-summary'
import { OverviewDate, OverviewDepartmentFilter, OverviewToolbar } from './overview-toolbar'

const Overview = {
  Root: OverviewRoot,
  Header: OverviewHeader,
  Heading: OverviewHeading,
  Export: OverviewExport,
  Toolbar: OverviewToolbar,
  DepartmentFilter: OverviewDepartmentFilter,
  Date: OverviewDate,
  Stats: OverviewStats,
  SectionHeading: OverviewSectionHeading,
  Grid: OverviewGrid,
  Department: OverviewDepartment,
  Summary: OverviewSummary,
  ReplacementAlerts: OverviewReplacementAlerts,
  RecentIssuance: OverviewRecentIssuance,
  Footer: OverviewFooter,
}

export default Overview
