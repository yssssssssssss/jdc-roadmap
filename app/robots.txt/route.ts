import { NextResponse } from 'next/server'
import { SEOConfig } from '@/lib/utils/seo'

export async function GET() {
  const robotsTxt = `User-agent: *
Allow: /

# 禁止访问管理和API路径
Disallow: /api/
Disallow: /admin/
Disallow: /_next/
Disallow: /.*

# 站点地图
Sitemap: ${SEOConfig.siteUrl}/sitemap.xml

# 爬取延迟（可选）
Crawl-delay: 1
`

  return new NextResponse(robotsTxt, {
    headers: {
      'Content-Type': 'text/plain',
      'Cache-Control': 'public, max-age=86400', // 缓存24小时
    },
  })
}