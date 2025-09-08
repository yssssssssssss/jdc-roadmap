import { NextRequest, NextResponse } from 'next/server'
import { SearchService } from '@/lib/services/search-service'
import { ContentManager } from '@/lib/services/content-manager'

const searchService = new SearchService()
const contentManager = new ContentManager()

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const query = searchParams.get('q') || ''
    const limit = parseInt(searchParams.get('limit') || '10')
    const category = searchParams.get('category') || undefined
    const tag = searchParams.get('tag') || undefined
    const author = searchParams.get('author') || undefined
    const featured = searchParams.get('featured') === 'true' ? true : undefined
    const dateFrom = searchParams.get('dateFrom') || undefined
    const dateTo = searchParams.get('dateTo') || undefined
    const includeContent = searchParams.get('includeContent') === 'true'
    
    if (!query.trim()) {
      return NextResponse.json(
        { error: 'Search query is required' },
        { status: 400 }
      )
    }
    
    // 执行搜索
    const results = await searchService.searchPosts(query, {
      category,
      author,
      tags: tag ? [tag] : undefined,
      featured,
      dateFrom,
      dateTo,
      limit,
      includeContent,
    })
    
    // 记录搜索查询
    await searchService.trackSearch(query, results.length)
    
    // 获取搜索建议
    const suggestions = await searchService.getSuggestions(query, 5)
    
    // 获取相关标签和分类
    const relatedTags = await searchService.getRelatedTags(query, 10)
    const relatedCategories = await searchService.getRelatedCategories(query, 5)
    
    return NextResponse.json({
      query,
      results,
      total: results.length,
      suggestions,
      related: {
        tags: relatedTags,
        categories: relatedCategories,
      },
      meta: {
        searchTime: Date.now(),
        filters: {
          category,
          tag,
          author,
          featured,
          dateFrom,
          dateTo,
        },
      },
    })
  } catch (error) {
    console.error('API Error - Search:', error)
    return NextResponse.json(
      { error: 'Search failed' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { action, data } = body
    
    switch (action) {
      case 'get_suggestions': {
        const { query, limit = 5 } = data
        if (!query) {
          return NextResponse.json(
            { error: 'Query is required' },
            { status: 400 }
          )
        }
        
        const suggestions = await searchService.getSuggestions(query, limit)
        return NextResponse.json({ suggestions })
      }
      
      case 'get_popular_terms': {
        const { limit = 10 } = data
        const popularTerms = await searchService.getPopularSearchTerms(limit)
        return NextResponse.json({ popularTerms })
      }
      
      case 'get_search_history': {
        const { limit = 20 } = data
        const searchHistory = await searchService.getSearchHistory(limit)
        return NextResponse.json({ searchHistory })
      }
      
      case 'clear_search_history': {
        await searchService.clearSearchHistory()
        return NextResponse.json({ success: true })
      }
      
      case 'autocomplete': {
        const { query, limit = 8 } = data
        if (!query) {
          return NextResponse.json(
            { error: 'Query is required' },
            { status: 400 }
          )
        }
        
        // 获取自动完成建议
        const [suggestions, tags, categories] = await Promise.all([
          searchService.getSuggestions(query, Math.floor(limit / 2)),
          contentManager.searchTags(query, Math.floor(limit / 4)),
          contentManager.searchCategories(query, Math.floor(limit / 4)),
        ])
        
        const autocomplete = [
          ...suggestions.map(term => ({ type: 'suggestion', value: term })),
          ...tags.map(tag => ({ type: 'tag', value: tag.name, slug: tag.slug })),
          ...categories.map(cat => ({ type: 'category', value: cat.name, slug: cat.slug })),
        ].slice(0, limit)
        
        return NextResponse.json({ autocomplete })
      }
      
      case 'advanced_search': {
        const {
          query,
          filters = {},
          sort = 'relevance',
          limit = 20,
        } = data
        
        if (!query) {
          return NextResponse.json(
            { error: 'Query is required' },
            { status: 400 }
          )
        }
        
        // 执行高级搜索
        const results = await searchService.advancedSearch(query, {
          ...filters,
          sort,
          limit,
        })
        
        // 获取搜索统计
        const stats = await searchService.getSearchStats(query, filters)
        
        return NextResponse.json({
          query,
          results,
          stats,
          total: results.length,
        })
      }
      
      default:
        return NextResponse.json(
          { error: 'Invalid action' },
          { status: 400 }
        )
    }
  } catch (error) {
    console.error('API Error - Search Action:', error)
    return NextResponse.json(
      { error: 'Failed to process search request' },
      { status: 500 }