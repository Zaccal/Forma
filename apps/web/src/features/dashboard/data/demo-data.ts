import type { DashboardData, Department, PpeItem } from '../types'

// A fixed snapshot keeps the demo reproducible. Replace this data at the page boundary
// with an authorized, organization-scoped response when the warehouse API is available.
const departments: Department[] = [
  {
    id: 'site-1',
    name: 'Участок №1',
    warehouse: 'Механический цех',
    keeper: 'Елена Смирнова',
    employeeCount: 42,
  },
  {
    id: 'site-2',
    name: 'Участок №2',
    warehouse: 'Сборочный цех',
    keeper: 'Алексей Волков',
    employeeCount: 38,
  },
  {
    id: 'site-3',
    name: 'Участок №3',
    warehouse: 'Сварочный цех',
    keeper: 'Марина Ким',
    employeeCount: 35,
  },
  {
    id: 'site-4',
    name: 'Участок №4',
    warehouse: 'Ремонтный цех',
    keeper: 'Дмитрий Орлов',
    employeeCount: 31,
  },
  {
    id: 'site-5',
    name: 'Участок №5',
    warehouse: 'Транспортный участок',
    keeper: 'Анна Петрова',
    employeeCount: 40,
  },
  {
    id: 'site-6',
    name: 'Участок №6',
    warehouse: 'Энергоучасток',
    keeper: 'Сергей Белов',
    employeeCount: 34,
  },
  {
    id: 'site-7',
    name: 'Участок №7',
    warehouse: 'Складской комплекс',
    keeper: 'Ольга Соколова',
    employeeCount: 28,
  },
]

const items: PpeItem[] = [
  { id: 'suit-50', name: 'Костюм х/б', size: '50–52 / 170–176', unit: 'компл.' },
  { id: 'boots-42', name: 'Ботинки защитные', size: '42', unit: 'пар' },
  { id: 'gloves-l', name: 'Перчатки защитные', size: 'L', unit: 'пар' },
  { id: 'jacket-52', name: 'Куртка утеплённая', size: '52–54 / 182–188', unit: 'шт.' },
  { id: 'helmet', name: 'Каска защитная', size: 'Универсальный', unit: 'шт.' },
]

const employees = [
  ['Иванов Алексей', 'Петров Николай', 'Сидоров Андрей', 'Козлов Михаил', 'Новиков Павел'],
  ['Ахметов Руслан', 'Васильев Олег', 'Морозов Илья', 'Ковалёв Виктор', 'Смирнов Денис'],
  ['Ким Александр', 'Попов Сергей', 'Лебедев Антон', 'Соколов Игорь', 'Орлов Артём'],
  ['Белов Роман', 'Титов Максим', 'Фёдоров Иван', 'Зайцев Пётр', 'Егоров Юрий'],
  ['Волков Дмитрий', 'Павлов Вадим', 'Семёнов Борис', 'Громов Никита', 'Карпов Глеб'],
  ['Кузнецов Виталий', 'Савельев Матвей', 'Мельников Артур', 'Макаров Степан', 'Никитин Лев'],
  ['Алиев Тимур', 'Романов Вячеслав', 'Захаров Кирилл', 'Борисов Валерий', 'Андреев Вадим'],
]

const expiryDays = [
  ['2026-11-20', '2026-12-01', '2026-12-12'],
  ['2026-11-25', '2026-12-05', '2027-01-10'],
  ['2026-11-18', '2026-11-28', '2026-12-20'],
  ['2026-11-27', '2026-12-14', '2027-02-01'],
  ['2026-11-22', '2026-12-03', '2026-12-25'],
  ['2026-12-10', '2027-01-05', '2027-02-15'],
  ['2027-03-01', '2027-03-15', '2027-04-01'],
]

export const demoDashboardData: DashboardData = {
  asOf: '2026-11-28',
  departments,
  items,
  issuances: departments.flatMap((department, siteIndex) =>
    items.map((item, itemIndex) => ({
      id: `${department.id}-${item.id}`,
      departmentId: department.id,
      employee: employees[siteIndex]![itemIndex]!,
      employeeId: `Т-${String(siteIndex * 5 + itemIndex + 1).padStart(4, '0')}`,
      role: ['Слесарь', 'Монтажник', 'Оператор', 'Мастер', 'Кладовщик'][itemIndex]!,
      itemId: item.id,
      quantity: item.id === 'gloves-l' ? 2 : 1,
      issuedAt:
        itemIndex < 3
          ? expiryDays[siteIndex]![itemIndex]!.replace('2026', '2025').replace('2027', '2026')
          : `2026-11-${String(28 - siteIndex - (itemIndex - 3) * 3).padStart(2, '0')}`,
      wearMonths: itemIndex === 4 ? 24 : 12,
    })),
  ),
  stock: departments.flatMap((department, siteIndex) =>
    items.map((item, itemIndex) => ({
      departmentId: department.id,
      itemId: item.id,
      available: (siteIndex + itemIndex) % 3 === 0 ? 0 : ((siteIndex + itemIndex) % 4) + 1,
    })),
  ),
}
