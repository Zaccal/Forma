import { Separator } from '@Forma/ui/components/separator'

interface StatCardRootProps {
  children: React.ReactElement | React.ReactElement[]
}

export default function StatCardRoot({ children }: StatCardRootProps) {
  return (
    <div className="w-full">
      <Separator />

      <div
        className="grid place-items-center gap-px bg-border *:w-full *:bg-background *:p-4"
        style={{
          gridTemplateColumns: `repeat(auto-fit, minmax(min(100%, 220px), 1fr))`,
        }}
      >
        {children}
      </div>

      <Separator />
    </div>
  )
}
