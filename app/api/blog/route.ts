import { NextRequest, NextResponse } from 'next/server'
import { ContentManager } from '@/lib/services/content-manager'

const contentManager = new ContentManager()

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    
    // 解析查询参数
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const category = searchParams.get('category') || undefined
    const tag = searchParams.get('tag') || undefined
    const author = searchParams.get('author') || undefined
    const featured = searchParams.get('featured') === 'true' ? true : undefined
    const published = searchParams.get('published') !== 'false'
    const sortBy = (searchParams.get('sortBy') as 'createdAt' | 'updatedAt' | 'title' | 'views') || 'createdAt'
    const sortOrder = (searchParams.get('sortOrder') as 'asc' | 'desc') || 'desc'
    const search = searchParams.get('search') || undefined
    
    // 获取博客文章
    const result = await contentManager.getBlogPosts({
      page,
      limit,
      category,
      tags: tag ? [tag] : undefined,
      author,
      featured,
      published,
      sortBy,
      sortOrder,
      search,
    })
    
    return NextResponse.json({
      posts: result.posts || [],
      pagination: {
        page,
        limit,
        total: result.total || 0,
        totalPages: Math.ceil((result.total || 0) / limit),
        hasNext: page < Math.ceil((result.total || 0) / limit),
        hasPrev: page > 1,
      },
      meta: {
        category,
        tag,
        author,
        featured,
        sortBy,
        sortOrder,
        search,
      },
    })
  } catch (error) {
    console.error('API Error - Get Blog Posts:', error)
    return NextResponse.json(
      { error: 'Failed to fetch blog posts' },
      { status: 500 }
    )
  }
}