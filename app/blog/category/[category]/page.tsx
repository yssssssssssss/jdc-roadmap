import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import BlogLayout from '@/components/blog/BlogLayout'
import { ContentManager } from '@/lib/services/content-manager'
import { SEOUtils } from '@/lib/utils/seo'

interface CategoryPageProps {
  params: {
    category: string
  }
  searchParams: {
    page?: string
    sort?: string
    search?: string
  }
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const resolvedParams = await params
  const categoryName = decodeURIComponent(resolvedParams.category)
  return SEOUtils.generateCategoryMetadata(categoryName)
}

export async function generateStaticParams() {
  const contentManager = new ContentManager()
  const categories = await contentManager.getCategories()
  
  return categories.map((category) => ({
    category: encodeURIComponent(category.name),
  }))
}

export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
  const resolvedParams = await params
  const categoryName = decodeURIComponent(resolvedParams.category)
  const contentManager = new ContentManager()
  
  // 验证分类是否存在
  const categories = await contentManager.getCategories()
  const categoryExists = categories.some(cat => cat.name.toLowerCase() === categoryName.toLowerCase())
  
  if (!categoryExists) {
    notFound()
  }

  const tags = await contentManager.getTags()
  const featuredPosts = await contentManager.getFeaturedBlogPosts(3)
  
  // 面包屑导航数据
  const breadcrumbItems = [
    { name: '首页', url: '/' },
    { name: '博客', url: '/blog' },
    { name: categoryName, url: `/blog/category/${resolvedParams.category}` }
  ]

  return (
    <BlogLayout
      title={`${categoryName} 分类`}
      description={`浏览 ${categoryName} 分类下的所有文章`}
      breadcrumbItems={breadcrumbItems}
      initialFilters={{ category: categoryName }}
      featuredPosts={featuredPosts}
      searchParams={searchParams}
      categories={categories}
      tags={tags}
      showFeaturedSection={featuredPosts.length > 0}
      heroVariant="compact"
    />
  )
}