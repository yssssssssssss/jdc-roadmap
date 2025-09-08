import { BaseContent, TableOfContents } from './content';

// Blog文章接口
export interface BlogPost extends BaseContent {
  content: string;          // Markdown内容
  excerpt: string;          // 文章摘要
  coverImage?: string;      // 封面图片
  readTime: number;         // 预计阅读时间（分钟）
  views: number;            // 浏览次数
  likes: number;            // 点赞数
  toc?: TableOfContents[];  // 目录
}

// Blog文章元数据（不包含content）
export interface BlogPostMeta extends Omit<BlogPost, 'content'> {}

// Blog文章前置数据（frontmatter）
export interface BlogFrontmatter {
  title: string;
  description: string;
  category: string;
  tags: string[];
  author: string;
  coverImage?: string;
  createdAt: string;
  updatedAt?: string;
  featured?: boolean;
  published?: boolean;
  slug: string;
  excerpt?: string;
}

// Markdown解析结果
export interface MarkdownParseResult {
  html: string;
  metadata: BlogFrontmatter;
  toc: TableOfContents[];
  readTime: number;
  excerpt: string;
}

// Blog配置
export interface BlogConfig {
  postsPerPage: number;
  excerptLength: number;
  enableComments: boolean;
  enableSearch: boolean;
  enableRSS: boolean;
  defaultAuthor: string;
  defaultCoverImage: string;
}