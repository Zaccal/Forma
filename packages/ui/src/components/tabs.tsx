'use client'

import { Tabs as Primitive } from '@base-ui/react/tabs'
import { cn } from '@Forma/ui/lib/utils'

export const Tabs = Primitive.Root
export const TabsContent = Primitive.Panel

export function TabsList({ className, ...props }: Primitive.List.Props) {
  return <Primitive.List className={cn('flex overflow-x-auto border-b', className)} {...props} />
}

export function TabsTrigger({ className, ...props }: Primitive.Tab.Props) {
  return (
    <Primitive.Tab
      className={cn(
        'shrink-0 border-b-2 border-transparent px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground data-active:border-primary data-active:text-foreground focus-visible:outline-offset-[-3px]',
        className,
      )}
      {...props}
    />
  )
}
