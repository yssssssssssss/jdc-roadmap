import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import BlogLayout from '@/components/blog/BlogLayout'
import { ContentManager } from '@/lib/services/content-manager'
import { SEOUtils } from '@/lib/utils/seo'

interface TagPageProps {
  params: {
    tag: string
  }
  searchParams: {
    page?: string
    sort?: string
    search?: string
  }
}

export async function generateMetadata({ params }: TagPageProps): Promise<Metadata> {
  const resolvedParams = await params
  const tagName = decodeURIComponent(resolvedParams.tag)
  return SEOUtils.generateTagMetadata(tagName)
}

export async function generateStaticParams() {
  const contentManager = new ContentManager()
  const tags = await contentManager.getTags()
  
  return tags.map((tag) => ({
    tag: encodeURIComponent(tag.name),
  }))
}

export default async function TagPage({ params, searchParams }: TagPageProps) {
  const resolvedParams = await params
  const tagName = decodeURIComponent(resolvedParams.tag)
  const contentManager = new ContentManager()
  
  // 验证标签是否存在
  const tags = await contentManager.getTags()
  const tagExists = tags.some(tag => tag.name.toLowerCase() === tagName.toLowerCase())
  
  if (!tagExists) {
    notFound()
  }

  const categories = await contentManager.getCategories()
  const featuredPosts = await contentManager.getFeaturedBlogPosts(3)
  
  // 面包屑导航数据
  const breadcrumbItems = [
    { name: '首页', url: '/' },
    { name: '博客', url: '/blog' },
    { name: tagName, url: `/blog/tag/${resolvedParams.tag}` }
  ]

  return (
    <BlogLayout
      title={`#${tagName} 标签`}
      description={`浏览带有 ${tagName} 标签的所有文章`}
      breadcrumbItems={breadcrumbItems}
      initialFilters={{ tag: tagName }}
      featuredPosts={featuredPosts}
      searchParams={searchParams}
      categories={categories}
      tags={tags}
      showFeaturedSection={featuredPosts.length > 0}
      heroVariant="compact"
    />
  )
}