// 内容管理服务
export { ContentManager, contentManager } from './content-manager';

// Markdown解析服务
export { MarkdownParser, markdownParser } from './markdown-parser';

// 搜索服务
export { SearchService, searchService } from './search-service';

// 博客服务
export { BlogService, blogService } from './blog-service';

// 服务类型定义
export type {
  // 可以在这里添加服务相关的类型定义
} from '@/lib/types';

/**
 * 初始化所有服务
 */
export async function initializeServices(): Promise<void> {
  try {
    // 初始化搜索服务
    await searchService.initialize();
    
    console.log('All services initialized successfully');
  } catch (error) {
    console.error('Failed to initialize services:', error);
    throw error;
  }
}

/**
 * 获取所有服务的状态
 */
export function getServicesStatus(): {
  contentManager: {
    cacheStats: { size: number; keys: string[] };
  };
  searchService: {
    isInitialized: boolean;
    hasAdvancedSearch: boolean;
    indexSizes: {
      blog: number;
      component: number;
      gallery: number;
    };
  };
} {
  return {
    contentManager: {
      cacheStats: contentManager.getCacheStats()
    },
    searchService: searchService.getSearchStats()
  };
}

/**
 * 清除所有服务的缓存
 */
export async function clearAllCaches(): Promise<void> {
  contentManager.clearCache();
  await searchService.rebuildIndex();
  console.log('All caches cleared');
}