'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { ChevronLeft, ChevronRight, Grid, List, Filter, SortAsc, SortDesc } from 'lucide-react';
import BlogCard, { BlogCardSkeleton } from './BlogCard';
import { BlogPost } from '@/lib/types/content';
// import { ContentManager } from '@/lib/services/content-manager';

interface BlogListProps {
  initialPosts?: BlogPost[];
  posts?: BlogPost[];
  totalPages?: number;
  totalPosts?: number;
  category?: string;
  tag?: string;
  author?: string;
  featured?: boolean;
  searchQuery?: string;
  pageSize?: number;
  showFilters?: boolean;
  showViewToggle?: boolean;
  showSorting?: boolean;
  className?: string;
}

type ViewMode = 'grid' | 'list';
type SortOption = 'newest' | 'oldest' | 'popular' | 'title';

export function BlogList({
  initialPosts,
  posts: propPosts,
  totalPages: propTotalPages,
  totalPosts: propTotalPosts,
  category,
  tag,
  author,
  featured,
  searchQuery,
  pageSize = 12,
  showFilters = true,
  showViewToggle = true,
  showSorting = true,
  className = '',
}: BlogListProps) {
  const searchParams = useSearchParams();
  const [posts, setPosts] = useState<BlogPost[]>(propPosts || initialPosts || []);
  const [loading, setLoading] = useState(!(propPosts || initialPosts));
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(propTotalPages || 1);
  const [totalPosts, setTotalPosts] = useState(propTotalPosts || 0);
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [showFeaturedOnly, setShowFeaturedOnly] = useState(featured || false);

  // 从URL参数获取初始状态
  useEffect(() => {
    const page = parseInt(searchParams.get('page') || '1');
    const sort = (searchParams.get('sort') as SortOption) || 'newest';
    const view = (searchParams.get('view') as ViewMode) || 'grid';
    const featuredParam = searchParams.get('featured') === 'true';
    
    setCurrentPage(page);
    setSortBy(sort);
    setViewMode(view);
    setShowFeaturedOnly(featuredParam || featured || false);
  }, [searchParams, featured]);

  // 更新数据状态
  useEffect(() => {
    if (propPosts) {
      setPosts(propPosts);
      setLoading(false);
    } else if (initialPosts) {
      setPosts(initialPosts);
      setLoading(false);
    }
  }, [propPosts, initialPosts]);

  useEffect(() => {
    if (propTotalPages !== undefined) {
      setTotalPages(propTotalPages);
    }
  }, [propTotalPages]);

  useEffect(() => {
    if (propTotalPosts !== undefined) {
      setTotalPosts(propTotalPosts);
    }
  }, [propTotalPosts]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    
    // 更新URL
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', page.toString());
    window.history.pushState(null, '', `?${params.toString()}`);
    
    // 滚动到顶部
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSortChange = (newSort: SortOption) => {
    setSortBy(newSort);
    setCurrentPage(1);
    
    // 更新URL
    const params = new URLSearchParams(searchParams.toString());
    params.set('sort', newSort);
    params.delete('page');
    window.history.pushState(null, '', `?${params.toString()}`);
  };

  const handleViewModeChange = (newView: ViewMode) => {
    setViewMode(newView);
    
    // 更新URL
    const params = new URLSearchParams(searchParams.toString());
    params.set('view', newView);
    window.history.pushState(null, '', `?${params.toString()}`);
  };

  const handleFeaturedToggle = () => {
    setShowFeaturedOnly(!showFeaturedOnly);
    setCurrentPage(1);
    
    // 更新URL
    const params = new URLSearchParams(searchParams.toString());
    if (!showFeaturedOnly) {
      params.set('featured', 'true');
    } else {
      params.delete('featured');
    }
    params.delete('page');
    window.history.pushState(null, '', `?${params.toString()}`);
  };

  const getSortLabel = (sort: SortOption) => {
    switch (sort) {
      case 'newest': return '最新发布';
      case 'oldest': return '最早发布';
      case 'popular': return '最受欢迎';
      case 'title': return '标题排序';
      default: return '最新发布';
    }
  };

  const getSortIcon = (sort: SortOption) => {
    return sort === 'oldest' ? <SortAsc className="w-4 h-4" /> : <SortDesc className="w-4 h-4" />;
  };

  const renderPagination = () => {
    if (totalPages <= 1) return null;

    const pages = [];
    const showPages = 5; // 显示的页码数量
    const startPage = Math.max(1, currentPage - Math.floor(showPages / 2));
    const endPage = Math.min(totalPages, startPage + showPages - 1);

    // 上一页
    pages.push(
      <button
        key="prev"
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-l-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <ChevronLeft className="w-4 h-4" />
        上一页
      </button>
    );

    // 页码
    for (let i = startPage; i <= endPage; i++) {
      pages.push(
        <button
          key={i}
          onClick={() => handlePageChange(i)}
          className={`px-3 py-2 text-sm font-medium border-t border-b border-r border-gray-300 ${
            i === currentPage
              ? 'bg-blue-50 text-blue-600 border-blue-500'
              : 'bg-white text-gray-700 hover:bg-gray-50'
          }`}
        >
          {i}
        </button>
      );
    }

    // 下一页
    pages.push(
      <button
        key="next"
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-r-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        下一页
        <ChevronRight className="w-4 h-4" />
      </button>
    );

    return (
      <div className="flex items-center justify-between mt-8">
        <div className="text-sm text-gray-700">
          显示第 <span className="font-medium">{(currentPage - 1) * pageSize + 1}</span> 到{' '}
          <span className="font-medium">
            {Math.min(currentPage * pageSize, totalPosts)}
          </span>{' '}
          条，共 <span className="font-medium">{totalPosts}</span> 条结果
        </div>
        <div className="flex">{pages}</div>
      </div>
    );
  };

  if (error) {
    return (
      <div className={`text-center py-16 px-4 ${className}`}>
        <div className="bg-white border border-red-100 rounded-lg shadow-sm p-12 max-w-lg mx-auto">
          <div className="text-red-300 mb-6">
            <svg className="w-20 h-20 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-3">加载失败</h3>
          <p className="text-gray-600 mb-6 leading-relaxed">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="inline-flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white font-medium px-6 py-3 rounded-lg transition-all duration-200 transform hover:scale-105 shadow-md hover:shadow-lg"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            重新加载
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={className}>
      {/* 工具栏 */}
      {(showFilters || showViewToggle || showSorting) && (
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
          {/* 左侧：筛选和统计 */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            {showFilters && (
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={showFeaturedOnly}
                  onChange={handleFeaturedToggle}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700 flex items-center gap-1">
                  <Filter className="w-4 h-4" />
                  仅显示精选
                </span>
              </label>
            )}
            
            <div className="text-sm text-gray-600">
              共找到 <span className="font-medium text-gray-900">{totalPosts}</span> 篇文章
            </div>
          </div>

          {/* 右侧：排序和视图切换 */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            {showSorting && (
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-700 hidden sm:inline">排序：</span>
                <select
                  value={sortBy}
                  onChange={(e) => handleSortChange(e.target.value as SortOption)}
                  className="text-sm border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white min-w-[120px]"
                >
                  <option value="newest">最新发布</option>
                  <option value="oldest">最早发布</option>
                  <option value="popular">最受欢迎</option>
                  <option value="title">标题排序</option>
                </select>
                <span className="hidden sm:inline">{getSortIcon(sortBy)}</span>
              </div>
            )}

            {showViewToggle && (
              <div className="flex items-center border border-gray-300 rounded-md overflow-hidden bg-white">
                <button
                  onClick={() => handleViewModeChange('grid')}
                  className={`p-2 text-sm transition-colors ${
                    viewMode === 'grid'
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-50'
                  }`}
                  title="网格视图"
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleViewModeChange('list')}
                  className={`p-2 text-sm transition-colors ${
                    viewMode === 'list'
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-50'
                  }`}
                  title="列表视图"
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 文章列表 */}
      {loading ? (
        <div className={`grid gap-4 sm:gap-6 ${
          viewMode === 'grid'
            ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
            : 'grid-cols-1'
        }`}>
          {[...Array(pageSize)].map((_, i) => (
            <BlogCardSkeleton
              key={i}
              variant={viewMode === 'list' ? 'compact' : 'default'}
            />
          ))}
        </div>
      ) : posts.length === 0 ? (
        <div className="text-center py-16 px-4">
          <div className="bg-white border border-gray-100 rounded-lg shadow-sm p-12 max-w-lg mx-auto">
            <div className="text-gray-300 mb-6">
              {searchQuery ? (
                <svg className="w-20 h-20 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              ) : (
                <svg className="w-20 h-20 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              )}
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              {searchQuery ? '未找到相关文章' : '暂无文章'}
            </h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              {searchQuery ? '没有找到匹配的文章，请尝试其他关键词或浏览其他分类' : '还没有发布任何文章，敬请期待更多精彩内容'}
            </p>
            {searchQuery && (
              <button
                onClick={() => window.location.href = '/blog'}
                className="inline-flex items-center gap-2 bg-[#3B82F6] hover:bg-blue-700 text-white font-medium px-6 py-3 rounded-lg transition-all duration-200 transform hover:scale-105 shadow-md hover:shadow-lg"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5a2 2 0 012-2h2a2 2 0 012 2v0H8v0z" />
                </svg>
                查看所有文章
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className={`grid gap-4 sm:gap-6 ${
          viewMode === 'grid'
            ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
            : 'grid-cols-1'
        }`}>
          {posts.map((post) => (
            <BlogCard
              key={post.slug}
              post={post}
              variant={viewMode === 'list' ? 'compact' : 'default'}
              showExcerpt={viewMode === 'grid'}
              showAuthor={true}
              showReadingTime={true}
              showTags={true}
            />
          ))}
        </div>
      )}

      {/* 分页 */}
      {!loading && renderPagination()}
    </div>
  );
}

// 简化版博客列表组件
export function SimpleBlogList({
  posts,
  variant = 'grid',
  showExcerpt = true,
  className = '',
}: {
  posts: BlogPost[];
  variant?: 'grid' | 'list';
  showExcerpt?: boolean;
  className?: string;
}) {
  if (posts.length === 0) {
    return (
      <div className={`text-center py-12 ${className}`}>
        <div className="bg-white border border-gray-100 rounded-lg shadow-sm p-8 max-w-md mx-auto">
          <div className="text-gray-300 mb-4">
            <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">暂无文章</h3>
          <p className="text-gray-600">还没有发布任何文章，敬请期待</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`grid gap-4 sm:gap-6 ${
      variant === 'grid'
        ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
        : 'grid-cols-1'
    } ${className}`}>
      {posts.map((post) => (
        <BlogCard
          key={post.slug}
          post={post}
          variant={variant === 'list' ? 'compact' : 'default'}
          showExcerpt={showExcerpt}
          showAuthor={true}
          showReadingTime={true}
          showTags={true}
        />
      ))}
    </div>
  );
}