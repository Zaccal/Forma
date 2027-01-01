import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@Forma/ui/components/table'
import type { DataTableInstance } from './features'

export default function Rows<T extends object>({
  table,
  children,
}: {
  table: DataTableInstance<T>
  children: (record: T) => React.ReactNode
}) {
  const { rows } = table.getRowModel()
  return (
    <>
      <Table
        className="text-sm [&_td]:px-4 [&_td]:py-3 [&_th]:px-4 [&_td:last-child]:text-right"
        containerProps={{ className: 'hidden lg:block' }}
      >
        <TableHeader className="border-t bg-muted/50 [&_th]:text-muted-foreground">
          {table.getHeaderGroups().map(group => (
            <TableRow key={group.id}>
              {group.headers.map(header => (
                <TableHead key={header.id} colSpan={header.colSpan}>
                  {!header.isPlaceholder && <table.FlexRender header={header} />}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {rows.map(row => (
            <TableRow key={row.id}>
              {row.getVisibleCells().map(cell => (
                <TableCell key={cell.id}>
                  <table.FlexRender cell={cell} />
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <ul className="lg:hidden">
        {rows.map(row => (
          <li key={row.id} className="flex justify-between gap-3 border-t p-4 text-sm">
            {children(row.original)}
          </li>
        ))}
      </ul>
    </>
  )
}
