export function dateLabel(date: string) {
  return date.slice(2).split('-').reverse().join('.')
}
