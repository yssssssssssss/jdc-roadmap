import { Suspense } from 'react'
import { BlogList } from '@/components/blog/BlogList'
import SearchBox from '@/components/blog/SearchBox'
import CategoryFilter from '@/components/blog/CategoryFilter'
import TagCloud from '@/components/blog/TagCloud'
import { BreadcrumbStructuredData } from '@/components/seo/StructuredData'

interface BreadcrumbItem {
  name: string
  url: string
}

interface BlogLayoutProps {
  title: string
  description: string
  breadcrumbItems?: BreadcrumbItem[]
  initialFilters?: {
    category?: string
    tags?: string[]
    featured?: boolean
  }
  featuredPosts?: any[]
  searchParams?: {
    page?: string
    sort?: string
    search?: string
  }
  categories?: any[]
  tags?: any[]
  suggestions?: string[]
  showFeaturedSection?: boolean
  heroVariant?: 'default' | 'compact'
}

export default function BlogLayout({
  title,
  description,
  breadcrumbItems,
  initialFilters,
  featuredPosts = [],
  searchParams,
  categories = [],
  tags = [],
  suggestions = [],
  showFeaturedSection = true,
  heroVariant = 'default'
}: BlogLayoutProps) {
  const isMainPage = !breadcrumbItems
  const heroHeight = heroVariant === 'compact' ? 'py-12' : 'py-16'

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {breadcrumbItems && <BreadcrumbStructuredData items={breadcrumbItems} />}
      
      {/* Hero Section */}
      <section className="bg-white border-b border-slate-200">
        <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${heroHeight}`}>
          <div className="text-center">
            <h1 className={`${isMainPage ? 'text-4xl md:text-5xl' : 'text-4xl'} font-bold text-slate-900 mb-6`}>
              {title}
            </h1>
            <p className={`text-xl text-slate-600 ${isMainPage ? 'mb-8' : 'mb-4'} max-w-3xl mx-auto`}>
              {description}
            </p>
            
            {/* Search Box - Only show on main page */}
            {isMainPage && (
              <div className="max-w-2xl mx-auto">
                <Suspense fallback={<div className="h-12 bg-slate-200 rounded-lg animate-pulse" />}>
                  <SearchBox 
                    suggestions={suggestions}
                    categories={categories}
                    tags={tags}
                  />
                </Suspense>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      {showFeaturedSection && featuredPosts && featuredPosts.length > 0 && (
        <section className={isMainPage ? 'py-16' : 'py-12'}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className={`${isMainPage ? 'text-3xl' : 'text-2xl'} font-bold text-slate-900 mb-8 ${isMainPage ? 'text-center' : ''}`}>
              {isMainPage ? '精选文章' : '推荐文章'}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {featuredPosts.map((post) => (
                <div key={post.slug} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  {post.coverImage && (
                    <div className="aspect-video bg-gradient-to-r from-blue-600 to-indigo-600 relative">
                      <img
                        src={post.coverImage}
                        alt={post.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="bg-blue-600 text-white px-3 py-1 rounded-lg text-sm font-medium">
                          {isMainPage ? '精选' : '推荐'}
                        </span>
                      </div>
                    </div>
                  )}
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      {post.category && (
                        <span className="bg-blue-50 text-blue-600 px-2 py-1 rounded-lg text-sm font-medium">
                          {post.category}
                        </span>
                      )}
                      <span className="text-slate-500 text-sm">
                        {new Date(post.publishedAt).toLocaleDateString('zh-CN')}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3 line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-slate-600 mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-slate-500">
                          {post.author}
                        </span>
                        <span className="text-slate-300">•</span>
                        <span className="text-sm text-slate-500">
                          {typeof post.readingTime === 'object' ? post.readingTime.text : post.readingTime}
                        </span>
                      </div>
                      <a
                        href={`/blog/${post.slug}`}
                        className="text-blue-600 hover:text-blue-700 font-medium text-sm transition-colors duration-200"
                      >
                        阅读更多 →
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Main Content */}
      <section className={isMainPage ? 'py-8 lg:py-16' : 'py-12'}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={isMainPage ? 'flex flex-col lg:grid lg:grid-cols-4 gap-6 lg:gap-8' : 'grid grid-cols-1 lg:grid-cols-4 gap-8'}>
            {/* Mobile Categories & Tags - Only for main page */}
            {isMainPage && (
              <div className="lg:hidden">
                <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
                  <div className="bg-white rounded-lg shadow-lg p-4 min-w-[280px] flex-shrink-0">
                    <h3 className="text-base font-bold text-slate-900 mb-3">
                      文章分类
                    </h3>
                    <Suspense fallback={<div className="space-y-2">{Array.from({ length: 4 }).map((_, i) => (<div key={i} className="h-6 bg-slate-200 rounded animate-pulse" />))}</div>}>
                      <CategoryFilter 
                        variant="horizontal" 
                        showCounts={true}
                        categories={categories}
                      />
                    </Suspense>
                  </div>
                  <div className="bg-white rounded-lg shadow-lg p-4 min-w-[280px] flex-shrink-0">
                    <h3 className="text-base font-bold text-slate-900 mb-3">
                      热门标签
                    </h3>
                    <Suspense fallback={<div className="space-y-2">{Array.from({ length: 6 }).map((_, i) => (<div key={i} className="h-5 bg-slate-200 rounded animate-pulse" />))}</div>}>
                      <TagCloud 
                        variant="compact" 
                        maxTags={12}
                        tags={tags}
                      />
                    </Suspense>
                  </div>
                </div>
              </div>
            )}

            {/* Sidebar */}
            <aside className={`${isMainPage ? 'hidden lg:block lg:col-span-1' : 'lg:col-span-1'} space-y-6`}>
              {/* Search Box - For non-main pages */}
              {!isMainPage && (
                <div className="bg-white rounded-lg shadow-sm p-6">
                  <Suspense fallback={<div>Loading search...</div>}>
                    <SearchBox />
                  </Suspense>
                </div>
              )}
              
              {/* Categories */}
              <div className={`bg-white rounded-lg ${isMainPage ? 'shadow-lg' : 'shadow-sm'} p-6 ${isMainPage ? 'sticky top-6' : ''}`}>
                <h3 className={`${isMainPage ? 'text-lg' : 'text-base'} font-bold text-slate-900 mb-4`}>
                  文章分类
                </h3>
                <Suspense fallback={<div className="space-y-2">{Array.from({ length: 6 }).map((_, i) => (<div key={i} className="h-8 bg-slate-200 rounded animate-pulse" />))}</div>}>
                  <CategoryFilter 
                    variant="sidebar" 
                    showCounts={true}
                    categories={categories}
                  />
                </Suspense>
              </div>

              {/* Tags */}
              <div className={`bg-white rounded-lg ${isMainPage ? 'shadow-lg' : 'shadow-sm'} p-6 ${isMainPage ? 'sticky top-6' : ''}`}>
                <h3 className={`${isMainPage ? 'text-lg' : 'text-base'} font-bold text-slate-900 mb-4`}>
                  {isMainPage ? '热门标签' : '标签云'}
                </h3>
                <Suspense fallback={<div className="space-y-2">{Array.from({ length: 8 }).map((_, i) => (<div key={i} className="h-6 bg-slate-200 rounded animate-pulse" />))}</div>}>
                  <TagCloud 
                    variant={isMainPage ? 'default' : 'compact'}
                    maxTags={isMainPage ? 20 : 15}
                    tags={tags}
                  />
                </Suspense>
              </div>
            </aside>

            {/* Blog List */}
            <div className={isMainPage ? 'lg:col-span-3' : 'lg:col-span-3'}>
              <Suspense fallback={<div>Loading posts...</div>}>
                <BlogList 
                  initialFilters={initialFilters}
                  searchParams={searchParams}
                />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}