import { useDashboard } from './overview-context'
import DemandSummary from './ui/demand-summary'

export default function OverviewSummary() {
  const { demand, data, horizon, setHorizon, exportDemand } = useDashboard()

  return (
    <>
      <DemandSummary
        rows={demand}
        items={data.items}
        horizon={horizon}
        asOf={data.asOf}
        onHorizonChange={setHorizon}
        onExport={exportDemand}
      />
    </>
  )
}
