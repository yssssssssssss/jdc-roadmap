import { BlogPost } from '@/lib/types/blog';
import { Category, Tag } from '@/lib/types/content';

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

export interface BlogPostResponse {
  post: BlogPost & {
    htmlContent: string;
    tableOfContents: Array<{
      id: string;
      text: string;
      level: number;
    }>;
  };
  relatedPosts: BlogPost[];
}

export class ContentManagerClient {
  // 获取单篇文章（客户端安全）
  async getBlogPostBySlug(slug: string): Promise<BlogPostResponse | null> {
    try {
      const response = await fetch(`/api/blog/${slug}`);
      
      if (!response.ok) {
        if (response.status === 404) {
          return null;
        }
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error(`获取文章失败: ${slug}`, error);
      return null;
    }
  }

  // 获取博客文章列表（客户端安全）
  async getBlogPosts(options: BlogPostOptions = {}): Promise<{ posts: BlogPost[]; total: number }> {
    try {
      const searchParams = new URLSearchParams();
      
      Object.entries(options).forEach(([key, value]) => {
        if (value !== undefined) {
          if (Array.isArray(value)) {
            searchParams.append(key, value.join(','));
          } else if (typeof value === 'object') {
            searchParams.append(key, JSON.stringify(value));
          } else {
            searchParams.append(key, String(value));
          }
        }
      });

      const response = await fetch(`/api/blog?${searchParams.toString()}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('获取博客文章失败:', error);
      return { posts: [], total: 0 };
    }
  }

  // 获取分类列表（客户端安全）
  async getCategories(): Promise<Category[]> {
    try {
      const response = await fetch('/api/blog/categories');
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data.categories || [];
    } catch (error) {
      console.error('获取分类失败:', error);
      return [];
    }
  }

  // 获取标签列表（客户端安全）
  async getTags(): Promise<Tag[]> {
    try {
      const response = await fetch('/api/blog/tags');
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data.tags || [];
    } catch (error) {
      console.error('获取标签失败:', error);
      return [];
    }
  }

  // 获取精选文章（客户端安全）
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

  // 增加文章浏览量
  async incrementViewCount(slug: string): Promise<void> {
    try {
      await fetch(`/api/blog/${slug}/view`, {
        method: 'POST',
      });
    } catch (error) {
      console.error('增加浏览量失败:', error);
    }
  }

  // 点赞文章
  async toggleLike(slug: string): Promise<{ liked: boolean; count: number }> {
    try {
      const response = await fetch(`/api/blog/${slug}/like`, {
        method: 'POST',
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('点赞失败:', error);
      return { liked: false, count: 0 };
    }
  }
}