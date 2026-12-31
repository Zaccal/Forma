import { PpeCatalogRoot } from '@/features/ppe-catalog'
import { demoCatalog } from '@/features/ppe-catalog/data/demo-data'

export default function PpeCatalogLayout({ children }: { children: React.ReactNode }) {
  return <PpeCatalogRoot data={demoCatalog}>{children}</PpeCatalogRoot>
}
