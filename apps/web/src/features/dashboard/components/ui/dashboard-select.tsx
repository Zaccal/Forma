import type { ComponentProps } from 'react'
import { IconChevronDown } from '@tabler/icons-react'
import { cn } from '@Forma/ui/lib/utils'

export default function DashboardSelect({
  className,
  children,
  ...props
}: ComponentProps<'select'>) {
  return (
    <div className="relative min-w-0">
      <select
        className={cn(
          'h-10 w-full appearance-none border border-input bg-card py-2 pl-3 pr-9 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring',
          className,
        )}
        {...props}
      >
        {children}
      </select>
      <IconChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute top-3 right-3 size-4 text-muted-foreground"
      />
    </div>
  )
}
