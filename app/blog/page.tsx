import { Metadata } from 'next'
import BlogLayout from '@/components/blog/BlogLayout'
import { ContentManager } from '@/lib/services/content-manager'
import { SEOUtils } from '@/lib/utils/seo'
import { WebsiteStructuredData } from '@/components/seo/StructuredData'

export const metadata: Metadata = SEOUtils.generateBlogListMetadata()

interface BlogPageProps {
  searchParams: {
    page?: string
    category?: string
    tag?: string
    search?: string
    sort?: 'newest' | 'oldest' | 'popular' | 'title'
    view?: 'grid' | 'list'
    featured?: 'true' | 'false'
  }
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const contentManager = new ContentManager()
  const params = await searchParams
  
  const categories = await contentManager.getCategories()
  const tags = await contentManager.getTags()
  const featuredPosts = await contentManager.getBlogPosts({
    featured: true,
    published: true,
    limit: 3,
    sortBy: 'createdAt',
    sortOrder: 'desc',
  })
  
  // 获取搜索建议数据（暂时使用空数组）
  const suggestions: string[] = []

  return (
    <>
      <WebsiteStructuredData />
      <BlogLayout
        title="技术博客"
        description="分享前端开发经验、设计思考和产品洞察，与你一起探索技术的无限可能"
        featuredPosts={featuredPosts.posts}
        searchParams={params}
        categories={categories}
        tags={tags}
        suggestions={suggestions}
        showFeaturedSection={true}
        heroVariant="default"
      />
    </>
  )
}