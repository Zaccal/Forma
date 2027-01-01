import {
  columnFilteringFeature,
  columnVisibilityFeature,
  createFilteredRowModel,
  filterFn_equals,
  tableFeatures,
  type ReactTable,
} from '@tanstack/react-table'

export const features = tableFeatures({
  columnFilteringFeature,
  columnVisibilityFeature,
  filteredRowModel: createFilteredRowModel(),
  filterFns: { equals: filterFn_equals },
})

export type DataTableInstance<T extends object> = ReactTable<typeof features, T>
