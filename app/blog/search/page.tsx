import { Metadata } from 'next'
import { Suspense } from 'react'
import { BlogList } from '@/components/blog/BlogList'
import SearchBox from '@/components/blog/SearchBox'
import CategoryFilter from '@/components/blog/CategoryFilter'
import TagCloud from '@/components/blog/TagCloud'
import { ContentManager } from '@/lib/services/content-manager'
import { SearchService } from '@/lib/services/search-service'

interface SearchPageProps {
  searchParams: {
    q?: string
    page?: string
    category?: string
    tag?: string
    author?: string
    sort?: 'newest' | 'oldest' | 'popular' | 'title' | 'relevance'
    view?: 'grid' | 'list'
    featured?: 'true' | 'false'
    dateFrom?: string
    dateTo?: string
  }
}

export async function generateMetadata({ searchParams }: SearchPageProps): Promise<Metadata> {
  const query = searchParams.q || ''
  const title = query ? `搜索 "${query}" - JDC Roadmap` : '搜索 - JDC Roadmap'
  const description = query 
    ? `搜索关键词 "${query}" 的相关文章和内容`
    : '搜索技术文章、设计思考和产品洞察，找到你需要的内容'

  return {
    title,
    description,
    keywords: query ? [query, '搜索', '技术博客', '前端开发'] : ['搜索', '技术博客', '前端开发'],
    openGraph: {
      title,
      description,
      type: 'website',
    },
  }
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const contentManager = new ContentManager()
  const searchService = new SearchService()
  
  const query = searchParams.q || ''
  const hasQuery = query.trim().length > 0

  // 获取搜索结果
  let searchResults: any[] = []
  let totalResults = 0
  let searchSuggestions: string[] = []
  
  if (hasQuery) {
    try {
      const results = await searchService.searchPosts(query, {
        category: searchParams.category,
        author: searchParams.author,
        tags: searchParams.tag ? [searchParams.tag] : undefined,
        featured: searchParams.featured === 'true' ? true : undefined,
        dateFrom: searchParams.dateFrom,
        dateTo: searchParams.dateTo,
        limit: 50, // 获取更多结果用于分页
      })
      searchResults = results
      totalResults = results.length
    } catch (error) {
      console.error('Search error:', error)
    }

    // 获取搜索建议
    try {
      searchSuggestions = await searchService.getSuggestions(query, 5)
    } catch (error) {
      console.error('Search suggestions error:', error)
    }
  }

  // 获取热门搜索词
  const popularSearchTerms = await searchService.getPopularSearchTerms(10)

  // 获取最新文章（当没有搜索查询时显示）
  const recentPostsResult = !hasQuery ? await contentManager.getBlogPosts({
    limit: 9,
    published: true,
    sort: 'newest',
  }) : { posts: [], total: 0 }

  // 获取精选文章
  const featuredPostsResult = await contentManager.getBlogPosts({
    featured: true,
    limit: 3,
    published: true,
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Hero Section */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {/* Breadcrumb */}
          <nav className="flex items-center space-x-2 text-sm text-slate-500 mb-8">
            <a href="/" className="hover:text-slate-700">首页</a>
            <span>/</span>
            <a href="/blog" className="hover:text-slate-700">博客</a>
            <span>/</span>
            <span className="text-slate-900">搜索</span>
          </nav>

          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
              {hasQuery ? `搜索结果` : '搜索文章'}
            </h1>
            
            {hasQuery ? (
              <p className="text-xl text-slate-600 mb-8">
                关键词 <span className="font-semibold text-slate-900">"{query}"</span> 的搜索结果
                {totalResults > 0 && (
                  <span className="ml-2">({totalResults} 个结果)</span>
                )}
              </p>
            ) : (
              <p className="text-xl text-slate-600 mb-8 max-w-3xl mx-auto">
                搜索技术文章、设计思考和产品洞察，找到你需要的内容
              </p>
            )}
            
            {/* Search Box */}
            <div className="max-w-2xl mx-auto">
              <Suspense fallback={<div className="h-12 bg-slate-200 rounded-lg animate-pulse" />}>
                <SearchBox 
                  defaultQuery={query}
                  showAdvancedFilters={true}
                  autoFocus={!hasQuery}
                />
              </Suspense>
            </div>

            {/* Search Suggestions */}
            {searchSuggestions.length > 0 && (
              <div className="mt-6">
                <p className="text-sm text-slate-500 mb-3">您是否要找：</p>
                <div className="flex flex-wrap items-center justify-center gap-2">
                  {searchSuggestions.map((suggestion, index) => (
                    <a
                      key={index}
                      href={`/blog/search?q=${encodeURIComponent(suggestion)}`}
                      className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium hover:bg-blue-200 transition-colors"
                    >
                      {suggestion}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Search Results or No Query Content */}
      {hasQuery ? (
        /* Search Results */
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {totalResults > 0 ? (
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Sidebar */}
                <aside className="lg:col-span-1 space-y-8">
                  {/* Search Stats */}
                  <div className="bg-white rounded-xl shadow-lg p-6">
                    <h3 className="text-lg font-bold text-slate-900 mb-4">
                      搜索统计
                    </h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-600">搜索结果</span>
                        <span className="font-medium text-slate-900">{totalResults}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-600">搜索关键词</span>
                        <span className="font-medium text-slate-900">"{query}"</span>
                      </div>
                    </div>
                  </div>

                  {/* Filters */}
                  <div className="bg-white rounded-xl shadow-lg p-6">
                    <h3 className="text-lg font-bold text-slate-900 mb-4">
                      筛选条件
                    </h3>
                    <Suspense fallback={<div className="space-y-2">{Array.from({ length: 6 }).map((_, i) => (<div key={i} className="h-8 bg-slate-200 rounded animate-pulse" />))}</div>}>
                      <CategoryFilter variant="sidebar" showCounts={true} />
                    </Suspense>
                  </div>

                  {/* Popular Tags */}
                  <div className="bg-white rounded-xl shadow-lg p-6">
                    <h3 className="text-lg font-bold text-slate-900 mb-4">
                      热门标签
                    </h3>
                    <Suspense fallback={<div className="space-y-2">{Array.from({ length: 8 }).map((_, i) => (<div key={i} className="h-6 bg-slate-200 rounded animate-pulse" />))}</div>}>
                      <TagCloud variant="cloud" maxTags={15} />
                    </Suspense>
                  </div>
                </aside>

                {/* Search Results */}
                <main className="lg:col-span-3">
                  <div className="mb-6">
                    <h2 className="text-2xl font-bold text-slate-900">
                      搜索结果
                    </h2>
                    <p className="text-slate-600 mt-2">
                      找到 {totalResults} 个与 "{query}" 相关的结果
                    </p>
                  </div>
                  
                  <Suspense fallback={<div className="space-y-6">{Array.from({ length: 6 }).map((_, i) => (<div key={i} className="h-48 bg-white rounded-xl shadow-lg animate-pulse" />))}</div>}>
                    <BlogList
                      searchParams={{
                        ...searchParams,
                        sort: searchParams.sort || 'relevance', // 默认按相关性排序
                      }}
                      searchResults={searchResults}
                      showFilters={true}
                      showSorting={true}
                      showViewToggle={true}
                      itemsPerPage={9}
                      highlightQuery={query}
                    />
                  </Suspense>
                </main>
              </div>
            ) : (
              /* No Results */
              <div className="text-center py-16">
                <div className="w-24 h-24 mx-auto mb-6 bg-slate-100 rounded-full flex items-center justify-center">
                  <svg className="w-12 h-12 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">
                  未找到相关结果
                </h3>
                <p className="text-slate-600 mb-8 max-w-md mx-auto">
                  抱歉，没有找到与 "{query}" 相关的文章。请尝试其他关键词或浏览推荐内容。
                </p>
                
                {/* Suggestions */}
                <div className="space-y-4">
                  <p className="text-sm font-medium text-slate-700">建议：</p>
                  <ul className="text-sm text-slate-600 space-y-2">
                    <li>• 检查拼写是否正确</li>
                    <li>• 尝试使用更通用的关键词</li>
                    <li>• 使用同义词或相关词汇</li>
                    <li>• 减少搜索词的数量</li>
                  </ul>
                </div>

                {/* Popular Search Terms */}
                {popularSearchTerms.length > 0 && (
                  <div className="mt-8">
                    <p className="text-sm font-medium text-slate-700 mb-4">热门搜索：</p>
                    <div className="flex flex-wrap items-center justify-center gap-2">
                      {popularSearchTerms.map((term, index) => (
                        <a
                          key={index}
                          href={`/blog/search?q=${encodeURIComponent(term)}`}
                          className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-sm font-medium hover:bg-slate-200 transition-colors"
                        >
                          {term}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      ) : (
        /* No Query - Show Recent and Featured Posts */
        <>
          {/* Featured Posts */}
          {featuredPostsResult.posts.length > 0 && (
            <section className="py-16">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
                  精选文章
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {featuredPostsResult.posts.map((post) => (
                    <div key={post.slug} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                      {post.coverImage && (
                        <div className="aspect-video bg-gradient-to-r from-blue-500 to-purple-600 relative">
                          <img
                            src={post.coverImage}
                            alt={post.title}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute top-4 left-4">
                            <span className="bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-sm font-medium">
                              精选
                            </span>
                          </div>
                        </div>
                      )}
                      <div className="p-6">
                        <div className="flex items-center gap-2 mb-3">
                          {post.category && (
                            <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm font-medium">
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
                            className="text-blue-600 hover:text-blue-800 font-medium text-sm"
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

          {/* Popular Search Terms */}
          {popularSearchTerms.length > 0 && (
            <section className="py-16 bg-white">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="text-3xl font-bold text-slate-900 mb-8">
                  热门搜索
                </h2>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  {popularSearchTerms.map((term, index) => (
                    <a
                      key={index}
                      href={`/blog/search?q=${encodeURIComponent(term)}`}
                      className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-full font-medium hover:shadow-lg transition-all duration-300 hover:scale-105"
                    >
                      {term}
                    </a>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Recent Posts */}
          <section className="py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
                最新文章
              </h2>
              <Suspense fallback={<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">{Array.from({ length: 9 }).map((_, i) => (<div key={i} className="h-48 bg-white rounded-xl shadow-lg animate-pulse" />))}</div>}>
                <BlogList
                  searchParams={{ sort: 'newest' }}
                  showFilters={false}
                  showSorting={false}
                  showViewToggle={false}
                  itemsPerPage={9}
                  variant="grid"
                />
              </Suspense>
            </div>
          </section>
        </>
      )}
    </div>
  )
}