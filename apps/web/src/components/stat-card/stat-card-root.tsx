interface StatCardRootProps {
  children: React.ReactElement | React.ReactElement[]
}

export default function StatCardRoot({ children }: StatCardRootProps) {
  return (
    <div className="grid grid-cols-1 gap-px overflow-hidden border bg-border *:min-w-0 *:bg-card sm:grid-cols-2 xl:grid-cols-4">
      {children}
    </div>
  )
}
