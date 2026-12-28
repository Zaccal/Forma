'use client'
import { Badge } from '@Forma/ui/components/badge'
import { Button } from '@Forma/ui/components/button'
import { IconUserPlus, IconArchive, IconUsers } from '@tabler/icons-react'
import Directory from './components/directory'
import { useEmployees } from './hooks/use-employees'
import { emptyFilters, snapshot } from './lib/constants'
import { dateLabel } from './utils/date-label'

export default function Employees() {
  const { open, archive, setArchive, setFilters, employees } = useEmployees()
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs text-muted-foreground">
            <span className="uppercase tracking-wider">Обеспечение СИЗ</span>
            <Badge variant="outline">Демо · {dateLabel(snapshot)}</Badge>
          </div>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Реестр сотрудников</h1>
        </div>
        <Button className="w-full sm:w-auto" size="xl" onClick={() => open({ type: 'add' })}>
          <IconUserPlus />
          Добавить сотрудника
        </Button>
      </div>
      <Directory.Stats />
      <section className="min-w-0 border bg-card">
        <div className="flex items-center justify-between gap-2 px-4 pt-4">
          <h2 className="text-lg font-semibold">{archive ? 'Архив' : 'Список сотрудников'}</h2>
          <Button
            variant="ghost"
            className="text-sm text-muted-foreground"
            onClick={() => {
              setArchive(!archive)
              setFilters(emptyFilters)
            }}
          >
            {archive ? (
              <>
                <IconUsers />К списку
              </>
            ) : (
              <>
                <IconArchive />
                Архив ({employees.filter(e => e.archived).length})
              </>
            )}
          </Button>
        </div>
        <Directory.Filters />
        <Directory.List />
      </section>
    </>
  )
}
