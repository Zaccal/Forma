import Link from 'next/link'
import { Badge } from '@Forma/ui/components/badge'
import { Button } from '@Forma/ui/components/button'
import { Input } from '@Forma/ui/components/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@Forma/ui/components/select'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@Forma/ui/components/table'
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@Forma/ui/components/empty'
import {
  IconArchive,
  IconCategory,
  IconFilterOff,
  IconHelmet,
  IconRuler,
  IconSearch,
} from '@tabler/icons-react'
import StatCard from '../../dashboard/components/ui/stat-card'
import { usePpeCatalog } from '../hooks/use-ppe-catalog'
import { categories, defaultFilters, seasons } from '../lib/constants'
import { matches } from '../utils/matches'
import PpeActions from './ppe-actions'
import type { PpeItem } from '../types'

export function PpeStatus({ item }: { item: PpeItem }) {
  return (
    <Badge variant={item.archived ? 'secondary' : 'outline'}>
      {item.archived ? 'В архиве' : 'Активна'}
    </Badge>
  )
}

function Stats() {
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

function Filters() {
  const { filters, setFilters } = usePpeCatalog()
  const dropdowns = [
    {
      name: 'category',
      label: 'Категория',
      items: [
        { value: '', label: 'Все категории' },
        ...categories.map(value => ({ value, label: value })),
      ],
    },
    {
      name: 'season',
      label: 'Сезонность',
      items: [
        { value: '', label: 'Все сезоны' },
        ...seasons.map(value => ({ value, label: value })),
      ],
    },
    {
      name: 'status',
      label: 'Статус позиции',
      items: [
        { value: '', label: 'Все статусы' },
        { value: 'active', label: 'Активные' },
        { value: 'archived', label: 'В архиве' },
      ],
    },
  ] as const
  const changed = Object.entries(defaultFilters).some(
    ([key, value]) => filters[key as keyof typeof filters] !== value,
  )

  return (
    <div className="grid gap-2 p-4 sm:grid-cols-2 xl:grid-cols-[minmax(12rem,1fr)_15rem_12rem_10rem_auto]">
      <div className="relative">
        <IconSearch aria-hidden className="absolute top-3 left-3 size-4 text-muted-foreground" />
        <Input
          type="search"
          aria-label="Поиск по наименованию или артикулу"
          placeholder="Наименование или артикул"
          className="h-10 pl-9 text-sm md:text-sm"
          value={filters.search}
          onChange={event => setFilters(current => ({ ...current, search: event.target.value }))}
        />
      </div>
      {dropdowns.map(({ name, label, items }) => (
        <Select
          key={name}
          items={items}
          value={filters[name]}
          onValueChange={value => setFilters(current => ({ ...current, [name]: value ?? '' }))}
        >
          <SelectTrigger
            aria-label={label}
            className="w-full min-w-0 bg-card text-sm data-[size=default]:h-10"
          >
            <SelectValue className="min-w-0 truncate" />
          </SelectTrigger>
          <SelectContent>
            {items.map(item => (
              <SelectItem key={item.value} value={item.value} className="text-sm">
                {item.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      ))}
      <Button
        variant="outline"
        size="xl"
        disabled={!changed}
        onClick={() => setFilters(defaultFilters)}
        aria-label="Сбросить фильтры"
        title="Сбросить фильтры"
      >
        <IconFilterOff aria-hidden />
        <span className="xl:hidden">Сбросить фильтры</span>
      </Button>
    </div>
  )
}

function List() {
  const { items, filters, setFilters, open } = usePpeCatalog()
  const rows = items.filter(item => matches(item, filters))
  return (
    <>
      {!rows.length ? (
        <Empty className="border-t">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <IconHelmet aria-hidden />
            </EmptyMedia>
            <EmptyTitle>Позиции не найдены</EmptyTitle>
            <EmptyDescription>
              {items.length
                ? 'Попробуйте изменить поиск или фильтры.'
                : 'Добавьте первую позицию в справочник предприятия.'}
            </EmptyDescription>
          </EmptyHeader>
          <Button
            variant="outline"
            onClick={() =>
              items.length ? setFilters({ ...defaultFilters, status: '' }) : open({ type: 'add' })
            }
          >
            {items.length ? 'Показать все позиции' : 'Добавить СИЗ'}
          </Button>
        </Empty>
      ) : (
        <>
          <Table
            className="text-sm [&_td]:px-4 [&_td]:py-3 [&_th]:px-4"
            containerProps={{ className: 'hidden lg:block' }}
          >
            <TableHeader className="border-t bg-muted/50 [&_th]:text-muted-foreground">
              <TableRow>
                {[
                  'Наименование',
                  'Категория',
                  'Ед. измерения',
                  'Срок носки',
                  'Сезонность',
                  'Статус',
                ].map(label => (
                  <TableHead key={label}>{label}</TableHead>
                ))}
                <TableHead>
                  <span className="sr-only">Действия</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map(item => (
                <TableRow key={item.id}>
                  <TableCell>
                    <Link href={`/ppe-catalog/${item.id}`} className="font-medium hover:underline">
                      {item.name}
                    </Link>
                    <p className="mt-1 text-xs text-muted-foreground">{item.article}</p>
                  </TableCell>
                  <TableCell>{item.category}</TableCell>
                  <TableCell>{item.unit}</TableCell>
                  <TableCell className="tabular-nums">{item.wearMonths} мес.</TableCell>
                  <TableCell className="text-muted-foreground">{item.season}</TableCell>
                  <TableCell>
                    <PpeStatus item={item} />
                  </TableCell>
                  <TableCell className="text-right">
                    <PpeActions item={item} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <ul className="lg:hidden">
            {rows.map(item => (
              <li key={item.id} className="flex justify-between gap-3 border-t p-4 text-sm">
                <Link href={`/ppe-catalog/${item.id}`} className="min-w-0 space-y-2 wrap-anywhere">
                  <p className="font-medium">{item.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {item.article} · {item.category}
                  </p>
                  <p>
                    {item.unit} · {item.wearMonths} мес. · {item.season}
                  </p>
                  <PpeStatus item={item} />
                </Link>
                <PpeActions item={item} />
              </li>
            ))}
          </ul>
        </>
      )}
      <div className="border-t px-4 py-3 text-sm text-muted-foreground" role="status">
        Найдено позиций: {rows.length} из {items.length}
      </div>
    </>
  )
}

const Directory = { Stats, Filters, List }
export default Directory
