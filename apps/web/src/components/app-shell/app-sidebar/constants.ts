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
  { title: 'Сотрудники', href: '/dashboard/employees', icon: IconUsers },
  { title: 'Каталог СИЗ', href: '/dashboard/ppe-catalog', icon: IconHelmet },
  { title: 'Выдача и возврат', href: '/dashboard/issuance', icon: IconArrowsExchange },
  { title: 'Склад', href: '/dashboard/warehouse', icon: IconBuildingWarehouse },
  { title: 'Подразделение', href: '/dashboard/departments', icon: IconSitemap },
  { title: 'Отчеты', href: '/dashboard/reports', icon: IconChartBar },
]

export const navigationItemsFooter = [
  { title: 'Настройки', href: '/dashboard/settings', icon: IconSettings },
  { title: 'Помощь & Поддержка', href: '/dashboard/help-and-support', icon: IconHeadset },
]
