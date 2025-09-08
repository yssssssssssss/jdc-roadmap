import fs from 'fs/promises';
import path from 'path';
import matter from 'gray-matter';
import { BlogPost } from '@/lib/types/blog';
import { Category, Tag, BaseContent } from '@/lib/types/content';
import { MarkdownParser } from './markdown-parser';

export interface BlogPostOptions {
  page?: number;
  limit?: number;
  category?: string;
  tags?: string[];
  author?: string;
  featured?: boolean;
  published?: boolean;
  sortBy?: 'createdAt' | 'updatedAt' | 'title';
  sortOrder?: 'asc' | 'desc';
  dateRange?: {
    start?: string;
    end?: string;
  };
}

export interface CategoryOptions {
  includeCount?: boolean;
  includeDescription?: boolean;
  sortBy?: 'name' | 'count' | 'createdAt';
  sortOrder?: 'asc' | 'desc';
  published?: boolean;
}

export class ContentManager {
  private contentDir: string;
  private postsDir: string;
  private categoriesFile: string;
  private tagsFile: string;
  private markdownParser: MarkdownParser;
  
  // 缓存系统
  private postsCache = new Map<string, { post: BlogPost; lastModified: number }>();
  private allPostsCache: { posts: BlogPost[]; lastUpdated: number } | null = null;
  private categoriesCache: { categories: Category[]; lastUpdated: number } | null = null;
  private tagsCache: { tags: Tag[]; lastUpdated: number } | null = null;
  private readonly CACHE_TTL = 5 * 60 * 1000; // 5分钟缓存

  constructor() {
    this.contentDir = path.join(process.cwd(), 'content');
    this.postsDir = path.join(this.contentDir, 'blog', 'posts');
    this.categoriesFile = path.join(this.contentDir, 'blog', 'categories.json');
    this.tagsFile = path.join(this.contentDir, 'blog', 'tags.json');
    this.markdownParser = new MarkdownParser();
  }

  // 获取所有博客文章
  async getBlogPosts(options: BlogPostOptions = {}) {
    const {
      page = 1,
      limit = 10,
      category,
      tags,
      author,
      featured,
      published = true,
      sortBy = 'createdAt',
      sortOrder = 'desc',
      dateRange,
    } = options;

    try {
      // 确保目录存在
      await this.ensureDirectoryExists(this.postsDir);
      
      let posts: BlogPost[];
      
      // 检查缓存
      const now = Date.now();
      if (this.allPostsCache && (now - this.allPostsCache.lastUpdated) < this.CACHE_TTL) {
        posts = this.allPostsCache.posts;
      } else {
        // 重新加载所有文章
        const files = await fs.readdir(this.postsDir);
        const markdownFiles = files.filter(file => file.endsWith('.md'));

        posts = [];
        
        // 并行读取文章以提高性能
        const postPromises = markdownFiles.map(async (file) => {
          try {
            const post = await this.getBlogPostBySlug(path.basename(file, '.md'));
            return post;
          } catch (error) {
            console.warn(`读取文章失败: ${file}`, error);
            return null;
          }
        });
        
        const loadedPosts = await Promise.all(postPromises);
        posts = loadedPosts.filter((post): post is BlogPost => post !== null);
        
        // 更新缓存
        this.allPostsCache = { posts, lastUpdated: now };
      }

      // 应用筛选条件
      let filteredPosts = posts.filter(post => {
        // 发布状态筛选
        if (published !== undefined && post.published !== published) {
          return false;
        }

        // 分类筛选
        if (category && post.category !== category) {
          return false;
        }

        // 标签筛选
        if (tags && tags.length > 0) {
          const hasMatchingTag = tags.some(tag => post.tags.includes(tag));
          if (!hasMatchingTag) {
            return false;
          }
        }

        // 作者筛选
        if (author && post.author !== author) {
          return false;
        }

        // 精选筛选
        if (featured !== undefined && post.featured !== featured) {
          return false;
        }

        // 日期范围筛选
        if (dateRange) {
          const postDate = new Date(post.createdAt);
          if (dateRange.start && postDate < new Date(dateRange.start)) {
            return false;
          }
          if (dateRange.end && postDate > new Date(dateRange.end)) {
            return false;
          }
        }

        return true;
      });

      // 排序
      filteredPosts.sort((a, b) => {
        let aValue: any;
        let bValue: any;

        switch (sortBy) {
          case 'title':
            aValue = a.title.toLowerCase();
            bValue = b.title.toLowerCase();
            break;
          case 'updatedAt':
            aValue = new Date(a.updatedAt || a.createdAt);
            bValue = new Date(b.updatedAt || b.createdAt);
            break;
          case 'createdAt':
          default:
            aValue = new Date(a.createdAt);
            bValue = new Date(b.createdAt);
            break;
        }

        if (sortOrder === 'asc') {
          return aValue > bValue ? 1 : -1;
        } else {
          return aValue < bValue ? 1 : -1;
        }
      });

      // 分页
      const total = filteredPosts.length;
      const startIndex = (page - 1) * limit;
      const endIndex = startIndex + limit;
      const paginatedPosts = filteredPosts.slice(startIndex, endIndex);

      return {
        posts: paginatedPosts,
        total,
      };
    } catch (error) {
      console.error('获取博客文章失败:', error);
      return { posts: [], total: 0 };
    }
  }

  // 根据slug获取单篇文章
  async getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
    try {
      const filePath = path.join(this.postsDir, `${slug}.md`);
      
      try {
        await fs.access(filePath);
      } catch {
        return null;
      }

      // 检查缓存
      const stats = await fs.stat(filePath);
      const lastModified = stats.mtime.getTime();
      const cached = this.postsCache.get(slug);
      
      if (cached && cached.lastModified >= lastModified) {
        return cached.post;
      }

      const fileContent = await fs.readFile(filePath, 'utf-8');
      const { data: frontmatter, content } = matter(fileContent);

      // 解析Markdown内容
      const { html, toc, readingTime } = await this.markdownParser.parse(content);

      const post: BlogPost = {
        id: slug,
        slug,
        title: frontmatter.title || 'Untitled',
        excerpt: frontmatter.excerpt || this.generateExcerpt(content),
        content: html,
        rawContent: content,
        category: frontmatter.category || 'uncategorized',
        tags: Array.isArray(frontmatter.tags) ? frontmatter.tags : [],
        author: frontmatter.author || 'Anonymous',
        createdAt: frontmatter.createdAt || stats.birthtime.toISOString(),
        updatedAt: frontmatter.updatedAt || stats.mtime.toISOString(),
        published: frontmatter.published !== false,
        featured: frontmatter.featured === true,
        coverImage: frontmatter.coverImage,
        toc,
        readingTime,
        metadata: {
          wordCount: content.split(/\s+/).length,
          characterCount: content.length,
          ...frontmatter.metadata,
        },
      };

      // 缓存文章
      this.postsCache.set(slug, { post, lastModified });

      return post;
    } catch (error) {
      console.error(`获取文章失败: ${slug}`, error);
      return null;
    }
  }

  // 获取所有分类
  async getCategories(options: CategoryOptions = {}): Promise<Category[]> {
    const {
      includeCount = true,
      includeDescription = true,
      sortBy = 'name',
      sortOrder = 'asc',
      published = true,
    } = options;

    try {
      // 检查缓存
      const now = Date.now();
      if (this.categoriesCache && (now - this.categoriesCache.lastUpdated) < this.CACHE_TTL && !includeCount) {
        return this.categoriesCache.categories;
      }
      
      // 确保文件存在
      await this.ensureFileExists(this.categoriesFile, '[]');
      
      const categoriesContent = await fs.readFile(this.categoriesFile, 'utf-8');
      const categoriesData = JSON.parse(categoriesContent);
      let categories: Category[] = Array.isArray(categoriesData) ? categoriesData : categoriesData.categories || [];

      // 如果需要包含文章数量，计算每个分类的文章数
      if (includeCount) {
        for (const category of categories) {
          const posts = await this.getBlogPosts({
            category: category.slug,
            published,
            limit: 1000, // 获取所有文章来计数
          });
          category.count = posts.total;
        }
      }

      // 排序
      categories.sort((a, b) => {
        let aValue: any;
        let bValue: any;

        switch (sortBy) {
          case 'count':
            aValue = a.count || 0;
            bValue = b.count || 0;
            break;
          case 'createdAt':
            aValue = new Date(a.createdAt || 0);
            bValue = new Date(b.createdAt || 0);
            break;
          case 'name':
          default:
            aValue = a.name.toLowerCase();
            bValue = b.name.toLowerCase();
            break;
        }

        if (sortOrder === 'asc') {
          return aValue > bValue ? 1 : -1;
        } else {
          return aValue < bValue ? 1 : -1;
        }
      });

      // 更新缓存（仅在不需要计数时）
      if (!includeCount) {
        this.categoriesCache = { categories, lastUpdated: now };
      }
      
      return categories;
    } catch (error) {
      console.error('获取分类失败:', error);
      return [];
    }
  }

  // 获取精选博客文章
  async getFeaturedBlogPosts(limit: number = 5): Promise<BlogPost[]> {
    try {
      const result = await this.getBlogPosts({
        featured: true,
        published: true,
        limit,
        sortBy: 'createdAt',
        sortOrder: 'desc',
      });
      return result.posts;
    } catch (error) {
      console.error('获取精选文章失败:', error);
      return [];
    }
  }

  // 获取所有标签
  async getTags(): Promise<Tag[]> {
    try {
      // 检查缓存
      const now = Date.now();
      if (this.tagsCache && (now - this.tagsCache.lastUpdated) < this.CACHE_TTL) {
        return this.tagsCache.tags;
      }
      
      // 确保文件存在
      await this.ensureFileExists(this.tagsFile, '[]');
      
      const tagsContent = await fs.readFile(this.tagsFile, 'utf-8');
      const tagsData = JSON.parse(tagsContent);
      let tags: Tag[] = Array.isArray(tagsData) ? tagsData : tagsData.tags || [];
      
      // 确保tags是数组
      if (!Array.isArray(tags)) {
        console.warn('Tags data is not an array:', tags);
        return [];
      }

      // 计算每个标签的使用次数
      for (const tag of tags) {
        const posts = await this.getBlogPosts({
          tags: [tag.slug],
          published: true,
          limit: 1000,
        });
        tag.count = posts.total;
      }

      const sortedTags = tags.sort((a, b) => (b.count || 0) - (a.count || 0));
      
      // 更新缓存
      this.tagsCache = { tags: sortedTags, lastUpdated: now };
      
      return sortedTags;
    } catch (error) {
      console.error('获取标签失败:', error);
      return [];
    }
  }

  // 创建新文章
  async createBlogPost(postData: Partial<BlogPost>): Promise<BlogPost> {
    const slug = postData.slug || this.generateSlug(postData.title || 'untitled');
    const filePath = path.join(this.postsDir, `${slug}.md`);

    // 确保目录存在
    await this.ensureDirectoryExists(this.postsDir);

    const frontmatter = {
      title: postData.title,
      excerpt: postData.excerpt,
      category: postData.category,
      tags: postData.tags || [],
      author: postData.author,
      createdAt: postData.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      published: postData.published !== false,
      featured: postData.featured === true,
      coverImage: postData.coverImage,
    };

    const fileContent = matter.stringify(postData.rawContent || '', frontmatter);
    await fs.writeFile(filePath, fileContent, 'utf-8');

    const post = await this.getBlogPostBySlug(slug);
    if (!post) {
      throw new Error('创建文章后无法读取');
    }

    // 清理缓存
    this.clearPostsCache();
    this.clearTagsCache();

    return post;
  }

  // 创建分类
  async createCategory(categoryData: Omit<Category, 'count'>): Promise<Category> {
    const categories = await this.getCategories({ includeCount: false });
    
    const newCategory: Category = {
      ...categoryData,
      createdAt: new Date().toISOString(),
      count: 0,
    };

    categories.push(newCategory);
    await fs.writeFile(this.categoriesFile, JSON.stringify(categories, null, 2));

    // 清理缓存
    this.clearCategoriesCache();

    return newCategory;
  }

  // 更新分类
  async updateCategory(slug: string, updates: Partial<Category>): Promise<Category | null> {
    const categories = await this.getCategories({ includeCount: false });
    const categoryIndex = categories.findIndex(cat => cat.slug === slug);

    if (categoryIndex === -1) {
      return null;
    }

    categories[categoryIndex] = {
      ...categories[categoryIndex],
      ...updates,
      slug, // 保持slug不变
    };

    await fs.writeFile(this.categoriesFile, JSON.stringify(categories, null, 2));
    
    // 清理缓存
    this.clearCategoriesCache();
    
    return categories[categoryIndex];
  }

  // 删除分类
  async deleteCategory(slug: string): Promise<boolean> {
    const categories = await this.getCategories({ includeCount: false });
    const filteredCategories = categories.filter(cat => cat.slug !== slug);

    if (filteredCategories.length === categories.length) {
      return false; // 分类不存在
    }

    await fs.writeFile(this.categoriesFile, JSON.stringify(filteredCategories, null, 2));
    
    // 清理缓存
    this.clearCategoriesCache();
    
    return true;
  }

  // 辅助方法：确保目录存在
  private async ensureDirectoryExists(dirPath: string): Promise<void> {
    try {
      await fs.access(dirPath);
    } catch {
      await fs.mkdir(dirPath, { recursive: true });
    }
  }

  // 辅助方法：确保文件存在
  private async ensureFileExists(filePath: string, defaultContent: string): Promise<void> {
    try {
      await fs.access(filePath);
    } catch {
      await this.ensureDirectoryExists(path.dirname(filePath));
      await fs.writeFile(filePath, defaultContent, 'utf-8');
    }
  }

  // 辅助方法：生成摘要
  private generateExcerpt(content: string, maxLength: number = 200): string {
    const plainText = content.replace(/[#*`_\[\]()]/g, '').trim();
    return plainText.length > maxLength
      ? plainText.substring(0, maxLength) + '...'
      : plainText;
  }

  // 辅助方法：生成slug
  private generateSlug(title: string): string {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9\u4e00-\u9fff]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .substring(0, 50);
  }

  // 缓存管理方法
  private clearPostsCache(): void {
    this.allPostsCache = null;
  }

  private clearCategoriesCache(): void {
    this.categoriesCache = null;
  }

  private clearTagsCache(): void {
    this.tagsCache = null;
  }

  private clearAllCache(): void {
    this.postsCache.clear();
    this.allPostsCache = null;
    this.categoriesCache = null;
    this.tagsCache = null;
  }
}