import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@Forma/ui/components/sheet'
import { usePpeCatalog } from '../../hooks/use-ppe-catalog'
import type { SheetAction } from '../../types'
import PpeDetailsForm from './forms/ppe-details-form'
import PpeSizesForm from './forms/ppe-sizes-form'

const titles = {
  add: 'Добавить СИЗ',
  edit: 'Редактировать СИЗ',
  sizes: 'Управлять размерами',
} as const

export default function PpeSheet({ action }: { action: SheetAction }) {
  const { open } = usePpeCatalog()
  const item = action.type === 'add' ? undefined : action.item

  return (
    <Sheet
      open
      onOpenChange={visible => {
        if (!visible) open(null)
      }}
    >
      <SheetContent className="data-[side=right]:w-full data-[side=right]:sm:max-w-md">
        <SheetHeader className="pr-12">
          <SheetTitle>{titles[action.type]}</SheetTitle>
          <SheetDescription>
            {item?.name ?? 'Новая позиция справочника'} · Демо-данные до перезагрузки
          </SheetDescription>
        </SheetHeader>
        {action.type === 'sizes' ? (
          <PpeSizesForm key={action.item.id} item={action.item} />
        ) : (
          <PpeDetailsForm key={item?.id ?? 'new'} item={item} />
        )}
      </SheetContent>
    </Sheet>
  )
}
