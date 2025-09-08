'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Search, Filter, X, Tag, User, Sparkles, Calendar } from 'lucide-react';

interface SearchBoxProps {
  placeholder?: string;
  variant?: 'default' | 'compact' | 'hero';
  showFilters?: boolean;
  showSuggestions?: boolean;
  onSearch?: (query: string, filters?: SearchFilters) => void;
  className?: string;
  autoFocus?: boolean;
  suggestions?: string[];
  categories?: Array<{name: string, slug: string}>;
  tags?: Array<{name: string, slug: string}>;
}

interface SearchFilters {
  query: string;
  category?: string;
  author?: string;
  tags?: string[];
  dateRange?: {
    start?: string;
    end?: string;
  };
  featured?: boolean;
}

interface SearchSuggestion {
  text: string;
  type: 'query' | 'category' | 'tag' | 'author';
  count?: number;
}

export default function SearchBox({
  placeholder = '搜索文章...',
  variant = 'default',
  showFilters = false,
  showSuggestions = true,
  onSearch,
  className = '',
  autoFocus = false,
  suggestions: propSuggestions = [],
  categories: propCategories = [],
  tags: propTags = []
}: SearchBoxProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState('');
  const [showFilterPanel, setShowFilterPanel] = useState(false);
  const [showSuggestionPanel, setShowSuggestionPanel] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>(propSuggestions);
  const [isLoading, setIsLoading] = useState(false);
  const [filters, setFilters] = useState<SearchFilters>({
    query: searchParams.get('q') || '',
    category: searchParams.get('category') || undefined,
    author: searchParams.get('author') || undefined,
    tags: searchParams.get('tags')?.split(',').filter(Boolean) || [],
    dateRange: {
      start: searchParams.get('dateStart') || undefined,
      end: searchParams.get('dateEnd') || undefined,
    },
    featured: searchParams.get('featured') === 'true',
  });
  
  const [categories, setCategories] = useState<string[]>([]);
  const [authors, setAuthors] = useState<string[]>([]);
  const [allTags, setAllTags] = useState<string[]>([]);
  
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // 初始化搜索参数
  useEffect(() => {
    const urlQuery = searchParams.get('q') || '';
    const urlCategory = searchParams.get('category') || '';
    const urlTag = searchParams.get('tag') || '';
    const urlAuthor = searchParams.get('author') || '';
    const urlSort = searchParams.get('sort') || 'relevance';
    
    setQuery(urlQuery);
    setFilters(prev => ({
      ...prev,
      query: urlQuery,
      category: urlCategory || undefined,
      tag: urlTag || undefined,
      author: urlAuthor || undefined,
      dateRange: { start: '', end: '' },
      sortBy: urlSort as 'relevance' | 'date' | 'popularity'
    }));
  }, [searchParams]);

  // 更新建议数据
  useEffect(() => {
    setSuggestions(propSuggestions);
  }, [propSuggestions]);

  // 获取搜索建议
  const getSuggestions = (searchQuery: string) => {
    if (searchQuery.length < 2) {
      setSuggestions([]);
      return;
    }

    // 从props中过滤建议
    const filteredSuggestions = propSuggestions.filter(suggestion =>
      suggestion.toLowerCase().includes(searchQuery.toLowerCase())
    );
    
    setSuggestions(filteredSuggestions.slice(0, 5));
  };

  useEffect(() => {
    const debounceTimer = setTimeout(() => getSuggestions(query), 300);
    return () => clearTimeout(debounceTimer);
  }, [query, propSuggestions]);

  // 点击外部关闭建议
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = (searchQuery?: string, searchFilters?: SearchFilters) => {
    const finalQuery = searchQuery || query;
    const finalFilters = searchFilters || filters;
    
    if (onSearch) {
      onSearch(finalQuery, finalFilters);
    } else {
      // 构建搜索URL
      const params = new URLSearchParams();
      if (finalQuery) params.set('q', finalQuery);
      if (finalFilters.category) params.set('category', finalFilters.category);
      if (finalFilters.author) params.set('author', finalFilters.author);
      if (finalFilters.tags && finalFilters.tags.length > 0) {
        params.set('tags', finalFilters.tags.join(','));
      }
      if (finalFilters.dateRange?.start) params.set('dateStart', finalFilters.dateRange.start);
      if (finalFilters.dateRange?.end) params.set('dateEnd', finalFilters.dateRange.end);
      if (finalFilters.featured) params.set('featured', 'true');
      
      router.push(`/blog/search?${params.toString()}`);
    }
    
    setShowSuggestionPanel(false);
  };

  const handleSuggestionClick = (suggestion: string) => {
    setQuery(suggestion);
    setShowSuggestionPanel(false);
    handleSearch(suggestion);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    setFilters(prev => ({ ...prev, query: value }));
    setShowSuggestionPanel(value.length > 0 && showSuggestions);
  };

  const handleInputFocus = () => {
    if (query.length > 0 && showSuggestions) {
      setShowSuggestionPanel(true);
    }
  };

  const clearFilters = () => {
    setFilters({
      query: '',
      category: undefined,
      author: undefined,
      tags: [],
      dateRange: {},
      featured: false,
    });
    setQuery('');
  };

  const getSuggestionIcon = (type: string) => {
    switch (type) {
      case 'category': return <Filter className="w-4 h-4" />;
      case 'tag': return <Tag className="w-4 h-4" />;
      case 'author': return <User className="w-4 h-4" />;
      default: return <Search className="w-4 h-4" />;
    }
  };

  const getSuggestionLabel = (type: string) => {
    switch (type) {
      case 'category': return '分类';
      case 'tag': return '标签';
      case 'author': return '作者';
      default: return '搜索';
    }
  };

  const getVariantClasses = () => {
    switch (variant) {
      case 'hero':
        return 'max-w-2xl mx-auto';
      case 'compact':
        return 'max-w-md';
      default:
        return 'max-w-lg';
    }
  };

  return (
    <div className={`relative ${getVariantClasses()} ${className}`} ref={searchRef}>
      <div className="flex gap-2">
        <div className="relative flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={handleInputChange}
              onFocus={handleInputFocus}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleSearch();
                }
              }}
              placeholder={placeholder}
              autoFocus={autoFocus}
              className={`w-full pl-10 pr-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent transition-all duration-200 ${
                variant === 'hero' ? 'py-4 text-lg' : 'py-2'
              }`}
            />
          </div>

          {/* 搜索建议 */}
          {showSuggestionPanel && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-50 max-h-60 overflow-y-auto">
              {suggestions.length > 0 ? (
                suggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => handleSuggestionClick(suggestion)}
                    className="w-full px-4 py-2 text-left hover:bg-blue-50 hover:text-[#3B82F6] flex items-center gap-2 transition-colors duration-200 first:rounded-t-lg last:rounded-b-lg"
                  >
                    <Search className="w-4 h-4 text-gray-400" />
                    <span className="text-sm">{suggestion}</span>
                  </button>
                ))
              ) : query.trim() && (
                <div className="px-4 py-6 text-center">
                  <div className="text-gray-400 mb-2">
                    <svg className="w-8 h-8 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                  <p className="text-sm text-gray-600">暂无搜索建议</p>
                  <p className="text-xs text-gray-500 mt-1">按回车键直接搜索</p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* 搜索按钮 */}
        <button
          onClick={() => handleSearch()}
          disabled={isLoading}
          className={`px-4 bg-[#3B82F6] text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 flex items-center gap-2 transition-colors duration-200 ${
            variant === 'hero' ? 'py-4' : 'py-2'
          }`}
        >
          {isLoading ? (
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            <Search className="w-4 h-4" />
          )}
          {variant !== 'compact' && '搜索'}
        </button>

        {/* 筛选按钮 */}
        {showFilters && (
          <button
            onClick={() => setShowFilterPanel(!showFilterPanel)}
            className={`px-4 border rounded-lg flex items-center gap-2 transition-colors duration-200 ${
              variant === 'hero' ? 'py-4' : 'py-2'
            } ${
              showFilterPanel ? 'bg-blue-50 border-[#3B82F6] text-[#3B82F6]' : 'border-gray-300 text-gray-700 hover:bg-gray-50'
            }`}
          >
            <Filter className="w-4 h-4" />
            {variant !== 'compact' && '筛选'}
          </button>
        )}
      </div>

      {/* 高级筛选面板 */}
      {showFilters && showFilterPanel && (
        <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-medium text-gray-900">高级筛选</h3>
            <button
              onClick={() => setShowFilterPanel(false)}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* 分类筛选 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">分类</label>
              <select
                value={filters.category}
                onChange={(e) => setFilters(prev => ({ ...prev, category: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent transition-all duration-200"
              >
                <option value="">所有分类</option>
                {propCategories.map(category => (
                  <option key={category.slug} value={category.slug}>{category.name}</option>
                ))}
              </select>
            </div>

            {/* 标签筛选 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">标签</label>
              <select
                value={filters.tag}
                onChange={(e) => setFilters(prev => ({ ...prev, tag: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent transition-all duration-200"
              >
                <option value="">所有标签</option>
                {propTags.map(tag => (
                  <option key={tag.slug} value={tag.slug}>{tag.name}</option>
                ))}
              </select>
            </div>

            {/* 作者筛选 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                作者
              </label>
              <input
                 type="text"
                 value={filters.author}
                 onChange={(e) => setFilters(prev => ({ ...prev, author: e.target.value }))}
                 placeholder="输入作者名称"
                 className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent transition-all duration-200"
               />
            </div>

            {/* 精选文章 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                文章类型
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={filters.featured}
                  onChange={(e) => setFilters(prev => ({ ...prev, featured: e.target.checked }))}
                  className="rounded border-gray-300 text-[#3B82F6] focus:ring-[#3B82F6]"
                />
                <span className="text-sm text-gray-700 flex items-center gap-1">
                  <Sparkles className="w-4 h-4" />
                  仅显示精选文章
                </span>
              </label>
            </div>

            {/* 日期范围 */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Calendar className="w-4 h-4 inline mr-1" />
                发布日期
              </label>
              <div className="flex gap-2">
                <input
                  type="date"
                  value={filters.dateRange?.start || ''}
                  onChange={(e) => setFilters(prev => ({
                    ...prev,
                    dateRange: { ...prev.dateRange, start: e.target.value || undefined }
                  }))}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent transition-all duration-200"
                  placeholder="开始日期"
                />
                <span className="text-gray-500 self-center">至</span>
                <input
                  type="date"
                  value={filters.dateRange?.end || ''}
                  onChange={(e) => setFilters(prev => ({
                    ...prev,
                    dateRange: { ...prev.dateRange, end: e.target.value || undefined }
                  }))}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent transition-all duration-200"
                  placeholder="结束日期"
                />
              </div>
            </div>
          </div>

          {/* 已选标签 */}
          {filters.tags && filters.tags.length > 0 && (
            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                已选标签
              </label>
              <div className="flex flex-wrap gap-2">
                {filters.tags.map(tag => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm"
                  >
                    <Tag className="w-3 h-3" />
                    {tag}
                    <button
                      onClick={() => {
                        const newTags = filters.tags?.filter(t => t !== tag) || [];
                        setFilters(prev => ({ ...prev, tags: newTags }));
                      }}
                      className="ml-1 hover:text-blue-600"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* 应用筛选按钮 */}
          <div className="mt-4 flex justify-end">
            <button
              onClick={() => handleSearch()}
              className="bg-[#3B82F6] text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200"
            >
              应用筛选
            </button>
          </div>
        </div>
      )}
    </div>
  );
}