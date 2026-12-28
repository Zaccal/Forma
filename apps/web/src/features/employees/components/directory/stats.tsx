import { IconUsers, IconShieldCheck, IconAlertTriangle, IconShieldOff } from '@tabler/icons-react'
import StatCard from '../../../dashboard/components/ui/stat-card'
import { useEmployees } from '../../hooks/use-employees'
import { coverage } from '../../utils/coverage'

export default function Stats() {
  const { employees } = useEmployees()
  const active = employees.filter(e => !e.archived).map(coverage)
  const soon = active.filter(status => status === 'soon').length
  return (
    <StatCard.Root>
      <StatCard.Card
        icon={<IconUsers />}
        stat={{ title: 'Всего сотрудников', stat: active.length, description: 'Без учёта архива' }}
      />
      <StatCard.Card
        icon={<IconShieldCheck className="text-success" />}
        stat={{
          title: 'Полностью обеспечены',
          stat: active.filter(s => s === 'valid' || s === 'soon').length,
          description: `Из них скоро замена — ${soon}`,
        }}
      />
      <StatCard.Card
        icon={<IconAlertTriangle />}
        stat={{
          title: 'Требуется замена',
          stat: active.filter(s => s === 'overdue').length,
          description: 'Истёк срок носки',
          tone: 'danger',
        }}
      />
      <StatCard.Card
        icon={<IconShieldOff />}
        stat={{
          title: 'Не обеспечены СИЗ',
          stat: active.filter(s => s === 'missing').length,
          description: 'Неполный комплект',
          tone: 'warning',
        }}
      />
    </StatCard.Root>
  )
}
