import { NextRequest, NextResponse } from 'next/server'
import { ContentManager } from '@/lib/services/content-manager'
import { SearchService } from '@/lib/services/search-service'

const contentManager = new ContentManager()
const searchService = new SearchService()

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
    const sort = (searchParams.get('sort') as 'newest' | 'oldest' | 'popular' | 'title') || 'newest'
    const search = searchParams.get('search') || undefined
    const dateFrom = searchParams.get('dateFrom') || undefined
    const dateTo = searchParams.get('dateTo') || undefined
    
    // 如果有搜索查询，使用搜索服务
    if (search) {
      const searchResults = await searchService.searchPosts(search, {
        category,
        author,
        tags: tag ? [tag] : undefined,
        featured,
        dateFrom,
        dateTo,
        limit: limit * page, // 获取足够的结果用于分页
      })
      
      // 手动分页
      const startIndex = (page - 1) * limit
      const endIndex = startIndex + limit
      const paginatedResults = searchResults.slice(startIndex, endIndex)
      
      return NextResponse.json({
        posts: paginatedResults,
        pagination: {
          page,
          limit,
          total: searchResults.length,
          totalPages: Math.ceil(searchResults.length / limit),
          hasNext: endIndex < searchResults.length,
          hasPrev: page > 1,
        },
        meta: {
          searchQuery: search,
          searchResults: searchResults.length,
        },
      })
    }
    
    // 常规文章获取
    const posts = await contentManager.getPosts({
      page,
      limit,
      category,
      tag,
      author,
      featured,
      published,
      sort,
      dateFrom,
      dateTo,
    })
    
    // 获取总数用于分页
    const totalPosts = await contentManager.getPostsCount({
      category,
      tag,
      author,
      featured,
      published,
      dateFrom,
      dateTo,
    })
    
    const totalPages = Math.ceil(totalPosts / limit)
    
    return NextResponse.json({
      posts,
      pagination: {
        page,
        limit,
        total: totalPosts,
        totalPages,
        hasNext: page < totalPages,
        hasPrev: page > 1,
      },
      meta: {
        category,
        tag,
        author,
        featured,
        sort,
      },
    })
  } catch (error) {
    console.error('API Error - Get Posts:', error)
    return NextResponse.json(
      { error: 'Failed to fetch posts' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { action, data } = body
    
    switch (action) {
      case 'increment_views': {
        const { slug } = data
        if (!slug) {
          return NextResponse.json(
            { error: 'Post slug is required' },
            { status: 400 }
          )
        }
        
        // 增加文章浏览量
        await contentManager.incrementPostViews(slug)
        
        return NextResponse.json({ success: true })
      }
      
      case 'increment_likes': {
        const { slug } = data
        if (!slug) {
          return NextResponse.json(
            { error: 'Post slug is required' },
            { status: 400 }
          )
        }
        
        // 增加文章点赞数
        await contentManager.incrementPostLikes(slug)
        
        return NextResponse.json({ success: true })
      }
      
      case 'track_search': {
        const { query, results } = data
        if (!query) {
          return NextResponse.json(
            { error: 'Search query is required' },
            { status: 400 }
          )
        }
        
        // 记录搜索查询
        await searchService.trackSearch(query, results || 0)
        
        return NextResponse.json({ success: true })
      }
      
      default:
        return NextResponse.json(
          { error: 'Invalid action' },
          { status: 400 }
        )
    }
  } catch (error) {
    console.error('API Error - Post Action:', error)
    return NextResponse.json(
      { error: 'Failed to process request' },
      { status: 500 }
    )
  }
}