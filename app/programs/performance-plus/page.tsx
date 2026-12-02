import { pageMetadata } from '@/lib/seo'
import ProgramPageTemplate from '@/components/ProgramPageTemplate'
import { performancePlusConfig } from '@/lib/program-configs'

export const metadata = pageMetadata({
  path: '/programs/performance-plus',
  title: 'Training and Recovery',
  description: 'Doctor-led care for training and recovery. Comprehensive blood panel, AHPRA-registered doctors, treatment only where clinically suitable.',
})

export default function Page() {
  return <ProgramPageTemplate config={performancePlusConfig} />
}
