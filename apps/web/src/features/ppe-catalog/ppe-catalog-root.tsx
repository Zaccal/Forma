'use client'

import { PpeCatalogContext, usePpeCatalogState } from './hooks/use-ppe-catalog'
import { PpeArchiveDialog } from './components/ppe-actions'
import PpeSheet from './components/ppe-sheet/ppe-sheet'
import type { CatalogData } from './types'

export default function PpeCatalogRoot({
  children,
  data,
}: {
  children: React.ReactNode
  data: CatalogData
}) {
  const state = usePpeCatalogState(data)
  const { action } = state

  return (
    <PpeCatalogContext.Provider value={state}>
      <div className="min-w-0 space-y-5 px-4 pt-3 pb-8 sm:space-y-6 sm:px-6 lg:px-8">
        {children}
        <p className="text-xs text-muted-foreground">
          Демо-режим: изменения сохраняются до перезагрузки страницы.
        </p>
      </div>
      {action &&
        (action.type === 'archive' || action.type === 'restore' ? (
          <PpeArchiveDialog action={action} />
        ) : (
          <PpeSheet action={action} />
        ))}
    </PpeCatalogContext.Provider>
  )
}
