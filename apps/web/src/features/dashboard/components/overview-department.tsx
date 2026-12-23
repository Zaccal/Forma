import { getIssuanceRows } from '../lib/dashboard'
import { useDashboard } from './overview-context'
import DepartmentOverview from './ui/department-overview'

export default function OverviewDepartment() {
  const { data, departmentId, setDepartmentId } = useDashboard()

  return (
    <>
      <DepartmentOverview
        departments={data.departments}
        rows={getIssuanceRows(data)}
        selectedId={departmentId}
        onSelect={setDepartmentId}
      />
    </>
  )
}
