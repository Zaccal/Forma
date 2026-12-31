import { PpeProfile } from '@/features/ppe-catalog'

export default async function PpePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  return <PpeProfile id={id} />
}
