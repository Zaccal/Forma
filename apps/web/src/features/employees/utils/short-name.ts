export function shortName(name: string) {
  const [surname, ...rest] = name.split(' ')
  return [surname, ...rest.map(part => part[0] + '.')].join(' ')
}
