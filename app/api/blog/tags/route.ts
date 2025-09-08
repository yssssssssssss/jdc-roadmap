import { NextRequest, NextResponse } from 'next/server'
import { ContentManager } from '@/lib/services/content-manager'

const contentManager = new ContentManager()

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const includeCounts = searchParams.get('includeCounts') === 'true'
    const includeDescription = searchParams.get('includeDescription') !== 'false'
    const featured = searchParams.get('featured') === 'true' ? true : undefined
    const category = searchParams.get('category') || undefined
    const limit = searchParams.get('limit') ? parseInt(searchParams.get('limit')!) : undefined
    const search = searchParams.get('search') || undefined
    const sortBy = (searchParams.get('sortBy') as 'name' | 'popularity' | 'count') || 'popularity'
    
    // 获取标签列表
    const tags = await contentManager.getTags({
      includeCounts,
      includeDescription,
      featured,
      category,
      limit,
      search,
      sortBy,
    })
    
    // 获取标签统计信息
    const stats = {
      total: tags.length,
      featured: tags.filter(tag => tag.featured).length,
      withPosts: includeCounts ? tags.filter(tag => tag.postCount && tag.postCount > 0).length : undefined,
      byCategory: category ? undefined : await contentManager.getTagCountsByCategory(),
    }
    
    return NextResponse.json({
      tags,
      stats,
      meta: {
        includeCounts,
        includeDescription,
        featured,
        category,
        limit,
        search,
        sortBy,
      },
    })
  } catch (error) {
    console.error('API Error - Get Tags:', error)
    return NextResponse.json(
      { error: 'Failed to fetch tags' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { action, data } = body
    
    switch (action) {
      case 'get_tag_posts': {
        const { slug, page = 1, limit = 10, sort = 'newest' } = data
        if (!slug) {
          return NextResponse.json(
            { error: 'Tag slug is required' },
            { status: 400 }
          )
        }
        
        // 获取标签信息
        const tag = await contentManager.getTagBySlug(slug)
        if (!tag) {
          return NextResponse.json(
            { error: 'Tag not found' },
            { status: 404 }
          )
        }
        
        // 获取标签下的文章
        const posts = await contentManager.getPosts({
          tag: slug,
          page,
          limit,
          sort,
          published: true,
        })
        
        // 获取总数
        const total = await contentManager.getPostsCount({
          tag: slug,
          published: true,
        })
        
        return NextResponse.json({
          tag,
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
      
      case 'get_tag_stats': {
        const { slug } = data
        if (!slug) {
          return NextResponse.json(
            { error: 'Tag slug is required' },
            { status: 400 }
          )
        }
        
        const stats = await contentManager.getTagStats(slug)
        return NextResponse.json({ stats })
      }
      
      case 'get_related_tags': {
        const { slug, limit = 10 } = data
        if (!slug) {
          return NextResponse.json(
            { error: 'Tag slug is required' },
            { status: 400 }
          )
        }
        
        const relatedTags = await contentManager.getRelatedTags(slug, limit)
        return NextResponse.json({ relatedTags })
      }
      
      case 'search_tags': {
        const { query, limit = 10, category } = data
        if (!query) {
          return NextResponse.json(
            { error: 'Search query is required' },
            { status: 400 }
          )
        }
        
        const tags = await contentManager.searchTags(query, limit, category)
        return NextResponse.json({ tags })
      }
      
      case 'get_tag_cloud': {
        const { limit = 50, minCount = 1, category } = data
        const tagCloud = await contentManager.getTagCloud(limit, minCount, category)
        return NextResponse.json({ tagCloud })
      }
      
      case 'get_popular_tags': {
        const { limit = 20, timeRange = '30d', category } = data
        const popularTags = await contentManager.getPopularTags(limit, timeRange, category)
        return NextResponse.json({ popularTags })
      }
      
      case 'get_trending_tags': {
        const { limit = 10, timeRange = '7d' } = data
        const trendingTags = await contentManager.getTrendingTags(limit, timeRange)
        return NextResponse.json({ trendingTags })
      }
      
      case 'get_tag_suggestions': {
        const { query, limit = 5 } = data
        if (!query) {
          return NextResponse.json(
            { error: 'Query is required' },
            { status: 400 }
          )
        }
        
        const suggestions = await contentManager.getTagSuggestions(query, limit)
        return NextResponse.json({ suggestions })
      }
      
      case 'get_tags_by_category': {
        const { category, limit = 20 } = data
        if (!category) {
          return NextResponse.json(
            { error: 'Category is required' },
            { status: 400 }
          )
        }
        
        const tags = await contentManager.getTagsByCategory(category, limit)
        return NextResponse.json({ tags })
      }
      
      default:
        return NextResponse.json(
          { error: 'Invalid action' },
          { status: 400 }
        )
    }
  } catch (error) {
    console.error('API Error - Tag Action:', error)
    return NextResponse.json(
      { error: 'Failed to process tag request' },
      { status: 500 }
    )
  }
}