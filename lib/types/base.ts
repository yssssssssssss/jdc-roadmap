/**
 * 基础类型定义
 * 定义所有内容类型的通用接口和基础类型
 */

/**
 * 基础内容接口
 * 所有内容类型都应该继承此接口
 */
export interface BaseContent {
  /** 唯一标识符 */
  id: string;
  /** 标题 */
  title: string;
  /** 描述 */
  description: string;
  /** 创建时间 */
  createdAt: string;
  /** 更新时间 */
  updatedAt: string;
  /** 标签列表 */
  tags: string[];
}

/**
 * 分类接口
 */
export interface Category {
  /** 分类ID */
  id: string;
  /** 分类名称 */
  name: string;
  /** 分类描述 */
  description: string;
  /** URL slug */
  slug: string;
  /** 该分类下的内容数量 */
  count: number;
  /** 分类封面图片 */
  coverImage?: string;
}

/**
 * 标签接口
 */
export interface Tag {
  /** 标签ID */
  id: string;
  /** 标签名称 */
  name: string;
  /** 该标签下的内容数量 */
  count: number;
  /** 标签颜色 */
  color?: string;
}

/**
 * 分页参数接口
 */
export interface PaginationParams {
  /** 页码，从1开始 */
  page: number;
  /** 每页数量 */
  limit: number;
  /** 排序字段 */
  sortBy?: string;
  /** 排序方向 */
  sortOrder?: 'asc' | 'desc';
}

/**
 * 分页结果接口
 */
export interface PaginatedResult<T> {
  /** 数据列表 */
  data: T[];
  /** 总数量 */
  total: number;
  /** 当前页码 */
  page: number;
  /** 每页数量 */
  limit: number;
  /** 总页数 */
  totalPages: number;
  /** 是否有下一页 */
  hasNext: boolean;
  /** 是否有上一页 */
  hasPrev: boolean;
}

/**
 * 搜索参数接口
 */
export interface SearchParams {
  /** 搜索关键词 */
  query: string;
  /** 搜索的字段 */
  fields?: string[];
  /** 分类过滤 */
  category?: string;
  /** 标签过滤 */
  tags?: string[];
  /** 分页参数 */
  pagination?: PaginationParams;
}

/**
 * 搜索结果接口
 */
export interface SearchResult<T> extends PaginatedResult<T> {
  /** 搜索关键词 */
  query: string;
  /** 搜索耗时（毫秒） */
  searchTime: number;
}

/**
 * API响应接口
 */
export interface ApiResponse<T = any> {
  /** 是否成功 */
  success: boolean;
  /** 响应数据 */
  data?: T;
  /** 错误信息 */
  error?: string;
  /** 错误代码 */
  code?: string;
  /** 响应时间戳 */
  timestamp: string;
}

/**
 * 文件信息接口
 */
export interface FileInfo {
  /** 文件名 */
  name: string;
  /** 文件路径 */
  path: string;
  /** 文件大小（字节） */
  size: number;
  /** 文件类型 */
  type: string;
  /** 最后修改时间 */
  lastModified: string;
}

/**
 * 配置接口
 */
export interface Config {
  /** 配置名称 */
  name: string;
  /** 配置值 */
  value: any;
  /** 配置描述 */
  description?: string;
  /** 是否为必需配置 */
  required?: boolean;
}

/**
 * 状态枚举
 */
export enum ContentStatus {
  DRAFT = 'draft',
  PUBLISHED = 'published',
  ARCHIVED = 'archived',
  DELETED = 'deleted'
}

/**
 * 内容类型枚举
 */
export enum ContentType {
  BLOG = 'blog',
  COMPONENT = 'component',
  GALLERY = 'gallery',
  PAGE = 'page'
}

/**
 * 媒体类型枚举
 */
export enum MediaType {
  IMAGE = 'image',
  VIDEO = 'video',
  AUDIO = 'audio',
  DOCUMENT = 'document'
}

/**
 * 排序方向枚举
 */
export enum SortOrder {
  ASC = 'asc',
  DESC = 'desc'
}

/**
 * 错误类型枚举
 */
export enum ErrorType {
  VALIDATION = 'validation',
  NOT_FOUND = 'not_found',
  PERMISSION = 'permission',
  SERVER = 'server',
  NETWORK = 'network'
}