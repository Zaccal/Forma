import StatCard from '@/features/dashboard/stat-card'

export default function DashboardPage() {
  return (
    <div>
      <StatCard.Root>
        <StatCard.Card
          stat={{
            title: 'New loeads',
            stat: 42,
          }}
        />
        <StatCard.Card
          stat={{
            title: 'New loeads',
            stat: 42,
          }}
        />
        <StatCard.Card
          stat={{
            title: 'New loeads',
            stat: 42,
          }}
        />
        <StatCard.Card
          stat={{
            title: 'New loeads',
            stat: 42,
          }}
        />
      </StatCard.Root>
    </div>
  )
}
