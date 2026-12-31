'use client'

import { Badge } from '@Forma/ui/components/badge'
import { Button } from '@Forma/ui/components/button'
import { IconPlus } from '@tabler/icons-react'
import Directory from './components/directory'
import { usePpeCatalog } from './hooks/use-ppe-catalog'

export default function PpeCatalog() {
  const { open } = usePpeCatalog()

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="uppercase tracking-wider">Обеспечение СИЗ</span>
            <Badge variant="outline">Демо</Badge>
          </div>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Каталог СИЗ</h1>
          <p className="max-w-2xl text-sm text-muted-foreground">
            Единый справочник спецодежды и средств индивидуальной защиты предприятия. Складские
            остатки в каталоге не учитываются.
          </p>
        </div>
        <Button className="w-full sm:w-auto" size="xl" onClick={() => open({ type: 'add' })}>
          <IconPlus aria-hidden />
          Добавить СИЗ
        </Button>
      </div>
      <Directory.Stats />
      <section className="min-w-0 border bg-card" aria-labelledby="catalog-heading">
        <h2 id="catalog-heading" className="px-4 pt-4 text-lg font-semibold">
          Позиции справочника
        </h2>
        <Directory.Filters />
        <Directory.List />
      </section>
    </>
  )
}
