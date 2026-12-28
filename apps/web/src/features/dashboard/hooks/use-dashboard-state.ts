import { useMemo, useState } from 'react'
import { toast } from 'sonner'
import { createDemandCsv } from '../utils/create-demand-csv'
import { getDashboardSummary } from '../utils/get-dashboard-summary'
import { getDemand } from '../utils/get-demand'
import { getIssuanceRows } from '../utils/get-issuance-rows'
import type { DashboardData } from '../types'

export function useDashboardState(data: DashboardData) {
  const [departmentId, setDepartmentId] = useState('all')
  const [horizon, setHorizon] = useState(30)

  const summary = useMemo(() => getDashboardSummary(data, departmentId), [data, departmentId])

  const demand = useMemo(
    () => getDemand(data, summary.rows, horizon),
    [data, summary.rows, horizon],
  )

  const issuanceRows = useMemo(() => getIssuanceRows(data), [data])

  const selectedDepartment = data.departments.find(department => department.id === departmentId)

  function exportDemand() {
    if (!demand.length) return

    const blob = new Blob([createDemandCsv(demand, data.asOf, horizon)], {
      type: 'text/csv;charset=utf-8;',
    })

    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')

    link.href = url
    link.download = `forma-demo-demand-${departmentId}-${data.asOf}-${horizon}d.csv`

    document.body.append(link)
    link.click()
    link.remove()

    setTimeout(() => URL.revokeObjectURL(url), 1000)

    toast.success('Потребность выгружена', {
      description: `CSV · ${selectedDepartment?.name ?? 'Все участки'} · ${horizon} дней`,
    })
  }

  return {
    data,
    departmentId,
    setDepartmentId,
    selectedDepartment,
    horizon,
    setHorizon,
    summary,
    demand,
    issuanceRows,
    exportDemand,
  }
}
