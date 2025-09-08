// 基础内容接口
export interface BaseContent {
  id: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
  author: string;
  featured: boolean;
  published: boolean;
  slug: string;
}

// 分类接口
export interface Category {
  id: string;
  name: string;
  description: string;
  slug: string;
  count: number;
}

// 标签接口
export interface Tag {
  id: string;
  name: string;
  slug: string;
  count: number;
}

// 目录接口
export interface TableOfContents {
  id: string;
  title: string;
  level: number;
  children?: TableOfContents[];
}

// 搜索选项接口
export interface SearchOptions {
  category?: string;
  tag?: string;
  featured?: boolean;
  published?: boolean;
  limit?: number;
  offset?: number;
  sortBy?: 'createdAt' | 'updatedAt' | 'title' | 'views';
  sortOrder?: 'asc' | 'desc';
}

// 搜索结果接口
export interface SearchResult<T> {
  items: T[];
  total: number;
  hasMore: boolean;
  page: number;
  limit: number;
}