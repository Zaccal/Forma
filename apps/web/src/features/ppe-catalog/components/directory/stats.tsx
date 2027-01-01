import { IconArchive, IconCategory, IconHelmet, IconRuler } from '@tabler/icons-react'
import StatCard from '@/components/stat-card'
import { usePpeCatalog } from '../../hooks/use-ppe-catalog'
import { categories } from '../../lib/constants'

export default function Stats() {
  const { items } = usePpeCatalog()
  const active = items.filter(item => !item.archived)
  return (
    <StatCard.Root>
      <StatCard.Card
        icon={<IconHelmet />}
        stat={{
          title: 'Активные позиции',
          stat: active.length,
          description: 'В справочнике предприятия',
        }}
      />
      <StatCard.Card
        icon={<IconCategory />}
        stat={{
          title: 'Категории',
          stat: new Set(active.map(item => item.category)).size,
          description: `Используется из ${categories.length} категорий`,
        }}
      />
      <StatCard.Card
        icon={<IconRuler />}
        stat={{
          title: 'Без размеров',
          stat: active.filter(item => !item.sizes.length).length,
          description: 'Размерные варианты не заданы',
        }}
      />
      <StatCard.Card
        icon={<IconArchive />}
        stat={{
          title: 'В архиве',
          stat: items.filter(item => item.archived).length,
          description: 'Можно восстановить в каталог',
        }}
      />
    </StatCard.Root>
  )
}
