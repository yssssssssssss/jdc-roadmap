'use client'

import { BlogPost } from '@/lib/types/content'
import { SEOUtils } from '@/lib/utils/seo'

interface StructuredDataProps {
  type: 'article' | 'breadcrumb' | 'website'
  data?: BlogPost | Array<{ name: string; url: string }>
}

export default function StructuredData({ type, data }: StructuredDataProps) {
  let structuredData: object

  switch (type) {
    case 'article':
      if (!data || Array.isArray(data)) {
        return null
      }
      structuredData = SEOUtils.generateStructuredData(data as BlogPost)
      break
    
    case 'breadcrumb':
      if (!data || !Array.isArray(data)) {
        return null
      }
      structuredData = SEOUtils.generateBreadcrumbStructuredData(data as Array<{ name: string; url: string }>)
      break
    
    case 'website':
      structuredData = SEOUtils.generateWebsiteStructuredData()
      break
    
    default:
      return null
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData, null, 2)
      }}
    />
  )
}

// 便捷组件
export function ArticleStructuredData({ post }: { post: BlogPost }) {
  return <StructuredData type="article" data={post} />
}

export function BreadcrumbStructuredData({ items }: { items: Array<{ name: string; url: string }> }) {
  return <StructuredData type="breadcrumb" data={items} />
}

export function WebsiteStructuredData() {
  return <StructuredData type="website" />
}