import { NextRequest, NextResponse } from 'next/server'
import { ContentManager } from '@/lib/services/content-manager'

const contentManager = new ContentManager()

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const includeCounts = searchParams.get('includeCounts') === 'true'
    const includeDescription = searchParams.get('includeDescription') !== 'false'
    const featured = searchParams.get('featured') === 'true' ? true : undefined
    const limit = searchParams.get('limit') ? parseInt(searchParams.get('limit')!) : undefined
    const search = searchParams.get('search') || undefined
    
    // 获取分类列表
    const categories = await contentManager.getCategories({
      includeCounts,
      includeDescription,
      featured,
      limit,
      search,
    })
    
    // 获取分类统计信息
    const stats = {
      total: categories.length,
      featured: categories.filter(cat => cat.featured).length,
      withPosts: includeCounts ? categories.filter(cat => cat.postCount && cat.postCount > 0).length : undefined,
    }
    
    return NextResponse.json({
      categories,
      stats,
      meta: {
        includeCounts,
        includeDescription,
        featured,
        limit,
        search,
      },
    })
  } catch (error) {
    console.error('API Error - Get Categories:', error)
    return NextResponse.json(
      { error: 'Failed to fetch categories' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { action, data } = body
    
    switch (action) {
      case 'get_category_posts': {
        const { slug, page = 1, limit = 10, sort = 'newest' } = data
        if (!slug) {
          return NextResponse.json(
            { error: 'Category slug is required' },
            { status: 400 }
          )
        }
        
        // 获取分类信息
        const category = await contentManager.getCategoryBySlug(slug)
        if (!category) {
          return NextResponse.json(
            { error: 'Category not found' },
            { status: 404 }
          )
        }
        
        // 获取分类下的文章
        const posts = await contentManager.getPosts({
          category: slug,
          page,
          limit,
          sort,
          published: true,
        })
        
        // 获取总数
        const total = await contentManager.getPostsCount({
          category: slug,
          published: true,
        })
        
        return NextResponse.json({
          category,
          posts,
          pagination: {
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit),
            hasNext: page < Math.ceil(total / limit),
            hasPrev: page > 1,
          },
        })
      }
      
      case 'get_category_stats': {
        const { slug } = data
        if (!slug) {
          return NextResponse.json(
            { error: 'Category slug is required' },
            { status: 400 }
          )
        }
        
        const stats = await contentManager.getCategoryStats(slug)
        return NextResponse.json({ stats })
      }
      
      case 'get_related_categories': {
        const { slug, limit = 5 } = data
        if (!slug) {
          return NextResponse.json(
            { error: 'Category slug is required' },
            { status: 400 }
          )
        }
        
        const relatedCategories = await contentManager.getRelatedCategories(slug, limit)
        return NextResponse.json({ relatedCategories })
      }
      
      case 'search_categories': {
        const { query, limit = 10 } = data
        if (!query) {
          return NextResponse.json(
            { error: 'Search query is required' },
            { status: 400 }
          )
        }
        
        const categories = await contentManager.searchCategories(query, limit)
        return NextResponse.json({ categories })
      }
      
      case 'get_category_hierarchy': {
        const hierarchy = await contentManager.getCategoryHierarchy()
        return NextResponse.json({ hierarchy })
      }
      
      case 'get_popular_categories': {
        const { limit = 10, timeRange = '30d' } = data
        const popularCategories = await contentManager.getPopularCategories(limit, timeRange)
        return NextResponse.json({ popularCategories })
      }
      
      default:
        return NextResponse.json(
          { error: 'Invalid action' },
          { status: 400 }
        )
    }
  } catch (error) {
    console.error('API Error - Category Action:', error)
    return NextResponse.json(
      { error: 'Failed to process category request' },
      { status: 500 }
    )
  }
}