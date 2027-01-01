import type { PpeItem } from '../types'

export function isArticleTaken(items: PpeItem[], article: string, currentId?: string) {
  const normalized = article.toLocaleLowerCase('ru')
  return items.some(
    row => row.id !== currentId && row.article.trim().toLocaleLowerCase('ru') === normalized,
  )
}
