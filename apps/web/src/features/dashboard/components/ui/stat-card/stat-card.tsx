import { cn } from '@Forma/ui/lib/utils'
import {
  Card,
  CardHeader,
  CardTitle,
  CardAction,
  CardContent,
  CardDescription,
} from '@Forma/ui/components/card'
import { IconTrendingDown, IconTrendingUp } from '@tabler/icons-react'
import type { ReactNode } from 'react'

interface Stat {
  title: string
  stat: number | string
  percentage?: number
  description?: string
  tone?: 'default' | 'danger' | 'warning'
  decreaseIsGood?: boolean
}

interface StatCardProps {
  stat: Stat
  icon?: ReactNode
}

export default function StatCard({ stat, icon }: StatCardProps) {
  const isIncrease = (stat.percentage ?? 0) > 0
  const isPositive = stat.decreaseIsGood ? !isIncrease : isIncrease

  return (
    <Card className="w-full gap-3 p-4 ring-0 sm:p-5">
      <CardHeader className="items-center gap-2 px-0">
        <CardTitle className="font-sans text-sm text-muted-foreground">{stat.title}</CardTitle>
        <CardAction
          aria-hidden="true"
          className={cn(
            'text-muted-foreground [&_svg]:size-5',
            stat.tone === 'danger' && 'text-destructive',
            stat.tone === 'warning' && 'text-amber-700 dark:text-amber-400',
          )}
        >
          {icon}
        </CardAction>
      </CardHeader>

      <CardContent className="space-y-3 px-0">
        <div className="flex items-center gap-1.5">
          <span
            className={cn(
              'font-light text-4xl tabular-nums',
              stat.tone === 'danger' && 'text-destructive',
              stat.tone === 'warning' && 'text-amber-700 dark:text-amber-400',
            )}
          >
            {stat.stat}
          </span>
          {stat.percentage !== undefined && (
            <div
              className={cn(
                ' flex items-center gap-1',
                isPositive ? 'text-success' : 'text-destructive',
              )}
            >
              {isIncrease ? (
                <IconTrendingUp size={20} aria-hidden="true" />
              ) : (
                <IconTrendingDown size={20} aria-hidden="true" />
              )}
              <span className="text-sm">{stat.percentage}%</span>
            </div>
          )}
        </div>
        {stat.description && (
          <CardDescription className="text-sm">{stat.description}</CardDescription>
        )}
      </CardContent>
    </Card>
  )
}
