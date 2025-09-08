'use client'

import Head from 'next/head'
import { BlogPost } from '@/lib/types/content'
import { SEOConfig } from '@/lib/utils/seo'

interface SEOHeadProps {
  title?: string
  description?: string
  keywords?: string[]
  image?: string
  url?: string
  type?: 'website' | 'article'
  article?: {
    publishedTime?: string
    modifiedTime?: string
    author?: string
    tags?: string[]
  }
}

export default function SEOHead({
  title,
  description,
  keywords = [],
  image,
  url,
  type = 'website',
  article
}: SEOHeadProps) {
  const seoTitle = title ? `${title} - ${SEOConfig.siteName}` : SEOConfig.siteName
  const seoDescription = description || SEOConfig.description
  const seoImage = image || `${SEOConfig.siteUrl}/images/og-default.jpg`
  const seoUrl = url || SEOConfig.siteUrl
  const seoKeywords = [...keywords, ...SEOConfig.keywords].join(', ')

  return (
    <Head>
      {/* 基础元标签 */}
      <title>{seoTitle}</title>
      <meta name="description" content={seoDescription} />
      <meta name="keywords" content={seoKeywords} />
      <meta name="author" content={SEOConfig.author} />
      <link rel="canonical" href={seoUrl} />
      
      {/* Open Graph */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={seoTitle} />
      <meta property="og:description" content={seoDescription} />
      <meta property="og:image" content={seoImage} />
      <meta property="og:url" content={seoUrl} />
      <meta property="og:site_name" content={SEOConfig.siteName} />
      
      {/* 文章特定的Open Graph标签 */}
      {type === 'article' && article && (
        <>
          {article.publishedTime && (
            <meta property="article:published_time" content={article.publishedTime} />
          )}
          {article.modifiedTime && (
            <meta property="article:modified_time" content={article.modifiedTime} />
          )}
          {article.author && (
            <meta property="article:author" content={article.author} />
          )}
          {article.tags && article.tags.map(tag => (
            <meta key={tag} property="article:tag" content={tag} />
          ))}
        </>
      )}
      
      {/* Twitter Cards */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content={SEOConfig.twitterHandle} />
      <meta name="twitter:creator" content={SEOConfig.twitterHandle} />
      <meta name="twitter:title" content={seoTitle} />
      <meta name="twitter:description" content={seoDescription} />
      <meta name="twitter:image" content={seoImage} />
      
      {/* 其他SEO标签 */}
      <meta name="robots" content="index, follow" />
      <meta name="googlebot" content="index, follow" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta httpEquiv="Content-Language" content="zh-CN" />
      
      {/* 网站图标 */}
      <link rel="icon" href="/favicon.ico" />
      <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      
      {/* RSS订阅 */}
      <link rel="alternate" type="application/rss+xml" title={`${SEOConfig.siteName} RSS Feed`} href="/rss.xml" />
    </Head>
  )
}

// 便捷组件
export function BlogPostSEOHead({ post }: { post: BlogPost }) {
  return (
    <SEOHead
      title={post.title}
      description={post.excerpt || post.description}
      keywords={post.tags}
      image={post.coverImage}
      url={`${SEOConfig.siteUrl}/blog/${post.slug}`}
      type="article"
      article={{
        publishedTime: post.publishedAt,
        modifiedTime: post.updatedAt,
        author: post.author,
        tags: post.tags
      }}
    />
  )
}

export function BlogListSEOHead({ category, tag, search }: { category?: string; tag?: string; search?: string }) {
  let title = '技术博客'
  let description = '探索前端开发、技术趋势和最佳实践。分享有价值的技术见解和开发经验。'
  
  if (category) {
    title = `${category} 分类`
    description = `浏览 ${category} 分类下的所有技术文章`
  } else if (tag) {
    title = `#${tag} 标签`
    description = `包含 ${tag} 标签的所有技术文章`
  } else if (search) {
    title = `搜索: ${search}`
    description = `搜索 "${search}" 的相关技术文章`
  }
  
  return (
    <SEOHead
      title={title}
      description={description}
      url={`${SEOConfig.siteUrl}/blog`}
    />
  )
}