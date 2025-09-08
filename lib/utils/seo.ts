import { Metadata } from 'next'
import { BlogPost } from '@/lib/types/blog'
import { Category, Tag } from '@/lib/types/content'

interface SEOConfig {
  siteName: string
  siteUrl: string
  defaultTitle: string
  defaultDescription: string
  defaultKeywords: string[]
  twitterHandle?: string
  locale: string
}

const seoConfig: SEOConfig = {
  siteName: 'JDC Roadmap',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://jdc-roadmap.com',
  defaultTitle: 'JDC Roadmap - 前端开发技术分享平台',
  defaultDescription: '专注于前端开发技术分享、设计思考和产品洞察，与开发者一起探索技术的无限可能',
  defaultKeywords: ['前端开发', '技术博客', 'React', 'Next.js', 'TypeScript', '设计系统', 'UI/UX'],
  twitterHandle: '@jdc_roadmap',
  locale: 'zh_CN'
}

export class SEOUtils {
  /**
   * 生成主页元数据
   */
  static generateHomeMetadata(): Metadata {
    return {
      title: seoConfig.siteName,
      description: seoConfig.defaultDescription,
      keywords: seoConfig.defaultKeywords.join(', '),
      authors: [{ name: 'JDC Roadmap' }],
      openGraph: {
        title: seoConfig.siteName,
        description: seoConfig.defaultDescription,
        type: 'website',
        url: seoConfig.siteUrl,
        siteName: seoConfig.siteName,
        images: [{
          url: `${seoConfig.siteUrl}/images/og-home.jpg`,
          width: 1200,
          height: 630,
          alt: seoConfig.siteName,
        }],
      },
      twitter: {
        card: 'summary_large_image',
        site: seoConfig.twitterHandle,
        creator: seoConfig.twitterHandle,
        title: seoConfig.siteName,
        description: seoConfig.defaultDescription,
        images: [`${seoConfig.siteUrl}/images/og-home.jpg`],
      },
      robots: {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          'max-video-preview': -1,
          'max-image-preview': 'large',
          'max-snippet': -1,
        },
      },
    }
  }

  /**
   * 生成博客文章的元数据
   */
  static generateBlogPostMetadata(post: BlogPost): Metadata {
    const title = `${post.title} - ${seoConfig.siteName}`
    const description = post.excerpt || post.description || seoConfig.defaultDescription
    const keywords = [...(post.tags || []), ...seoConfig.defaultKeywords]
    const url = `${seoConfig.siteUrl}/blog/${post.slug}`
    const imageUrl = post.coverImage ? 
      (post.coverImage.startsWith('http') ? post.coverImage : `${seoConfig.siteUrl}${post.coverImage}`) 
      : `${seoConfig.siteUrl}/api/og?title=${encodeURIComponent(post.title)}`

    return {
      title,
      description,
      keywords: keywords.join(', '),
      authors: [{ name: post.author }],
      creator: post.author,
      publisher: seoConfig.siteName,
      robots: {
        index: post.published,
        follow: true,
        googleBot: {
          index: post.published,
          follow: true,
          'max-video-preview': -1,
          'max-image-preview': 'large',
          'max-snippet': -1,
        },
      },
      openGraph: {
        type: 'article',
        title: post.title,
        description,
        url,
        siteName: seoConfig.siteName,
        locale: seoConfig.locale,
        publishedTime: post.publishedAt,
        modifiedTime: post.updatedAt,
        authors: [post.author],
        tags: post.tags,
        images: [{
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: post.title,
        }],
      },
      twitter: {
        card: 'summary_large_image',
        site: seoConfig.twitterHandle,
        creator: seoConfig.twitterHandle,
        title: post.title,
        description,
        images: [imageUrl],
      },
      alternates: {
        canonical: url,
      },
    }
  }

  /**
   * 生成博客列表页面的元数据
   */
  static generateBlogListMetadata(params?: {
    category?: string
    tag?: string
    search?: string
    page?: number
  }): Metadata {
    let title = '技术博客'
    let description = seoConfig.defaultDescription
    let url = `${seoConfig.siteUrl}/blog`

    if (params?.category) {
      title = `${params.category} - 技术博客`
      description = `浏览 ${params.category} 分类下的所有技术文章`
      url += `/category/${params.category}`
    } else if (params?.tag) {
      title = `#${params.tag} - 技术博客`
      description = `浏览标签为 ${params.tag} 的所有技术文章`
      url += `/tag/${params.tag}`
    } else if (params?.search) {
      title = `搜索: ${params.search} - 技术博客`
      description = `搜索包含 "${params.search}" 的技术文章`
      url += `/search?q=${encodeURIComponent(params.search)}`
    }

    if (params?.page && params.page > 1) {
      title += ` - 第${params.page}页`
      url += `${url.includes('?') ? '&' : '?'}page=${params.page}`
    }

    title += ` - ${seoConfig.siteName}`

    return {
      title,
      description,
      keywords: seoConfig.defaultKeywords.join(', '),
      robots: {
        index: true,
        follow: true,
      },
      openGraph: {
        type: 'website',
        title,
        description,
        url,
        siteName: seoConfig.siteName,
        locale: seoConfig.locale,
        images: [{
          url: `${seoConfig.siteUrl}/api/og?title=${encodeURIComponent(title)}`,
          width: 1200,
          height: 630,
          alt: title,
        }],
      },
      twitter: {
        card: 'summary_large_image',
        site: seoConfig.twitterHandle,
        title,
        description,
      },
      alternates: {
        canonical: url,
      },
    }
  }

  /**
   * 生成分类页面的元数据
   */
  static generateCategoryMetadata(category: Category): Metadata {
    const title = `${category.name} - 技术博客 - ${seoConfig.siteName}`
    const description = category.description || `浏览 ${category.name} 分类下的所有技术文章`
    const url = `${seoConfig.siteUrl}/blog/category/${category.slug}`

    return {
      title,
      description,
      keywords: [category.name, ...seoConfig.defaultKeywords].join(', '),
      openGraph: {
        type: 'website',
        title: `${category.name} - 技术博客`,
        description,
        url,
        siteName: seoConfig.siteName,
        locale: seoConfig.locale,
      },
      twitter: {
        card: 'summary',
        site: seoConfig.twitterHandle,
        title: `${category.name} - 技术博客`,
        description,
      },
      alternates: {
        canonical: url,
      },
    }
  }

  /**
   * 生成标签页面的元数据
   */
  static generateTagMetadata(tag: Tag): Metadata {
    const title = `#${tag.name} - 技术博客 - ${seoConfig.siteName}`
    const description = tag.description || `浏览标签为 ${tag.name} 的所有技术文章`
    const url = `${seoConfig.siteUrl}/blog/tag/${tag.slug}`

    return {
      title,
      description,
      keywords: [tag.name, ...seoConfig.defaultKeywords].join(', '),
      openGraph: {
        type: 'website',
        title: `#${tag.name} - 技术博客`,
        description,
        url,
        siteName: seoConfig.siteName,
        locale: seoConfig.locale,
      },
      twitter: {
        card: 'summary',
        site: seoConfig.twitterHandle,
        title: `#${tag.name} - 技术博客`,
        description,
      },
      alternates: {
        canonical: url,
      },
    }
  }

  /**
   * 生成结构化数据 (JSON-LD)
   */
  static generateStructuredData(post: BlogPost): object {
    const baseUrl = seoConfig.siteUrl
    const articleUrl = `${baseUrl}/blog/${post.slug}`
    const imageUrl = post.coverImage ? 
      (post.coverImage.startsWith('http') ? post.coverImage : `${baseUrl}${post.coverImage}`) 
      : `${baseUrl}/api/og?title=${encodeURIComponent(post.title)}`

    return {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: post.title,
      description: post.excerpt || post.description,
      image: imageUrl,
      author: {
        '@type': 'Person',
        name: post.author,
        url: `${baseUrl}/author/${post.author.toLowerCase().replace(/\s+/g, '-')}`,
      },
      publisher: {
        '@type': 'Organization',
        name: seoConfig.siteName,
        url: baseUrl,
        logo: {
          '@type': 'ImageObject',
          url: `${baseUrl}/logo.png`,
        },
      },
      datePublished: post.publishedAt,
      dateModified: post.updatedAt || post.publishedAt,
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': articleUrl,
      },
      url: articleUrl,
      keywords: post.tags?.join(', '),
      articleSection: post.category,
      wordCount: post.wordCount,
      timeRequired: `PT${post.readingTime}M`,
      inLanguage: 'zh-CN',
    }
  }

  /**
   * 生成面包屑结构化数据
   */
  static generateBreadcrumbStructuredData(items: Array<{ name: string; url: string }>): object {
    return {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: items.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        item: item.url,
      })),
    }
  }

  /**
   * 生成网站结构化数据
   */
  static generateWebsiteStructuredData(): object {
    return {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: seoConfig.siteName,
      url: seoConfig.siteUrl,
      description: seoConfig.defaultDescription,
      potentialAction: {
        '@type': 'SearchAction',
        target: {
          '@type': 'EntryPoint',
          urlTemplate: `${seoConfig.siteUrl}/blog/search?q={search_term_string}`,
        },
        'query-input': 'required name=search_term_string',
      },
      inLanguage: 'zh-CN',
    }
  }
}

export { seoConfig }