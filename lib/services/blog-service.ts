import { BlogPost, BlogPostMeta, BlogConfig } from '@/lib/types/blog';
import { Category, Tag } from '@/lib/types/content';
import { contentManager } from './content-manager';
import { markdownParser } from './markdown-parser';
import { promises as fs } from 'fs';
import path from 'path';

export class BlogService {
  private static instance: BlogService;
  private blogPath: string;
  private config: BlogConfig | null = null;

  private constructor() {
    this.blogPath = path.join(process.cwd(), 'content', 'blog');
  }

  public static getInstance(): BlogService {
    if (!BlogService.instance) {
      BlogService.instance = new BlogService();
    }
    return BlogService.instance;
  }

  /**
   * 获取博客配置
   */
  async getConfig(): Promise<BlogConfig> {
    if (this.config) {
      return this.config;
    }

    try {
      const indexData = await contentManager.readJsonFile<any>('blog/index.json');
      this.config = indexData.config || {
        postsPerPage: 10,
        excerptLength: 160,
        enableComments: false,
        enableSearch: true,
        enableRSS: false,
        defaultAuthor: 'JDC Team',
        defaultCoverImage: '/images/blog-default.jpg'
      };
      return this.config;
    } catch (error) {
      // 返回默认配置
      this.config = {
        postsPerPage: 10,
        excerptLength: 160,
        enableComments: false,
        enableSearch: true,
        enableRSS: false,
        defaultAuthor: 'JDC Team',
        defaultCoverImage: '/images/blog-default.jpg'
      };
      return this.config;
    }
  }

  /**
   * 获取所有博客文章
   */
  async getAllPosts(options: {
    includeDrafts?: boolean;
    sortBy?: 'publishedAt' | 'updatedAt' | 'title';
    sortOrder?: 'asc' | 'desc';
  } = {}): Promise<BlogPost[]> {
    const {
      includeDrafts = false,
      sortBy = 'publishedAt',
      sortOrder = 'desc'
    } = options;

    let posts = await contentManager.getAllBlogPosts();

    // 过滤草稿
    if (!includeDrafts) {
      posts = posts.filter(post => !post.draft);
    }

    // 排序
    posts.sort((a, b) => {
      let aValue: any, bValue: any;
      
      switch (sortBy) {
        case 'publishedAt':
          aValue = new Date(a.publishedAt);
          bValue = new Date(b.publishedAt);
          break;
        case 'updatedAt':
          aValue = new Date(a.updatedAt);
          bValue = new Date(b.updatedAt);
          break;
        case 'title':
          aValue = a.title.toLowerCase();
          bValue = b.title.toLowerCase();
          break;
        default:
          return 0;
      }

      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    return posts;
  }

  /**
   * 分页获取博客文章
   */
  async getPostsPaginated(page: number = 1, limit?: number): Promise<{
    posts: BlogPost[];
    pagination: {
      currentPage: number;
      totalPages: number;
      totalPosts: number;
      hasNext: boolean;
      hasPrev: boolean;
    };
  }> {
    const config = await this.getConfig();
    const postsPerPage = limit || config.postsPerPage;
    
    const allPosts = await this.getAllPosts();
    const totalPosts = allPosts.length;
    const totalPages = Math.ceil(totalPosts / postsPerPage);
    const startIndex = (page - 1) * postsPerPage;
    const endIndex = startIndex + postsPerPage;
    
    const posts = allPosts.slice(startIndex, endIndex);

    return {
      posts,
      pagination: {
        currentPage: page,
        totalPages,
        totalPosts,
        hasNext: page < totalPages,
        hasPrev: page > 1
      }
    };
  }

  /**
   * 根据ID获取博客文章
   */
  async getPostById(id: string): Promise<BlogPost | null> {
    return contentManager.getBlogPostById(id);
  }

  /**
   * 根据slug获取博客文章
   */
  async getPostBySlug(slug: string): Promise<BlogPost | null> {
    return contentManager.getBlogPostBySlug(slug);
  }

  /**
   * 根据分类获取文章
   */
  async getPostsByCategory(categorySlug: string, limit?: number): Promise<BlogPost[]> {
    const allPosts = await this.getAllPosts();
    const filteredPosts = allPosts.filter(post => 
      post.categories.some(cat => 
        typeof cat === 'string' ? cat === categorySlug : cat.slug === categorySlug
      )
    );

    return limit ? filteredPosts.slice(0, limit) : filteredPosts;
  }

  /**
   * 根据标签获取文章
   */
  async getPostsByTag(tagSlug: string, limit?: number): Promise<BlogPost[]> {
    const allPosts = await this.getAllPosts();
    const filteredPosts = allPosts.filter(post => 
      post.tags.some(tag => 
        typeof tag === 'string' ? tag === tagSlug : tag.slug === tagSlug
      )
    );

    return limit ? filteredPosts.slice(0, limit) : filteredPosts;
  }

  /**
   * 获取特色文章
   */
  async getFeaturedPosts(limit: number = 5): Promise<BlogPost[]> {
    const allPosts = await this.getAllPosts();
    return allPosts.filter(post => post.featured).slice(0, limit);
  }

  /**
   * 获取相关文章
   */
  async getRelatedPosts(postId: string, limit: number = 3): Promise<BlogPost[]> {
    const currentPost = await this.getPostById(postId);
    if (!currentPost) return [];

    const allPosts = await this.getAllPosts();
    const otherPosts = allPosts.filter(post => post.id !== postId);

    // 计算相关性分数
    const scoredPosts = otherPosts.map(post => {
      let score = 0;

      // 相同分类加分
      const commonCategories = currentPost.categories.filter(cat1 => 
        post.categories.some(cat2 => 
          (typeof cat1 === 'string' ? cat1 : cat1.slug) === 
          (typeof cat2 === 'string' ? cat2 : cat2.slug)
        )
      );
      score += commonCategories.length * 3;

      // 相同标签加分
      const commonTags = currentPost.tags.filter(tag1 => 
        post.tags.some(tag2 => 
          (typeof tag1 === 'string' ? tag1 : tag1.slug) === 
          (typeof tag2 === 'string' ? tag2 : tag2.slug)
        )
      );
      score += commonTags.length * 2;

      // 相同作者加分
      if (currentPost.author === post.author) {
        score += 1;
      }

      return { post, score };
    });

    // 按分数排序并返回
    return scoredPosts
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
      .map(item => item.post);
  }

  /**
   * 获取最新文章
   */
  async getLatestPosts(limit: number = 5): Promise<BlogPost[]> {
    const allPosts = await this.getAllPosts({ sortBy: 'publishedAt', sortOrder: 'desc' });
    return allPosts.slice(0, limit);
  }

  /**
   * 获取文章归档（按年月分组）
   */
  async getArchive(): Promise<{
    [year: string]: {
      [month: string]: BlogPost[];
    };
  }> {
    const allPosts = await this.getAllPosts({ sortBy: 'publishedAt', sortOrder: 'desc' });
    const archive: { [year: string]: { [month: string]: BlogPost[] } } = {};

    allPosts.forEach(post => {
      const date = new Date(post.publishedAt);
      const year = date.getFullYear().toString();
      const month = (date.getMonth() + 1).toString().padStart(2, '0');

      if (!archive[year]) {
        archive[year] = {};
      }
      if (!archive[year][month]) {
        archive[year][month] = [];
      }

      archive[year][month].push(post);
    });

    return archive;
  }

  /**
   * 获取所有分类
   */
  async getCategories(): Promise<Category[]> {
    return contentManager.getBlogCategories();
  }

  /**
   * 获取所有标签
   */
  async getTags(): Promise<Tag[]> {
    return contentManager.getBlogTags();
  }

  /**
   * 获取分类统计
   */
  async getCategoryStats(): Promise<{ [categorySlug: string]: number }> {
    const allPosts = await this.getAllPosts();
    const stats: { [categorySlug: string]: number } = {};

    allPosts.forEach(post => {
      post.categories.forEach(cat => {
        const slug = typeof cat === 'string' ? cat : cat.slug;
        stats[slug] = (stats[slug] || 0) + 1;
      });
    });

    return stats;
  }

  /**
   * 获取标签统计
   */
  async getTagStats(): Promise<{ [tagSlug: string]: number }> {
    const allPosts = await this.getAllPosts();
    const stats: { [tagSlug: string]: number } = {};

    allPosts.forEach(post => {
      post.tags.forEach(tag => {
        const slug = typeof tag === 'string' ? tag : tag.slug;
        stats[slug] = (stats[slug] || 0) + 1;
      });
    });

    return stats;
  }

  /**
   * 从Markdown文件创建博客文章
   */
  async createPostFromMarkdown(filePath: string): Promise<BlogPost> {
    const content = await fs.readFile(filePath, 'utf-8');
    const parseResult = await markdownParser.parseMarkdown(content);
    
    const config = await this.getConfig();
    const frontmatter = markdownParser.validateFrontmatter(parseResult.frontmatter);
    
    // 生成slug（如果没有提供）
    const slug = frontmatter.slug || this.generateSlug(frontmatter.title);
    
    // 生成ID
    const id = this.generateId();

    const post: BlogPost = {
      id,
      slug,
      title: frontmatter.title,
      excerpt: parseResult.excerpt,
      content: parseResult.content,
      rawContent: parseResult.rawContent,
      author: frontmatter.author || config.defaultAuthor,
      publishedAt: frontmatter.publishedAt,
      updatedAt: frontmatter.updatedAt,
      tags: frontmatter.tags,
      categories: frontmatter.categories,
      featured: frontmatter.featured,
      draft: frontmatter.draft,
      coverImage: frontmatter.coverImage || config.defaultCoverImage,
      tableOfContents: parseResult.tableOfContents,
      readingTime: parseResult.readingTime,
      wordCount: parseResult.wordCount
    };

    return post;
  }

  /**
   * 生成slug
   */
  private generateSlug(title: string): string {
    return title
      .toLowerCase()
      .replace(/[^\w\u4e00-\u9fff\s-]/g, '') // 保留中文、英文、数字、空格和连字符
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '');
  }

  /**
   * 生成唯一ID
   */
  private generateId(): string {
    return `post_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * 获取博客统计信息
   */
  async getStats(): Promise<{
    totalPosts: number;
    publishedPosts: number;
    draftPosts: number;
    featuredPosts: number;
    totalCategories: number;
    totalTags: number;
    averageReadingTime: number;
  }> {
    const allPosts = await this.getAllPosts({ includeDrafts: true });
    const categories = await this.getCategories();
    const tags = await this.getTags();

    const publishedPosts = allPosts.filter(post => !post.draft);
    const draftPosts = allPosts.filter(post => post.draft);
    const featuredPosts = allPosts.filter(post => post.featured);
    
    const totalReadingTime = allPosts.reduce((sum, post) => sum + (post.readingTime || 0), 0);
    const averageReadingTime = allPosts.length > 0 ? totalReadingTime / allPosts.length : 0;

    return {
      totalPosts: allPosts.length,
      publishedPosts: publishedPosts.length,
      draftPosts: draftPosts.length,
      featuredPosts: featuredPosts.length,
      totalCategories: categories.length,
      totalTags: tags.length,
      averageReadingTime: Math.round(averageReadingTime * 10) / 10
    };
  }
}

// 导出单例实例
export const blogService = BlogService.getInstance();