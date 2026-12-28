import { Badge } from '@Forma/ui/components/badge'
import { IconShieldOff } from '@tabler/icons-react'
import StatusBadge from '../../dashboard/components/ui/status-badge'
import { labels } from '../lib/constants'
import { coverage } from '../utils/coverage'
import type { Employee } from '../types'

export default function CoverageBadge({ employee }: { employee: Employee }) {
  const status = coverage(employee)
  if (status === 'missing')
    return (
      <Badge variant="secondary" className="h-auto gap-1.5 px-2 py-1 text-sm">
        <IconShieldOff />
        {labels.missing}
      </Badge>
    )
  return <StatusBadge status={status}>{labels[status]}</StatusBadge>
}
