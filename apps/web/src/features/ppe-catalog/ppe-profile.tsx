'use client'

import Link from 'next/link'
import { Badge } from '@Forma/ui/components/badge'
import { Button } from '@Forma/ui/components/button'
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from '@Forma/ui/components/empty'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@Forma/ui/components/table'
import { IconArrowLeft, IconPencil, IconRuler } from '@tabler/icons-react'
import { usePpeCatalog } from './hooks/use-ppe-catalog'
import PpeActions from './components/ppe-actions'
import { PpeStatus } from './components/directory'

export default function PpeProfile({ id }: { id: string }) {
  const { items, open, availability, asOf } = usePpeCatalog()
  const item = items.find(row => row.id === id)
  const back = (
    <Link
      href="/ppe-catalog"
      className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
    >
      <IconArrowLeft size={16} aria-hidden />
      Все СИЗ
    </Link>
  )

  if (!item)
    return (
      <>
        {back}
        <Empty className="border bg-card">
          <EmptyHeader>
            <EmptyTitle>
              <h1>Позиция не найдена</h1>
            </EmptyTitle>
            <EmptyDescription>
              Проверьте адрес или вернитесь в каталог. Добавленные в демо-режиме позиции доступны до
              перезагрузки страницы.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      </>
    )

  const stock = availability.filter(row => row.itemId === item.id)
  const entries = [
    ['Наименование', item.name],
    ['Артикул', item.article],
    ['Категория', item.category],
    ['Единица измерения', item.unit],
    ['Срок носки по умолчанию', `${item.wearMonths} мес.`],
    ['Сезонность', item.season],
  ]

  return (
    <>
      {back}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="min-w-0 space-y-2 wrap-anywhere">
          <div className="flex gap-2">
            <PpeStatus item={item} />
            <Badge variant="outline">Демо</Badge>
          </div>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{item.name}</h1>
          <p className="text-sm text-muted-foreground">
            {item.article} · {item.category}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {!item.archived && (
            <Button size="xl" onClick={() => open({ type: 'edit', item })}>
              <IconPencil aria-hidden />
              Редактировать
            </Button>
          )}
          <PpeActions item={item} profile />
        </div>
      </div>
      {item.archived && (
        <p className="border bg-muted/50 p-4 text-sm text-muted-foreground">
          Позиция в архиве. Чтобы изменить данные или размеры, восстановите её через меню действий.
        </p>
      )}
      <div className="grid items-start gap-4 lg:grid-cols-2">
        <section className="min-w-0 border bg-card p-5" aria-labelledby="ppe-details-heading">
          <h2 id="ppe-details-heading" className="mb-3 text-lg font-semibold">
            Общая информация
          </h2>
          <dl className="divide-y text-sm">
            {entries.map(([label, value]) => (
              <div key={label} className="flex justify-between gap-5 py-3">
                <dt className="text-muted-foreground">{label}</dt>
                <dd className="min-w-0 text-right font-medium wrap-anywhere">{value}</dd>
              </div>
            ))}
          </dl>
          <h3 className="mt-4 text-sm font-medium">Описание</h3>
          <p className="mt-2 whitespace-pre-wrap text-sm text-muted-foreground wrap-anywhere">
            {item.description || 'Описание не добавлено.'}
          </p>
        </section>
        <section
          className="min-w-0 space-y-4 border bg-card p-5"
          aria-labelledby="ppe-sizes-heading"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="ppe-sizes-heading" className="text-lg font-semibold">
              Доступные размеры
            </h2>
            {!item.archived && (
              <Button variant="outline" size="xl" onClick={() => open({ type: 'sizes', item })}>
                <IconRuler aria-hidden />
                Управлять размерами
              </Button>
            )}
          </div>
          <p className="text-sm text-muted-foreground">
            Варианты размеров для этой позиции справочника.
          </p>
          {item.sizes.length ? (
            <ul className="flex flex-wrap gap-2">
              {item.sizes.map(size => (
                <li key={size}>
                  <Badge variant="outline" className="px-3 py-1.5 text-sm">
                    {size}
                  </Badge>
                </li>
              ))}
            </ul>
          ) : (
            <p className="border border-dashed p-4 text-sm text-muted-foreground">
              Размеры пока не заданы.
            </p>
          )}
        </section>
      </div>
      <section className="min-w-0 border bg-card" aria-labelledby="ppe-stock-heading">
        <div className="space-y-2 p-5">
          <h2 id="ppe-stock-heading" className="text-lg font-semibold">
            Сводка наличия по складам
          </h2>
          <p className="text-sm text-muted-foreground">
            Справочная информация из демо-данных склада на{' '}
            {new Intl.DateTimeFormat('ru-RU', { timeZone: 'UTC' }).format(
              new Date(`${asOf}T00:00:00Z`),
            )}
            . Остатки управляются в разделе «Склад».
          </p>
        </div>
        {stock.length ? (
          <>
            <Table className="text-sm [&_td]:px-5 [&_td]:py-3 [&_th]:px-5">
              <TableHeader className="border-t bg-muted/50">
                <TableRow>
                  <TableHead>Склад</TableHead>
                  <TableHead className="text-right">Доступно</TableHead>
                  <TableHead>Ед. измерения</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {stock.map(row => (
                  <TableRow key={row.warehouseId}>
                    <TableCell className="whitespace-normal">{row.warehouse}</TableCell>
                    <TableCell className="text-right tabular-nums">{row.available}</TableCell>
                    <TableCell>{row.unit}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <p className="border-t px-5 py-3 text-sm font-medium">
              Всего доступно: {stock.reduce((total, row) => total + row.available, 0)} ·{' '}
              {stock[0]?.unit}
            </p>
          </>
        ) : (
          <p className="border-t p-5 text-sm text-muted-foreground">
            Сведения о наличии пока не поступили. Это не означает, что остаток равен нулю.
          </p>
        )}
      </section>
    </>
  )
}
