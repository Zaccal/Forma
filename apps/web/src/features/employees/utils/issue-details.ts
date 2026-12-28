import { addDays } from '../../dashboard/utils/add-days'
import { addMonths } from '../../dashboard/utils/add-months'
import { norms, snapshot } from '../lib/constants'
import type { Issue } from '../types'

export function issueDetails(issue: Issue) {
  const norm = norms[issue.item]
  const deadline = addMonths(issue.issued, norm.months)
  const status =
    deadline <= snapshot ? 'overdue' : deadline <= addDays(snapshot, 30) ? 'soon' : 'valid'
  return { ...issue, name: norm.name, deadline, status } as const
}
