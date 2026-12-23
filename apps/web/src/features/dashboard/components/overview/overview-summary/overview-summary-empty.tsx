import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
} from '@Forma/ui/components/empty'
import { IconPackage } from '@tabler/icons-react'

export default function OverviewSummaryEmpty() {
  return (
    <>
      <Empty className="h-full min-h-36 p-0 md:p-0" role="status">
        <EmptyHeader>
          <EmptyMedia>
            <IconPackage aria-hidden="true" className="size-8 text-muted-foreground" />
          </EmptyMedia>
          <EmptyTitle className="font-sans">Замена пока не требуется</EmptyTitle>
          <EmptyDescription>В выбранном периоде нет истекающих сроков.</EmptyDescription>
        </EmptyHeader>
      </Empty>
    </>
  )
}
