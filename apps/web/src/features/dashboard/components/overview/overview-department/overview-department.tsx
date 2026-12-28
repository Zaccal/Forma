import { getIssuanceRows } from '../../../utils/get-issuance-rows'
import { useDashboard } from '../overview-context'
import { Badge } from '@Forma/ui/components/badge'
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from '@Forma/ui/components/card'
import { Button } from '@Forma/ui/components/button'
import { OverviewDepartmentList } from './overview-department-list'

export default function OverviewDepartment() {
  const { data, departmentId: selectedId, setDepartmentId: onSelect } = useDashboard()
  const { departments } = data

  const rows = getIssuanceRows(data)

  return (
    <>
      <Card
        className="min-w-0 gap-0 border py-0 ring-0"
        role="region"
        aria-labelledby="departments-title"
      >
        <CardHeader className="flex flex-wrap items-center justify-between gap-3 border-b p-4 sm:p-5">
          <div className="min-w-0">
            <CardTitle className="font-sans text-base font-semibold">
              <h2 id="departments-title">Участки и склады</h2>
            </CardTitle>
            <CardDescription className="mt-1 text-sm">
              Отдельный склад и ответственный на каждом участке
            </CardDescription>
          </div>
          <Badge variant="secondary" className="h-auto px-2.5 py-1 text-sm tabular-nums">
            {departments.length} из {departments.length}
          </Badge>
        </CardHeader>
        <CardContent className="px-0">
          <OverviewDepartmentList.Root
            onSelect={onSelect}
            rows={rows}
            selectedId={selectedId}
            departments={departments}
          >
            {({ department, selected, overdue, soon }) => (
              <OverviewDepartmentList.Items
                key={department.id}
                department={department}
                onSelect={onSelect}
                selected={selected}
                overdue={overdue}
                soon={soon}
              />
            )}
          </OverviewDepartmentList.Root>
        </CardContent>
        <CardFooter className="min-h-14 flex-wrap justify-between gap-3 px-4 py-3 sm:px-5">
          <span className="text-sm text-muted-foreground">
            Выберите участок для подробной сводки
          </span>
          {selectedId !== 'all' && (
            <Button variant="ghost" className="h-11 text-sm sm:h-8" onClick={() => onSelect('all')}>
              Сбросить
            </Button>
          )}
        </CardFooter>
      </Card>
    </>
  )
}
