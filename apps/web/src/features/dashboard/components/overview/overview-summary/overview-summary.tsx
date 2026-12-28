import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from '@Forma/ui/components/card'
import { useDashboard } from '../overview-context'
import { IconDownload } from '@tabler/icons-react'
import { Button } from '@Forma/ui/components/button'
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '@Forma/ui/components/select'
import { addDays } from '@/features/dashboard/utils/add-days'
import { formatDate } from '@/features/dashboard/utils/format-date'
import OverviewSummaryItem from './overview-summary-item'
import OverviewSummaryEmpty from './overview-summary-empty'

export default function OverviewSummary() {
  const {
    demand: rows,
    data: { items, asOf },
    horizon,
    setHorizon: onHorizonChange,
    exportDemand: onExport,
  } = useDashboard()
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
      <CardHeader className="flex flex-wrap items-start justify-between gap-3 border-b p-4 sm:p-5">
        <div className="min-w-0">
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
          <SelectTrigger
            className="min-h-11 w-full sm:min-h-8 sm:w-auto"
            aria-label="Период расчёта потребности"
          >
            <SelectValue>{horizon} дней</SelectValue>
          </SelectTrigger>
          <SelectContent className="`**:data-[slot=select-item]:min-h-11 sm:**:data-[slot=select-item]:min-h-0">
            <SelectItem value={30}>30 дней</SelectItem>
            <SelectItem value={60}>60 дней</SelectItem>
            <SelectItem value={90}>90 дней</SelectItem>
          </SelectContent>
        </Select>
      </CardHeader>
      <CardContent className="grid grid-cols-2 gap-3 px-4 pt-4 sm:gap-4 sm:px-5 sm:pt-5">
        <div className="min-w-0">
          <p className="text-sm text-muted-foreground">Нужно заменить</p>
          <p className="mt-1 text-3xl font-light tabular-nums">
            {totals.required}
            <span className="ml-1.5 text-sm text-muted-foreground">ед.</span>
          </p>
        </div>
        <div className="min-w-0 border-l pl-3 sm:pl-5">
          <p className="text-sm text-muted-foreground">Не хватает на складах</p>
          <p className="mt-1 text-3xl font-light text-primary tabular-nums">
            {totals.shortage}
            <span className="ml-1.5 text-sm text-muted-foreground">ед.</span>
          </p>
        </div>
      </CardContent>
      <CardContent className="min-w-0 flex-1 space-y-5 p-4 sm:p-5">
        {groups.length === 0 ? (
          <OverviewSummaryEmpty />
        ) : (
          groups.map(({ item, required, shortage }) => (
            <OverviewSummaryItem
              key={item.id}
              item={item}
              required={required}
              shortage={shortage}
            />
          ))
        )}
      </CardContent>
      <CardFooter className="flex-col items-stretch gap-4 bg-muted/20 p-4 sm:p-5">
        <p className="text-sm leading-relaxed text-muted-foreground">
          Включая просроченные СИЗ. Остатки учитываются отдельно по каждому складу и размеру, без
          перемещения между участками.
        </p>
        <Button
          variant="outline"
          className="h-auto min-h-11 w-full whitespace-normal py-2 text-sm sm:min-h-10"
          disabled={rows.length === 0}
          onClick={onExport}
        >
          <IconDownload aria-hidden="true" />
          <span className="min-w-0">Выгрузить потребность · CSV</span>
        </Button>
      </CardFooter>
    </Card>
  )
}
