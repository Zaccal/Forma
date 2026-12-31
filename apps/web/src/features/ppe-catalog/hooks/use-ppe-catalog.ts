import { createContext, useContext, useState } from 'react'
import { toast } from 'sonner'
import { defaultFilters } from '../lib/constants'
import type { CatalogAction, CatalogData, PpeItem } from '../types'

export function usePpeCatalogState(data: CatalogData) {
  const [items, setItems] = useState(data.items)
  const [filters, setFilters] = useState(defaultFilters)
  const [action, open] = useState<CatalogAction | null>(null)

  function save(item: PpeItem, message: string) {
    const adding = !items.some(row => row.id === item.id)
    setItems(current =>
      adding ? [item, ...current] : current.map(row => (row.id === item.id ? item : row)),
    )
    if (adding) setFilters(defaultFilters)
    open(null)
    toast.success(message)
  }

  return {
    items,
    filters,
    setFilters,
    action,
    open,
    save,
    availability: data.availability,
    asOf: data.asOf,
  }
}

export const PpeCatalogContext = createContext<ReturnType<typeof usePpeCatalogState> | null>(null)

export function usePpeCatalog() {
  const context = useContext(PpeCatalogContext)
  if (!context) throw new Error('PpeCatalogRoot is required')
  return context
}
