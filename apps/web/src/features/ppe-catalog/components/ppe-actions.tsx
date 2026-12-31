import Link from 'next/link'
import { Button } from '@Forma/ui/components/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@Forma/ui/components/dropdown-menu'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@Forma/ui/components/alert-dialog'
import {
  IconArchive,
  IconDots,
  IconExternalLink,
  IconPencil,
  IconRestore,
  IconRuler,
} from '@tabler/icons-react'
import { usePpeCatalog } from '../hooks/use-ppe-catalog'
import type { ArchiveAction, PpeItem } from '../types'

export default function PpeActions({
  item,
  profile = false,
}: {
  item: PpeItem
  profile?: boolean
}) {
  const { open } = usePpeCatalog()
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant={profile ? 'outline' : 'ghost'}
            size="icon-lg"
            aria-label={`Действия · ${item.name}`}
          />
        }
      >
        <IconDots aria-hidden />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="w-60 [&_[role=menuitem]]:min-h-10 [&_[role=menuitem]]:text-sm"
      >
        {!profile && (
          <DropdownMenuItem render={<Link href={`/ppe-catalog/${item.id}`} />}>
            <IconExternalLink aria-hidden />
            Открыть карточку
          </DropdownMenuItem>
        )}
        {item.archived ? (
          <DropdownMenuItem onClick={() => open({ type: 'restore', item })}>
            <IconRestore aria-hidden />
            Восстановить
          </DropdownMenuItem>
        ) : (
          <>
            <DropdownMenuItem onClick={() => open({ type: 'edit', item })}>
              <IconPencil aria-hidden />
              Редактировать
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => open({ type: 'sizes', item })}>
              <IconRuler aria-hidden />
              Управлять размерами
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive" onClick={() => open({ type: 'archive', item })}>
              <IconArchive aria-hidden />
              Архивировать позицию
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export function PpeArchiveDialog({ action }: { action: ArchiveAction }) {
  const { open, save } = usePpeCatalog()
  const archiving = action.type === 'archive'
  return (
    <AlertDialog
      open
      onOpenChange={visible => {
        if (!visible) open(null)
      }}
    >
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            {archiving ? 'Архивировать позицию?' : 'Восстановить позицию?'}
          </AlertDialogTitle>
          <AlertDialogDescription>
            «{action.item.name}»{' '}
            {archiving
              ? 'исчезнет из списка активных позиций. Карточка и размеры сохранятся. Позицию можно восстановить через фильтр «В архиве».'
              : 'вернётся в список активных позиций каталога.'}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Отмена</AlertDialogCancel>
          <AlertDialogAction
            variant={archiving ? 'destructive' : 'default'}
            onClick={() =>
              save(
                { ...action.item, archived: archiving },
                archiving ? 'Позиция перемещена в архив' : 'Позиция восстановлена',
              )
            }
          >
            {archiving ? 'Архивировать' : 'Восстановить'}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
