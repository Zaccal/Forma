import { Input } from '@Forma/ui/components/input'
import { Button } from '@Forma/ui/components/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@Forma/ui/components/select'
import { IconSearch, IconFilterOff } from '@tabler/icons-react'
import { useEmployees } from '../../hooks/use-employees'
import { emptyFilters, labels } from '../../lib/constants'
import { sites } from '../../data/demo-data'

export default function Filters() {
  const { employees, filters, setFilters } = useEmployees()
  const roles = [...new Set(employees.map(e => e.role))].sort((a, b) => a.localeCompare(b, 'ru'))
  const dropdowns = [
    {
      name: 'site',
      label: 'Участок',
      items: [
        { value: '', label: 'Все участки' },
        ...sites.map(site => ({ value: site, label: site })),
      ],
    },
    {
      name: 'role',
      label: 'Должность',
      items: [
        { value: '', label: 'Все должности' },
        ...roles.map(role => ({ value: role, label: role })),
      ],
    },
    {
      name: 'status',
      label: 'Статус СИЗ',
      items: [
        { value: '', label: 'Все статусы СИЗ' },
        ...Object.entries(labels).map(([value, label]) => ({ value, label })),
      ],
    },
  ] as const

  return (
    <div className="grid gap-2 p-4 sm:grid-cols-2 xl:grid-cols-[minmax(15rem,1fr)_10rem_12rem_14rem_auto]">
      <div className="relative">
        <IconSearch aria-hidden className="absolute top-3 left-3 size-4 text-muted-foreground" />
        <Input
          type="search"
          aria-label="Поиск по ФИО или табельному номеру"
          placeholder="ФИО или табельный номер"
          className="h-10 pl-9 md:text-sm text-sm"
          value={filters.search}
          onChange={e => setFilters({ ...filters, search: e.target.value })}
        />
      </div>
      {dropdowns.map(({ name, label, items }) => (
        <Select
          key={name}
          items={items}
          value={filters[name]}
          onValueChange={value => setFilters(prev => ({ ...prev, [name]: value ?? '' }))}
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
        disabled={!Object.values(filters).some(Boolean)}
        onClick={() => setFilters(emptyFilters)}
        aria-label="Сбросить фильтры"
        title="Сбросить фильтры"
      >
        <IconFilterOff />
        <span className="xl:hidden">Сбросить фильтры</span>
      </Button>
    </div>
  )
}
