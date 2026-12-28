export function formatDate(date: string, long = false) {
  return new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: long ? 'long' : 'short',
    ...(long ? { year: 'numeric' as const } : {}),
    timeZone: 'UTC',
  }).format(new Date(`${date}T00:00:00Z`))
}
