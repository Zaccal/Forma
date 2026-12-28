import { norms } from '../lib/constants'
import type { Coverage, Employee } from '../types'
import { issueDetails } from './issue-details'

export function coverage({ issues }: Employee): Coverage {
  if (Object.keys(norms).some(key => !issues.some(issue => issue.item === key))) return 'missing'
  const statuses = issues.map(issue => issueDetails(issue).status)
  return statuses.includes('overdue') ? 'overdue' : statuses.includes('soon') ? 'soon' : 'valid'
}
