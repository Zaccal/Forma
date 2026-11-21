export function getInitials(username: string = 'User'): string {
  const words = username.trim().split(/\s+/).filter(Boolean)

  if (!words.length) return '??'

  return words.length > 1
    ? (words[0][0] + words[1][0]).toUpperCase()
    : words[0].slice(0, 2).toUpperCase()
}
