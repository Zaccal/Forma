import { ChartAreaLinear } from '@/components/chart-area-linear'
import { IconTrendingUp } from '@tabler/icons-react'

interface Stat {
  title: string
  stat: number | string
}

interface StatCardProps {
  stat: Stat
}

const data = [
  { month: 'Январь', sales: 186 },
  { month: 'Февраль', sales: 245 },
  { month: 'Март', sales: 218 },
  { month: 'Апрель', sales: 305 },
  { month: 'Май', sales: 278 },
  { month: 'Июнь', sales: 342 },
  { month: 'Июль', sales: 320 },
  { month: 'Август', sales: 385 },
  { month: 'Сентябрь', sales: 356 },
  { month: 'Октябрь', sales: 412 },
  { month: 'Ноябрь', sales: 390 },
  { month: 'Декабрь', sales: 468 },
] as const

export default function StatCard({ stat }: StatCardProps) {
  return (
    <div className="w-full px-5 py-7 flex items-center justify-between">
      <div className="flex flex-col">
        <span className="text-muted-foreground font-semibold text-sm">{stat.title}</span>

        <div className="flex items-center gap-1.5">
          <span className="font-light text-3xl">{stat.stat}</span>
          <div className="text-success flex items-center gap-1">
            <IconTrendingUp size={20} />
            <span className="text-sm">12%</span>
          </div>
        </div>
      </div>

      <ChartAreaLinear
        data={data}
        xAxisKey={'month'}
        dataKey="sales"
        config={{ sales: { label: 'Sales', color: 'var(--chart-1)' } }}
        className="h-16 max-w-45 w-full"
        showXAxis={false}
      />
    </div>
  )
}
