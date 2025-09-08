import Fuse from 'fuse.js';
import { BlogPost } from '@/lib/types/content';
import { ContentManager } from './content-manager';
import { MarkdownParser } from './markdown-parser';

export interface SearchOptions {
  threshold?: number;
  includeScore?: boolean;
  includeMatches?: boolean;
  keys?: Array<{ name: string; weight: number }>;
  filters?: {
    category?: string;
    tags?: string[];
    author?: string;
    featured?: boolean;
    published?: boolean;
    dateRange?: {
      start?: string;
      end?: string;
    };
  };
  pagination?: {
    page: number;
    limit: number;
  };
}

export interface SearchResult {
  posts: Array<{
    item: BlogPost;
    score?: number;
    matches?: any[];
  }>;
  total: number;
}

export interface SearchSuggestion {
  text: string;
  type: 'title' | 'category' | 'tag' | 'author';
  count?: number;
}

export interface SuggestionOptions {
  limit?: number;
  types?: Array<'title' | 'category' | 'tag' | 'author'>;
}

export class SearchService {
  private contentManager: ContentManager;
  private markdownParser: MarkdownParser;
  private searchIndex: Fuse<BlogPost> | null = null;
  private lastIndexUpdate: number = 0;
  private readonly INDEX_CACHE_DURATION = 5 * 60 * 1000; // 5分钟缓存

  constructor() {
    this.contentManager = new ContentManager();
    this.markdownParser = new MarkdownParser();
  }

  // 搜索文章
  async searchPosts(query: string, options: SearchOptions = {}): Promise<SearchResult> {
    const {
      threshold = 0.3,
      includeScore = true,
      includeMatches = true,
      keys = [
        { name: 'title', weight: 0.4 },
        { name: 'excerpt', weight: 0.3 },
        { name: 'searchableContent', weight: 0.2 },
        { name: 'tags', weight: 0.1 },
      ],
      filters,
      pagination = { page: 1, limit: 10 },
    } = options;

    try {
      // 确保搜索索引是最新的
      await this.ensureSearchIndex();

      if (!this.searchIndex) {
        return { posts: [], total: 0 };
      }

      // 执行搜索
      const fuseOptions = {
        threshold,
        includeScore,
        includeMatches,
        keys: keys.map(k => ({ name: k.name, weight: k.weight })),
      };

      this.searchIndex.setCollection(await this.getSearchableData(filters));
      const searchResults = this.searchIndex.search(query);

      // 应用分页
      const { page, limit } = pagination;
      const startIndex = (page - 1) * limit;
      const endIndex = startIndex + limit;
      const paginatedResults = searchResults.slice(startIndex, endIndex);

      return {
        posts: paginatedResults,
        total: searchResults.length,
      };
    } catch (error) {
      console.error('搜索失败:', error);
      return { posts: [], total: 0 };
    }
  }

  // 获取搜索建议
  async getSuggestions(query: string, options: SuggestionOptions = {}): Promise<SearchSuggestion[]> {
    const { limit = 5, types = ['title', 'category', 'tag', 'author'] } = options;
    const suggestions: SearchSuggestion[] = [];

    try {
      // 获取所有文章数据
      const posts = await this.contentManager.getBlogPosts({ limit: 1000, published: true });
      const allPosts = posts.posts;

      // 标题建议
      if (types.includes('title')) {
        const titleSuggestions = allPosts
          .filter(post => post.title.toLowerCase().includes(query.toLowerCase()))
          .slice(0, limit)
          .map(post => ({
            text: post.title,
            type: 'title' as const,
          }));
        suggestions.push(...titleSuggestions);
      }

      // 分类建议
      if (types.includes('category')) {
        const categories = await this.contentManager.getCategories();
        const categorySuggestions = categories
          .filter(cat => cat.name.toLowerCase().includes(query.toLowerCase()))
          .slice(0, limit)
          .map(cat => ({
            text: cat.name,
            type: 'category' as const,
            count: cat.count,
          }));
        suggestions.push(...categorySuggestions);
      }

      // 标签建议
      if (types.includes('tag')) {
        const tags = await this.contentManager.getTags();
        const tagSuggestions = tags
          .filter(tag => tag.name.toLowerCase().includes(query.toLowerCase()))
          .slice(0, limit)
          .map(tag => ({
            text: tag.name,
            type: 'tag' as const,
            count: tag.count,
          }));
        suggestions.push(...tagSuggestions);
      }

      // 作者建议
      if (types.includes('author')) {
        const authors = [...new Set(allPosts.map(post => post.author))]
          .filter(author => author.toLowerCase().includes(query.toLowerCase()))
          .slice(0, limit)
          .map(author => {
            const count = allPosts.filter(post => post.author === author).length;
            return {
              text: author,
              type: 'author' as const,
              count,
            };
          });
        suggestions.push(...authors);
      }

      // 按相关性和计数排序
      return suggestions
        .sort((a, b) => {
          // 首先按类型优先级排序
          const typeOrder = { title: 0, category: 1, tag: 2, author: 3 };
          const typeDiff = typeOrder[a.type] - typeOrder[b.type];
          if (typeDiff !== 0) return typeDiff;

          // 然后按计数排序
          return (b.count || 0) - (a.count || 0);
        })
        .slice(0, limit);
    } catch (error) {
      console.error('获取搜索建议失败:', error);
      return [];
    }
  }

  // 高级搜索
  async advancedSearch(params: {
    query?: string;
    category?: string;
    tags?: string[];
    author?: string;
    dateRange?: { start?: string; end?: string };
    sortBy?: 'relevance' | 'date' | 'title';
    sortOrder?: 'asc' | 'desc';
    page?: number;
    limit?: number;
  }): Promise<SearchResult> {
    const {
      query,
      category,
      tags,
      author,
      dateRange,
      sortBy = 'relevance',
      sortOrder = 'desc',
      page = 1,
      limit = 10,
    } = params;

    try {
      if (query && query.trim()) {
        // 如果有搜索关键词，使用全文搜索
        return await this.searchPosts(query, {
          filters: { category, tags, author, dateRange, published: true },
          pagination: { page, limit },
        });
      } else {
        // 如果没有搜索关键词，使用筛选
        const posts = await this.contentManager.getBlogPosts({
          category,
          tags,
          author,
          dateRange,
          published: true,
          sortBy: sortBy === 'relevance' ? 'createdAt' : sortBy === 'date' ? 'createdAt' : 'title',
          sortOrder,
          page,
          limit,
        });

        return {
          posts: posts.posts.map(post => ({ item: post, score: 0 })),
          total: posts.total,
        };
      }
    } catch (error) {
      console.error('高级搜索失败:', error);
      return { posts: [], total: 0 };
    }
  }

  // 获取热门搜索词
  async getPopularSearchTerms(limit: number = 10): Promise<string[]> {
    // 这里可以实现基于搜索日志的热门搜索词
    // 目前返回基于内容的热门词汇
    try {
      const posts = await this.contentManager.getBlogPosts({ limit: 1000, published: true });
      const allContent = posts.posts
        .map(post => `${post.title} ${post.excerpt} ${post.tags.join(' ')}`)
        .join(' ');

      // 简单的词频统计
      const words = allContent
        .toLowerCase()
        .replace(/[^a-z0-9\u4e00-\u9fff\s]/g, ' ')
        .split(/\s+/)
        .filter(word => word.length > 2); // 过滤短词

      const wordCount: Record<string, number> = {};
      words.forEach(word => {
        wordCount[word] = (wordCount[word] || 0) + 1;
      });

      return Object.entries(wordCount)
        .sort(([, a], [, b]) => b - a)
        .slice(0, limit)
        .map(([word]) => word);
    } catch (error) {
      console.error('获取热门搜索词失败:', error);
      return [];
    }
  }

  // 确保搜索索引是最新的
  private async ensureSearchIndex(): Promise<void> {
    const now = Date.now();
    if (!this.searchIndex || now - this.lastIndexUpdate > this.INDEX_CACHE_DURATION) {
      await this.rebuildSearchIndex();
    }
  }

  // 重建搜索索引
  private async rebuildSearchIndex(): Promise<void> {
    try {
      const posts = await this.contentManager.getBlogPosts({ limit: 1000, published: true });
      const searchableData = await this.prepareSearchableData(posts.posts);

      this.searchIndex = new Fuse(searchableData, {
        threshold: 0.3,
        includeScore: true,
        includeMatches: true,
        keys: [
          { name: 'title', weight: 0.4 },
          { name: 'excerpt', weight: 0.3 },
          { name: 'searchableContent', weight: 0.2 },
          { name: 'tags', weight: 0.1 },
        ],
      });

      this.lastIndexUpdate = Date.now();
    } catch (error) {
      console.error('重建搜索索引失败:', error);
    }
  }

  // 准备可搜索的数据
  private async prepareSearchableData(posts: BlogPost[]): Promise<BlogPost[]> {
    return posts.map(post => ({
      ...post,
      searchableContent: this.markdownParser.extractPlainText(post.rawContent || ''),
    }));
  }

  // 获取可搜索的数据（应用筛选条件）
  private async getSearchableData(filters?: SearchOptions['filters']): Promise<BlogPost[]> {
    const posts = await this.contentManager.getBlogPosts({
      limit: 1000,
      category: filters?.category,
      tags: filters?.tags,
      author: filters?.author,
      featured: filters?.featured,
      published: filters?.published !== false,
      dateRange: filters?.dateRange,
    });

    return this.prepareSearchableData(posts.posts);
  }

  // 清除搜索索引缓存
  clearCache(): void {
    this.searchIndex = null;
    this.lastIndexUpdate = 0;
  }
}