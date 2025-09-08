import { Metadata } from 'next'
import ComponentDemo from '@/components/pages/ComponentDemo'
import { SEOUtils } from '@/lib/utils/seo'
import { WebsiteStructuredData } from '@/components/seo/StructuredData'

export const metadata: Metadata = SEOUtils.generateHomeMetadata()

export default function HomePage() {
  return (
    <>
      <WebsiteStructuredData />
      <ComponentDemo />
    </>
  )
}