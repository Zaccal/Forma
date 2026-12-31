import {
  IconArrowsExchange,
  IconBuildingWarehouse,
  IconChartBar,
  IconHeadset,
  IconHelmet,
  IconLayoutDashboard,
  IconSettings,
  IconSitemap,
  IconUsers,
} from '@tabler/icons-react'

export const navigationItems = [
  { title: 'Обзор', href: '/dashboard', icon: IconLayoutDashboard },
  { title: 'Сотрудники', href: '/employees', icon: IconUsers },
  { title: 'Каталог СИЗ', href: '/ppe-catalog', icon: IconHelmet },
  { title: 'Выдача и возврат', href: '/issuance', icon: IconArrowsExchange },
  { title: 'Склад', href: '/warehouse', icon: IconBuildingWarehouse },
  { title: 'Подразделение', href: '/departments', icon: IconSitemap },
  { title: 'Отчеты', href: '/reports', icon: IconChartBar },
]

export const navigationItemsFooter = [
  { title: 'Настройки', href: '/settings', icon: IconSettings },
  { title: 'Помощь & Поддержка', href: '/help-and-support', icon: IconHeadset },
]
