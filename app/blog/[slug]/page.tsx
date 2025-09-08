import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'
import { BlogPost } from '@/components/blog/BlogPost'
// 移除直接的文件系统依赖，改为使用API调用
import { SEOUtils } from '@/lib/utils/seo'
import { ArticleStructuredData, BreadcrumbStructuredData } from '@/components/seo/StructuredData'

interface BlogPostPageProps {
  params: {
    slug: string
  }
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  try {
    // 通过API获取文章数据
    const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/blog/${params.slug}`, {
      cache: 'no-store'
    });
    
    if (!response.ok) {
      return {
        title: '文章未找到 - JDC Roadmap',
        description: '抱歉，您访问的文章不存在。',
      };
    }
    
    const data = await response.json();
    const post = data.post;
    
    if (!post) {
      return {
        title: '文章未找到 - JDC Roadmap',
        description: '抱歉，您访问的文章不存在。',
      };
    }

    return SEOUtils.generateBlogPostMetadata(post);
  } catch (error) {
    console.error('Error generating metadata:', error);
    return {
      title: '文章未找到 - JDC Roadmap',
      description: '抱歉，您访问的文章不存在。',
    };
  }
}

export async function generateStaticParams() {
  try {
    // 通过API获取所有文章
    const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/blog`, {
      cache: 'no-store'
    });
    
    if (!response.ok) {
      return [];
    }
    
    const data = await response.json();
    const posts = data.posts || [];
    
    return posts.map((post: any) => ({
      slug: post.slug,
    }));
  } catch (error) {
    console.error('Error generating static params:', error);
    return [];
  }
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  try {
    // 通过API获取文章数据
    const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/blog/${params.slug}`, {
      cache: 'no-store'
    });
    
    if (!response.ok) {
      notFound();
    }
    
    const data = await response.json();
    const { post, relatedPosts } = data;
    
    if (!post) {
      notFound();
    }

    // 获取相关文章
    const relatedPostsResult = { posts: relatedPosts || [] };

    // 解析Markdown内容
    const htmlContent = post.htmlContent || post.content;
    const tableOfContents = post.tableOfContents || [];

  // 面包屑导航数据
  const breadcrumbItems = [
    { name: '首页', url: '/' },
    { name: '博客', url: '/blog' },
    { name: post.category, url: `/blog/category/${post.category.toLowerCase()}` },
    { name: post.title, url: `/blog/${post.slug}` }
  ]

  return (
    <div className="min-h-screen bg-black">
      <ArticleStructuredData post={post} />
      <BreadcrumbStructuredData items={breadcrumbItems} />
      {/* Hero Section */}
      <section className="bg-gray-900 border-b border-gray-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {/* Breadcrumb */}
          <nav className="flex items-center space-x-2 text-sm text-gray-400 mb-8">
            <a href="/" className="hover:text-white">首页</a>
            <span>/</span>
            <a href="/blog" className="hover:text-white">博客</a>
            <span>/</span>
            {post.category && (
              <>
                <a href={`/blog/category/${post.category}`} className="hover:text-white">
                  {post.category}
                </a>
                <span>/</span>
              </>
            )}
            <span className="text-white">{post.title}</span>
          </nav>

          {/* Article Header */}
          <header className="text-center">
            {post.featured && (
              <div className="mb-4">
                <span className="bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-sm font-medium">
                  精选文章
                </span>
              </div>
            )}
            
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              {post.title}
            </h1>
            
            {post.excerpt && (
              <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
                {post.excerpt}
              </p>
            )}

            {/* Article Meta */}
            <div className="flex flex-wrap items-center justify-center gap-6 text-gray-400">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                  {post.author.charAt(0)}
                </div>
                <span>{post.author}</span>
              </div>
              
              <div className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span>{new Date(post.publishedAt).toLocaleDateString('zh-CN')}</span>
              </div>
              
              <div className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>{typeof post.readingTime === 'object' ? post.readingTime.text : `${post.readingTime}分钟阅读`}</span>
              </div>
              
              {post.views && (
                <div className="flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                  <span>{post.views} 次阅读</span>
                </div>
              )}
            </div>

            {/* Tags */}
            {post.tags && post.tags.length > 0 && (
              <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
                {post.tags.map((tag) => (
                  <a
                    key={tag}
                    href={`/blog/tag/${tag}`}
                    className="bg-gray-700 text-gray-200 px-3 py-1 rounded-full text-sm font-medium hover:bg-gray-600 transition-colors"
                  >
                    #{tag}
                  </a>
                ))}
              </div>
            )}
          </header>
        </div>
      </section>

      {/* Cover Image */}
      {post.coverImage && (
        <section className="py-8">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="aspect-video rounded-xl overflow-hidden shadow-lg">
              <img
                src={post.coverImage}
                alt={post.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>
      )}

      {/* Article Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Table of Contents */}
            {tableOfContents.length > 0 && (
              <aside className="lg:col-span-1">
                <div className="sticky top-8">
                  <div className="bg-gray-800 rounded-xl shadow-lg p-6">
                    <h3 className="text-lg font-bold text-white mb-4">
                      目录
                    </h3>
                    <nav className="space-y-2">
                      {tableOfContents.map((item, index) => (
                        <a
                          key={index}
                          href={`#${item.id}`}
                          className={`block text-sm hover:text-blue-600 transition-colors ${
                            item.level === 1 ? 'font-medium text-white' :
                            item.level === 2 ? 'pl-4 text-gray-300' :
                            'pl-8 text-gray-400'
                          }`}
                        >
                          {item.text}
                        </a>
                      ))}
                    </nav>
                  </div>
                </div>
              </aside>
            )}

            {/* Main Content */}
            <main className={tableOfContents.length > 0 ? 'lg:col-span-3' : 'lg:col-span-4'}>
              <Suspense fallback={<div className="bg-white rounded-xl shadow-lg p-8 animate-pulse"><div className="space-y-4">{Array.from({ length: 10 }).map((_, i) => (<div key={i} className="h-4 bg-slate-200 rounded" />))}</div></div>}>
                <BlogPost
                  post={{
                    ...post,
                    content: htmlContent,
                  }}
                  relatedPosts={relatedPostsResult.posts}
                  showTableOfContents={false} // TOC is handled separately
                  showSocialShare={true}
                  showBackToTop={true}
                />
              </Suspense>
            </main>
          </div>
        </div>
      </section>

      {/* Related Posts */}
      {relatedPostsResult.posts.length > 0 && (
        <section className="py-16 bg-gray-900">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-white mb-8 text-center">
              相关文章
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedPostsResult.posts.map((relatedPost) => (
                <a
                  key={relatedPost.slug}
                  href={`/blog/${relatedPost.slug}`}
                  className="group bg-gray-800 rounded-xl p-6 hover:bg-gray-700 transition-colors"
                >
                  <h3 className="font-semibold text-white group-hover:text-blue-400 transition-colors mb-2">
                    {relatedPost.title}
                  </h3>
                  {relatedPost.excerpt && (
                    <p className="text-gray-300 text-sm mb-3">
                      {relatedPost.excerpt}
                    </p>
                  )}
                  <div className="flex items-center justify-between text-xs text-gray-400">
                    <span>{new Date(relatedPost.publishedAt).toLocaleDateString('zh-CN')}</span>
                    <span>{typeof relatedPost.readingTime === 'object' ? relatedPost.readingTime.text : `${relatedPost.readingTime}分钟`}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
  } catch (error) {
    console.error('Error loading blog post:', error);
    notFound();
  }
}