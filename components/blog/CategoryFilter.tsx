'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { Folder, FolderOpen, Hash, ChevronDown, ChevronRight } from 'lucide-react';
// import { ContentManager } from '@/lib/services/content-manager';
import { Category } from '@/lib/types/content';

interface CategoryFilterProps {
  variant?: 'sidebar' | 'horizontal' | 'dropdown';
  showCounts?: boolean;
  showDescription?: boolean;
  maxItems?: number;
  onCategoryChange?: (category: string | null) => void;
  className?: string;
  selectedCategory?: string;
  allowMultiSelect?: boolean;
  categories?: Category[];
}

export default function CategoryFilter({
  selectedCategory,
  onCategoryChange,
  showCounts = true,
  showDescription = false,
  variant = 'sidebar',
  className = '',
  allowMultiSelect = false,
  categories: propCategories = []
}: CategoryFilterProps) {
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set());
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // 从URL获取当前分类
  const currentCategory = pathname.includes('/blog/category/') 
    ? decodeURIComponent(pathname.split('/blog/category/')[1] || '')
    : selectedCategory;

  // 初始化展开状态
  useEffect(() => {
    if (propCategories.length > 0) {
      // 展开有子分类的分类
      const expandedSet = new Set<string>();
      propCategories.forEach(category => {
        if (category.children && category.children.length > 0) {
          expandedSet.add(category.slug);
        }
      });
      setExpandedCategories(expandedSet);
    }
  }, [propCategories]);

  const handleCategoryClick = (category: string | null) => {
    if (onCategoryChange) {
      onCategoryChange(category);
    }
    if (variant === 'dropdown') {
      setIsDropdownOpen(false);
    }
  };

  const toggleCategoryExpansion = (categoryName: string) => {
    const newExpanded = new Set(expandedCategories);
    if (newExpanded.has(categoryName)) {
      newExpanded.delete(categoryName);
    } else {
      newExpanded.add(categoryName);
    }
    setExpandedCategories(newExpanded);
  };

  const toggleCategory = (categorySlug: string) => {
    setExpandedCategories(prev => {
      const newSet = new Set(prev);
      if (newSet.has(categorySlug)) {
        newSet.delete(categorySlug);
      } else {
        newSet.add(categorySlug);
      }
      return newSet;
    });
  };

  // 渲染分类项
  const renderCategoryItem = (category: Category, level = 0) => {
    const isSelected = currentCategory === category.slug;
    const isExpanded = expandedCategories.has(category.slug);
    const hasChildren = category.children && category.children.length > 0;

    return (
      <div key={category.slug} className={`ml-${level * 4}`}>
        <div
          className={`flex items-center justify-between p-2 rounded-lg cursor-pointer transition-colors duration-200 ${
            isSelected
              ? 'bg-blue-50 text-[#3B82F6] border border-blue-200'
              : 'hover:bg-gray-50'
          }`}
          onClick={() => handleCategoryClick(category.slug)}
        >
          <div className="flex items-center gap-2">
            {hasChildren ? (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleCategory(category.slug);
                }}
                className="p-1 hover:bg-gray-200 rounded"
              >
                {isExpanded ? (
                  <ChevronDown className="w-4 h-4" />
                ) : (
                  <ChevronRight className="w-4 h-4" />
                )}
              </button>
            ) : (
              <div className="w-6" />
            )}
            
            {isSelected ? (
              <FolderOpen className="w-4 h-4" />
            ) : (
              <Folder className="w-4 h-4" />
            )}
            
            <span className="font-medium">{category.name}</span>
          </div>
          
          {showCounts && (
            <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
              {category.count}
            </span>
          )}
        </div>
        
        {/* 子分类 */}
        {hasChildren && isExpanded && (
          <div className="mt-1">
            {category.children!.map(child => 
              renderCategoryItem(child, level + 1)
            )}
          </div>
        )}
      </div>
    );
  };

  if (propCategories.length === 0) {
    return (
      <div className={`animate-pulse ${className}`}>
        <div className="space-y-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-8 bg-gray-200 rounded"></div>
          ))}
        </div>
      </div>
    );
  }

  if (propCategories.length === 0) {
    return (
      <div className={`text-center py-4 ${className}`}>
        <p className="text-gray-500 text-sm">暂无分类</p>
      </div>
    );
  }

  // 侧边栏样式
  if (variant === 'sidebar') {
    return (
      <div className={`bg-white rounded-lg shadow-sm border border-gray-200 ${className}`}>
        <div className="p-4 border-b border-gray-200">
          <h3 className="font-semibold text-gray-900 flex items-center gap-2">
            <Folder className="w-5 h-5" />
            文章分类
          </h3>
        </div>
        <div className="p-2">
          {/* 全部分类选项 */}
          <Link
            href="/blog"
            onClick={() => handleCategoryClick(null)}
            className={`flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors duration-200 ${
              !currentCategory
                ? 'bg-blue-50 text-[#3B82F6] font-medium'
                : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            <span className="flex items-center gap-2">
              <FolderOpen className="w-4 h-4" />
              全部分类
            </span>
            {showCounts && (
              <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                {propCategories.reduce((sum, cat) => sum + cat.count, 0)}
              </span>
            )}
          </Link>

          {/* 分类列表 */}
          {propCategories.map((category) => {
            const isActive = currentCategory === category.name;
            const isExpanded = expandedCategories.has(category.name);
            
            return (
              <div key={category.name}>
                <div className="flex items-center">
                  <Link
                    href={`/blog/category/${encodeURIComponent(category.name)}`}
                    onClick={() => handleCategoryClick(category.name)}
                    className={`flex-1 flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors duration-200 ${
                      isActive
                        ? 'bg-blue-50 text-[#3B82F6] font-medium'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <Folder className="w-4 h-4" />
                      {category.name}
                    </span>
                    {showCounts && (
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                        {category.count}
                      </span>
                    )}
                  </Link>
                  
                  {showDescription && category.description && (
                    <button
                      onClick={() => toggleCategoryExpansion(category.name)}
                      className="p-1 text-gray-400 hover:text-gray-600"
                    >
                      {isExpanded ? (
                        <ChevronDown className="w-4 h-4" />
                      ) : (
                        <ChevronRight className="w-4 h-4" />
                      )}
                    </button>
                  )}
                </div>
                
                {/* 分类描述 */}
                {showDescription && category.description && isExpanded && (
                  <div className="ml-6 px-3 py-2 text-xs text-gray-600 bg-gray-50 rounded-lg mt-1">
                    {category.description}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // 水平样式
  if (variant === 'horizontal') {
    return (
      <div className={`flex flex-wrap gap-2 ${className}`}>
        <Link
          href="/blog"
          onClick={() => handleCategoryClick(null)}
          className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm transition-colors duration-200 ${
            !currentCategory
              ? 'bg-[#3B82F6] text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          <FolderOpen className="w-4 h-4" />
          全部
          {showCounts && (
            <span className="ml-1 text-xs">
              ({propCategories?.reduce((sum, cat) => sum + cat.count, 0) || 0})
            </span>
          )}
        </Link>
        
        {propCategories.map((category) => {
          const isActive = currentCategory === category.name;
          
          return (
            <Link
              key={category.name}
              href={`/blog/category/${encodeURIComponent(category.name)}`}
              onClick={() => handleCategoryClick(category.name)}
              className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm transition-colors duration-200 ${
                isActive
                  ? 'bg-[#3B82F6] text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Folder className="w-4 h-4" />
              {category.name}
              {showCounts && (
                <span className="ml-1 text-xs">({category.count})</span>
              )}
            </Link>
          );
        })}
      </div>
    );
  }

  // 下拉菜单样式
  if (variant === 'dropdown') {
    const selectedCategory = propCategories.find(cat => cat.name === currentCategory);
    
    return (
      <div className={`relative ${className}`}>
        <button
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          className="w-full flex items-center justify-between px-4 py-2 bg-white border border-gray-300 rounded-lg shadow-sm text-sm text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#3B82F6] transition-all duration-200"
        >
          <span className="flex items-center gap-2">
            <Folder className="w-4 h-4" />
            {selectedCategory ? selectedCategory.name : '选择分类'}
          </span>
          <ChevronDown className={`w-4 h-4 transition-transform ${
            isDropdownOpen ? 'transform rotate-180' : ''
          }`} />
        </button>
        
        {isDropdownOpen && (
          <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-50 max-h-64 overflow-y-auto">
            <Link
              href="/blog"
              onClick={() => handleCategoryClick(null)}
              className={`flex items-center justify-between px-4 py-2 text-sm hover:bg-gray-50 transition-colors duration-200 ${
                !currentCategory ? 'bg-blue-50 text-[#3B82F6] font-medium' : 'text-gray-700'
              }`}
            >
              <span className="flex items-center gap-2">
                <FolderOpen className="w-4 h-4" />
                全部分类
              </span>
              {showCounts && (
                <span className="text-xs text-gray-500">
                  {propCategories?.reduce((sum, cat) => sum + cat.count, 0) || 0}
                </span>
              )}
            </Link>
            
            {propCategories.map((category) => {
              const isActive = currentCategory === category.name;
              
              return (
                <Link
                  key={category.name}
                  href={`/blog/category/${encodeURIComponent(category.name)}`}
                  onClick={() => handleCategoryClick(category.name)}
                  className={`flex items-center justify-between px-4 py-2 text-sm hover:bg-gray-50 transition-colors duration-200 ${
                    isActive ? 'bg-blue-50 text-[#3B82F6] font-medium' : 'text-gray-700'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Folder className="w-4 h-4" />
                    {category.name}
                  </span>
                  {showCounts && (
                    <span className="text-xs text-gray-500">{category.count}</span>
                  )}
                </Link>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  return null;
}

// 骨架屏组件
export function CategoryFilterSkeleton({ variant = 'sidebar' }: { variant?: 'sidebar' | 'horizontal' | 'dropdown' }) {
  if (variant === 'sidebar') {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-4 border-b border-gray-200">
          <div className="h-5 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded-lg animate-pulse w-24 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30 animate-shimmer" />
          </div>
        </div>
        <div className="p-2 space-y-2">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="flex items-center justify-between px-3 py-2">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded-lg animate-pulse relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30 animate-shimmer" />
                </div>
                <div className="h-4 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded-lg animate-pulse w-16 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30 animate-shimmer" />
                </div>
              </div>
              <div className="w-6 h-4 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded-full animate-pulse relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30 animate-shimmer" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (variant === 'horizontal') {
    return (
      <div className="flex flex-wrap gap-2">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="h-8 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded-full animate-pulse w-20 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30 animate-shimmer" />
          </div>
        ))}
      </div>
    );
  }

  if (variant === 'dropdown') {
    return (
      <div className="w-full h-10 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded-lg animate-pulse relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30 animate-shimmer" />
      </div>
    );
  }

  return null;
}