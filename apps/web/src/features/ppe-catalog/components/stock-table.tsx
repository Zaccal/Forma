import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@Forma/ui/components/table'
import { usePpeCatalog } from '../hooks/use-ppe-catalog'

export default function StockTable({ itemId }: { itemId: string }) {
  const { availability, asOf } = usePpeCatalog()
  const stock = availability.filter(row => row.itemId === itemId)

  return (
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
  )
}
