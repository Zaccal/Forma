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
import type { ColumnFiltersState } from '@tanstack/react-table'
import type { DataTableInstance } from './features'

interface FiltersProps<T extends object> {
  table: DataTableInstance<T>
  defaultFilters: ColumnFiltersState
  searchLabel: string
  placeholder: string
  className: string
  dropdowns: {
    name: string
    label: string
    items: { value: string; label: string }[]
  }[]
}

export default function Filters<T extends object>({
  table,
  defaultFilters,
  searchLabel,
  placeholder,
  className,
  dropdowns,
}: FiltersProps<T>) {
  const search = table.getColumn('search')
  const changed =
    table.state.columnFilters.length !== defaultFilters.length ||
    defaultFilters.some(({ id, value }) => table.getColumn(id)?.getFilterValue() !== value)

  return (
    <div className={`grid gap-2 p-4 sm:grid-cols-2 ${className}`}>
      <div className="relative">
        <IconSearch aria-hidden className="absolute top-3 left-3 size-4 text-muted-foreground" />
        <Input
          type="search"
          aria-label={searchLabel}
          placeholder={placeholder}
          className="h-10 pl-9 text-sm md:text-sm"
          value={String(search?.getFilterValue() ?? '')}
          onChange={e => search?.setFilterValue(e.target.value)}
        />
      </div>
      {dropdowns.map(({ name, label, items }) => (
        <Select
          key={name}
          items={items}
          value={String(table.getColumn(name)?.getFilterValue() ?? '')}
          onValueChange={value => table.getColumn(name)?.setFilterValue(value ?? '')}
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
        onClick={() => table.setColumnFilters(defaultFilters)}
        aria-label="Сбросить фильтры"
        title="Сбросить фильтры"
      >
        <IconFilterOff />
        <span className="xl:hidden">Сбросить фильтры</span>
      </Button>
    </div>
  )
}
