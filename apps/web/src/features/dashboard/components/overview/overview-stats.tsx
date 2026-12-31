import { IconAlertTriangle, IconClock, IconPackageExport, IconUsers } from '@tabler/icons-react'
import StatCard from '@/components/stat-card'
import { useDashboard } from './overview-context'

export function OverviewStats() {
  const { summary, selectedDepartment, data } = useDashboard()

  return (
    <>
      <StatCard.Root>
        <StatCard.Card
          stat={{
            title: 'Всего сотрудников',
            stat: summary.employees,
            description: selectedDepartment
              ? selectedDepartment.name
              : `На ${data.departments.length} участках`,
          }}
          icon={<IconUsers />}
        />
        <StatCard.Card
          stat={{
            title: 'Выдано СИЗ за 30 дней',
            stat: summary.issued,
            description: 'Единиц спецодежды и защиты',
          }}
          icon={<IconPackageExport />}
        />
        <StatCard.Card
          stat={{
            title: 'Требуют замены',
            stat: summary.overdue,
            description: 'Выдачи с истёкшим сроком, включая сегодня',
            tone: summary.overdue ? 'danger' : 'default',
          }}
          icon={<IconAlertTriangle />}
        />
        <StatCard.Card
          stat={{
            title: 'Скоро истекает срок',
            stat: summary.soon,
            description: 'Выдачи со сроком замены в ближайшие 30 дней',
            tone: summary.soon ? 'warning' : 'default',
          }}
          icon={<IconClock />}
        />
      </StatCard.Root>
    </>
  )
}
