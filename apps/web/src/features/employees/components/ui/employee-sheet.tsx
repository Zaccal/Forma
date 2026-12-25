import { useState, type FormEvent } from 'react'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from '@Forma/ui/components/sheet'
import { Button } from '@Forma/ui/components/button'
import { Input } from '@Forma/ui/components/input'
import DashboardSelect from '../../../dashboard/components/ui/dashboard-select'
import { sites } from '../../data/demo-data'
import { sizeLabels, snapshot } from '../../lib/employees'
import { useEmployees } from '../../hooks/use-employees'
import type { Action, Sizes, Employee } from '../../types'

const titles = {
  add: 'Добавить сотрудника',
  edit: 'Редактировать данные',
  transfer: 'Перевести на другой участок',
  archive: 'Архивировать сотрудника',
  restore: 'Восстановить сотрудника',
}
const submitLabels = {
  add: 'Добавить',
  edit: 'Сохранить',
  transfer: 'Перевести',
  archive: 'Архивировать',
  restore: 'Восстановить',
}
const sizeKeys = Object.keys(sizeLabels) as (keyof Sizes)[]

export default function EmployeeSheet({ action }: { action: Action }) {
  const { open, save, employees } = useEmployees()
  const [error, setError] = useState('')
  const { type } = action
  const current = action.type === 'add' ? undefined : action.employee
  const editing = type === 'edit' || type === 'add'
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const read = (field: string) => String(form.get(field) ?? '').trim()
    function record(employee: Employee, description: string) {
      save({ ...employee, history: [{ date: snapshot, action: description }, ...employee.history] })
    }
    if (current && (type === 'archive' || type === 'restore')) {
      record(
        { ...current, archived: type === 'archive' },
        type === 'archive' ? 'Перемещён в архив' : 'Восстановлен из архива',
      )
      return
    }
    const site = read('site')
    if (current && type === 'transfer') {
      record({ ...current, site }, `Перевод · ${current.site} → ${site}`)
      return
    }
    const name = read('name').replace(/\s+/g, ' ')
    const number = read('number')
    const role = read('role')
    if (!name || !number || !role) return setError('Заполните ФИО, табельный номер и должность.')
    if (employees.some(e => e.id !== current?.id && e.number === number))
      return setError('Этот табельный номер уже используется.')
    const sizes = Object.fromEntries(sizeKeys.map(key => [key, read(key)])) as Sizes
    record(
      {
        id: current?.id ?? crypto.randomUUID(),
        name,
        number,
        role,
        site,
        sizes,
        issues: current?.issues ?? [],
        history: current?.history ?? [],
      },
      !current
        ? 'Создана карточка'
        : current.site !== site
          ? `Изменены данные · ${current.site} → ${site}`
          : 'Обновлены данные сотрудника',
    )
  }
  return (
    <Sheet
      open
      onOpenChange={visible => {
        if (!visible) open(null)
      }}
    >
      <SheetContent className="data-[side=right]:w-full data-[side=right]:sm:max-w-md">
        <SheetHeader>
          <SheetTitle>{titles[type]}</SheetTitle>
          <SheetDescription>
            {current?.name ?? 'Новая карточка сотрудника'} · Демо-данные до перезагрузки
          </SheetDescription>
        </SheetHeader>
        <form onSubmit={submit} className="flex min-h-0 flex-1 flex-col">
          <div className="space-y-4 overflow-y-auto px-5 text-sm [&_label]:grid [&_label]:gap-1.5 [&_input]:h-10 [&_input]:text-sm">
            {editing && (
              <>
                <label>
                  ФИО
                  <Input name="name" required defaultValue={current?.name} />
                </label>
                <label>
                  Табельный номер
                  <Input name="number" required defaultValue={current?.number} />
                </label>
                <label>
                  Должность
                  <Input name="role" required defaultValue={current?.role} />
                </label>
              </>
            )}
            {type === 'transfer' && <p>Текущий участок · {current?.site}</p>}
            {(editing || type === 'transfer') && (
              <label>
                Участок
                <DashboardSelect
                  name="site"
                  required
                  defaultValue={type === 'transfer' ? '' : (current?.site ?? '')}
                >
                  <option value="" disabled>
                    Выберите участок
                  </option>
                  {sites.map(site => (
                    <option key={site} disabled={type === 'transfer' && site === current?.site}>
                      {site}
                    </option>
                  ))}
                </DashboardSelect>
              </label>
            )}
            {editing && (
              <fieldset className="grid grid-cols-2 gap-3 border-t pt-4">
                {sizeKeys.map(key => (
                  <label key={key}>
                    {sizeLabels[key]}
                    <Input name={key} defaultValue={current?.sizes[key]} />
                  </label>
                ))}
              </fieldset>
            )}
            {type === 'archive' && (
              <p>
                Сотрудник исчезнет из основного списка и статистики. Карточку можно восстановить из
                архива.
              </p>
            )}
            {type === 'restore' && <p>Карточка вернётся в основной список сотрудников.</p>}
          </div>
          <SheetFooter>
            {error && (
              <p role="alert" className="text-destructive">
                {error}
              </p>
            )}
            <Button
              type="submit"
              size="xl"
              variant={type === 'archive' ? 'destructive' : 'default'}
            >
              {submitLabels[type]}
            </Button>
            <Button type="button" size="xl" variant="outline" onClick={() => open(null)}>
              Отмена
            </Button>
          </SheetFooter>
        </form>
      </SheetContent>
    </Sheet>
  )
}
