import { Button } from '@Forma/ui/components/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@Forma/ui/components/dropdown-menu'
import { IconBell } from '@tabler/icons-react'

const notifications = [
  {
    title: 'Рабочее пространство готово',
    description: 'Рабочее пространство вашей команды успешно настроено.',
    time: '5 мин. назад',
    unread: true,
  },
  {
    title: 'Новый сотрудник',
    description: 'Алекс Морган присоединился к команде разработки.',
    time: '1 ч. назад',
    unread: true,
  },
  {
    title: 'Еженедельный отчёт доступен',
    description: 'Отчёт об активности рабочего пространства готов к просмотру.',
    time: 'Вчера',
    unread: false,
  },
]

export default function NotificationMenu() {
  const unreadCount = notifications.filter(notification => notification.unread).length

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button variant="ghost" size="icon-lg" aria-label="Открыть уведомления">
            <IconBell />
          </Button>
        }
      />

      <DropdownMenuContent align="end" className="w-80 max-w-[calc(100vw-2rem)] p-0">
        <div className="flex items-center justify-between px-4 py-3">
          <h2 className="font-semibold text-sm">Уведомления</h2>
          <span className="text-xs text-muted-foreground">Непрочитанных: {unreadCount}</span>
        </div>

        <div>
          {notifications.map(notification => (
            <div
              key={notification.title}
              className="group flex cursor-pointer gap-3 border-t border-border px-4 py-3 transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              <span
                aria-hidden="true"
                className={`mt-1.5 size-2 shrink-0 rounded-full transition-colors ${
                  notification.unread
                    ? 'bg-primary group-hover:bg-accent-foreground'
                    : 'bg-transparent'
                }`}
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-3">
                  <p className="font-medium text-sm">{notification.title}</p>
                  <span className="shrink-0 text-[11px] text-muted-foreground">
                    {notification.time}
                  </span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">{notification.description}</p>
              </div>
            </div>
          ))}
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
