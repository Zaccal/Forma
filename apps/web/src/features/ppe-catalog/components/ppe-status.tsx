import { Badge } from '@Forma/ui/components/badge'
import type { PpeItem } from '../types'

export default function PpeStatus({ item }: { item: PpeItem }) {
  return (
    <Badge variant={item.archived ? 'secondary' : 'outline'}>
      {item.archived ? 'В архиве' : 'Активна'}
    </Badge>
  )
}
