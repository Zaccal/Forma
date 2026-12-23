import type { PropsWithChildren } from 'react'

export function OverviewGrid({ children }: PropsWithChildren) {
  return (
    <div className="grid min-w-0 items-stretch gap-6 xl:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
      {children}
    </div>
  )
}
