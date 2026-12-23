import type { PpeItem } from '@/features/dashboard/types'
import { Progress } from '@Forma/ui/components/progress'

interface OverviewSummaryItemProps {
  item: PpeItem
  required: number
  shortage: number
}

export default function OverviewSummaryItem({
  item,
  required,
  shortage,
}: OverviewSummaryItemProps) {
  return (
    <>
      <div>
        <div className="flex items-start justify-between gap-2 text-sm">
          <span className="min-w-0 font-medium">{item.name}</span>
          <span className="shrink-0 tabular-nums">
            {required} {item.unit}
          </span>
        </div>
        <Progress
          value={required - shortage}
          max={required}
          aria-label={`Обеспеченность: ${item.name}, размер ${item.size}`}
          getAriaValueText={() => `На складах: ${required - shortage} из ${required} ${item.unit}`}
          className="my-2 **:data-[slot=progress-track]:h-1.5 **:data-[slot=progress-track]:bg-primary **:data-[slot=progress-indicator]:bg-background/70"
        />
        <div className="flex flex-wrap justify-between gap-1 text-xs text-muted-foreground">
          <span>Размер: {item.size}</span>
          <span>
            {shortage ? `К закупке: ${shortage} ${item.unit}` : 'Есть на складах участков'}
          </span>
        </div>
      </div>
    </>
  )
}
