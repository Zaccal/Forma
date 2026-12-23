import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from '@Forma/ui/components/card'
import { IconDownload, IconPackage } from '@tabler/icons-react'
import { Button } from '@Forma/ui/components/button'
import type { DemandRow, PpeItem } from '../../types'
import { addDays, formatDate } from '../../lib/dashboard'
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
} from '@Forma/ui/components/empty'
import { Progress } from '@Forma/ui/components/progress'
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '@Forma/ui/components/select'

interface DemandSummaryProps {
  rows: DemandRow[]
  items: PpeItem[]
  horizon: number
  asOf: string
  onHorizonChange: (days: number) => void
  onExport: () => void
}

export default function DemandSummary({
  rows,
  items,
  horizon,
  asOf,
  onHorizonChange,
  onExport,
}: DemandSummaryProps) {
  const totals = rows.reduce(
    (total, row) => ({
      required: total.required + row.required,
      shortage: total.shortage + row.shortage,
    }),
    { required: 0, shortage: 0 },
  )
  const groups = items
    .map(item => {
      const matches = rows.filter(row => row.item.id === item.id)
      return {
        item,
        required: matches.reduce((sum, row) => sum + row.required, 0),
        shortage: matches.reduce((sum, row) => sum + row.shortage, 0),
      }
    })
    .filter(group => group.required > 0)

  return (
    <Card className="min-w-0 gap-0 border py-0 ring-0" role="region" aria-labelledby="demand-title">
      <CardHeader className="flex flex-wrap items-start justify-between gap-3 border-b p-5">
        <div>
          <CardTitle className="font-sans text-base font-semibold">
            <h2 id="demand-title">Потребность в СИЗ</h2>
          </CardTitle>
          <CardDescription className="mt-1 text-sm">
            По срокам носки до {formatDate(addDays(asOf, horizon))}
          </CardDescription>
        </div>
        <Select
          value={horizon}
          onValueChange={value => {
            if (value !== null) onHorizonChange(value)
          }}
        >
          <SelectTrigger aria-label="Период расчёта потребности">
            <SelectValue>{horizon} дней</SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={30}>30 дней</SelectItem>
            <SelectItem value={60}>60 дней</SelectItem>
            <SelectItem value={90}>90 дней</SelectItem>
          </SelectContent>
        </Select>
      </CardHeader>
      <CardContent className="grid grid-cols-2 gap-4 px-5 pt-5">
        <div>
          <p className="text-sm text-muted-foreground">Нужно заменить</p>
          <p className="mt-1 text-3xl font-light tabular-nums">
            {totals.required}
            <span className="ml-1.5 text-sm text-muted-foreground">ед.</span>
          </p>
        </div>
        <div className="border-l pl-5">
          <p className="text-sm text-muted-foreground">Не хватает на складах</p>
          <p className="mt-1 text-3xl font-light text-primary tabular-nums">
            {totals.shortage}
            <span className="ml-1.5 text-sm text-muted-foreground">ед.</span>
          </p>
        </div>
      </CardContent>
      <CardContent className="flex-1 space-y-5 p-5">
        {groups.length === 0 ? (
          <Empty className="h-full min-h-36 p-0 md:p-0" role="status">
            <EmptyHeader>
              <EmptyMedia>
                <IconPackage aria-hidden="true" className="size-8 text-muted-foreground" />
              </EmptyMedia>
              <EmptyTitle className="font-sans">Замена пока не требуется</EmptyTitle>
              <EmptyDescription>В выбранном периоде нет истекающих сроков.</EmptyDescription>
            </EmptyHeader>
          </Empty>
        ) : (
          groups.map(({ item, required, shortage }) => (
            <div key={item.id}>
              <div className="flex items-center justify-between gap-2 text-sm">
                <span className="font-medium">{item.name}</span>
                <span className="tabular-nums">
                  {required} {item.unit}
                </span>
              </div>
              <Progress
                value={required - shortage}
                max={required}
                aria-label={`Обеспеченность: ${item.name}, размер ${item.size}`}
                getAriaValueText={() =>
                  `На складах: ${required - shortage} из ${required} ${item.unit}`
                }
                className="my-2 [&_[data-slot=progress-track]]:h-1.5 [&_[data-slot=progress-track]]:bg-primary [&_[data-slot=progress-indicator]]:bg-background/70"
              />
              <div className="flex flex-wrap justify-between gap-1 text-xs text-muted-foreground">
                <span>Размер: {item.size}</span>
                <span>
                  {shortage ? `К закупке: ${shortage} ${item.unit}` : 'Есть на складах участков'}
                </span>
              </div>
            </div>
          ))
        )}
      </CardContent>
      <CardFooter className="flex-col items-stretch gap-4 bg-muted/20 p-5">
        <p className="text-sm leading-relaxed text-muted-foreground">
          Включая просроченные СИЗ. Остатки учитываются отдельно по каждому складу и размеру, без
          перемещения между участками.
        </p>
        <Button
          variant="outline"
          className="h-10 w-full text-sm"
          disabled={rows.length === 0}
          onClick={onExport}
        >
          <IconDownload aria-hidden="true" />
          Выгрузить потребность · CSV
        </Button>
      </CardFooter>
    </Card>
  )
}
