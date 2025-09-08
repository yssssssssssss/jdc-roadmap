import { NextResponse } from 'next/server'
import { ContentManager } from '@/lib/services/content-manager'
import { SEOConfig } from '@/lib/utils/seo'

export async function GET() {
  const contentManager = new ContentManager()
  
  try {
    // 获取所有博客文章
    const posts = await contentManager.getAllBlogPosts()
    
    // 获取所有分类
    const categories = await contentManager.getCategories()
    
    // 获取所有标签
    const tags = await contentManager.getTags()
    
    const baseUrl = SEOConfig.siteUrl
    const currentDate = new Date().toISOString()
    
    // 构建站点地图XML
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <!-- 主页 -->
  <url>
    <loc>${baseUrl}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  
  <!-- 博客首页 -->
  <url>
    <loc>${baseUrl}/blog</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>
  
  <!-- 博客文章 -->
${posts.map(post => `  <url>
    <loc>${baseUrl}/blog/${post.slug}</loc>
    <lastmod>${post.updatedAt || post.publishedAt}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`).join('\n')}
  
  <!-- 分类页面 -->
${categories.map(category => `  <url>
    <loc>${baseUrl}/blog/category/${encodeURIComponent(category.name)}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>`).join('\n')}
  
  <!-- 标签页面 -->
${tags.map(tag => `  <url>
    <loc>${baseUrl}/blog/tag/${encodeURIComponent(tag.name)}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.6</priority>
  </url>`).join('\n')}
</urlset>`

    return new NextResponse(sitemap, {
      headers: {
        'Content-Type': 'application/xml',
        'Cache-Control': 'public, max-age=3600, s-maxage=3600', // 缓存1小时
      },
    })
  } catch (error) {
    console.error('Error generating sitemap:', error)
    return new NextResponse('Error generating sitemap', { status: 500 })
  }
}