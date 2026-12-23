import { Badge } from '@Forma/ui/components/badge'
import { IconAlertTriangle, IconCircleCheck, IconClock } from '@tabler/icons-react'
import { cn } from '@Forma/ui/lib/utils'
import type { ReplacementStatus } from '../../types'

const styles = {
  overdue: {
    icon: IconAlertTriangle,
    className: 'bg-destructive/10 text-destructive',
    label: 'Нужна замена',
  },
  soon: {
    icon: IconClock,
    className: 'bg-amber-500/10 text-amber-800 dark:text-amber-400',
    label: 'Скоро замена',
  },
  valid: {
    icon: IconCircleCheck,
    className: 'bg-success/10 text-green-800 dark:text-green-400',
    label: 'Всё в порядке',
  },
}

export default function StatusBadge({
  status,
  children,
}: {
  status: ReplacementStatus
  children?: React.ReactNode
}) {
  const style = styles[status]
  return (
    <Badge
      variant={status === 'overdue' ? 'destructive' : 'secondary'}
      className={cn(
        'h-auto max-w-full gap-1.5 whitespace-normal px-2 py-1 text-sm',
        style.className,
      )}
    >
      <style.icon className="size-3.5 shrink-0" aria-hidden="true" />
      <span className="min-w-0">{children ?? style.label}</span>
    </Badge>
  )
}
