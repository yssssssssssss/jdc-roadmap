'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { Tag, Hash, X, Filter, Shuffle } from 'lucide-react';
// import { ContentManager } from '@/lib/services/content-manager';
import { Tag as TagType } from '@/lib/types/content';

interface TagCloudProps {
  variant?: 'cloud' | 'list' | 'compact';
  maxTags?: number;
  showCounts?: boolean;
  allowMultiSelect?: boolean;
  selectedTags?: string[];
  onTagSelect?: (tags: string[]) => void;
  className?: string;
  minFontSize?: number;
  maxFontSize?: number;
  category?: string;
  tags?: TagType[];
}

export default function TagCloud({
  variant = 'cloud',
  maxTags = 50,
  showCounts = true,
  allowMultiSelect = false,
  selectedTags: propSelectedTags = [],
  onTagSelect,
  minFontSize = 12,
  maxFontSize = 24,
  className = '',
  tags: propTags = []
}: TagCloudProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [selectedTags, setSelectedTags] = useState<string[]>(propSelectedTags);
  const [showAllTags, setShowAllTags] = useState(false);
  const [shuffledTags, setShuffledTags] = useState<TagType[]>([]);

  // 从URL获取当前选中的标签
  useEffect(() => {
    const urlTags = searchParams.get('tags')?.split(',').filter(Boolean) || [];
    setSelectedTags(urlTags);
  }, [searchParams]);

  // 设置标签数据
  useEffect(() => {
    if (propTags.length > 0) {
      setShuffledTags([...propTags].sort(() => Math.random() - 0.5));
    }
  }, [propTags]);

  const handleTagClick = (tagName: string) => {
    if (allowMultiSelect) {
      const newSelectedTags = selectedTags.includes(tagName)
        ? selectedTags.filter(t => t !== tagName)
        : [...selectedTags, tagName];
      
      setSelectedTags(newSelectedTags);
      
      if (onTagSelect) {
        onTagSelect(newSelectedTags);
      }
    } else {
      setSelectedTags([tagName]);
      
      if (onTagSelect) {
        onTagSelect([tagName]);
      }
    }
  };

  const clearSelectedTags = () => {
    setSelectedTags([]);
    if (onTagSelect) {
      onTagSelect([]);
    }
  };

  const shuffleTags = () => {
    const shuffled = [...shuffledTags].sort(() => Math.random() - 0.5);
    setShuffledTags(shuffled);
  };

  const getTagFontSize = (count: number, maxCount: number, minCount: number) => {
    if (maxCount === minCount) return minFontSize;
    
    const ratio = (count - minCount) / (maxCount - minCount);
    return minFontSize + (maxFontSize - minFontSize) * ratio;
  };

  const getTagColor = (count: number, maxCount: number) => {
    const intensity = Math.min(count / maxCount, 1);
    const opacity = 0.3 + intensity * 0.7;
    
    return {
      backgroundColor: `rgba(59, 130, 246, ${opacity})`,
      color: intensity > 0.6 ? 'white' : '#1f2937',
    };
  };

  if (propTags.length === 0) {
    return <TagCloudSkeleton variant={variant} />;
  }

  const tagsToDisplay = shuffledTags.length > 0 ? shuffledTags : propTags;
  const displayTags = showAllTags ? tagsToDisplay : tagsToDisplay.slice(0, maxTags);
  const maxCount = Math.max(...tagsToDisplay.map(t => t.count));
  const minCount = Math.min(...tagsToDisplay.map(t => t.count));

  // 标签云样式
  if (variant === 'cloud') {
    return (
      <div className={`bg-white rounded-lg shadow-sm border border-gray-200 ${className}`}>
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-gray-900 flex items-center gap-2">
              <Hash className="w-5 h-5" />
              标签云
            </h3>
            <div className="flex items-center gap-2">
              {selectedTags.length > 0 && (
                <button
                  onClick={clearSelectedTags}
                  className="text-xs text-gray-500 hover:text-gray-700 flex items-center gap-1"
                >
                  <X className="w-3 h-3" />
                  清除
                </button>
              )}
              <button
                onClick={shuffleTags}
                className="text-xs text-gray-500 hover:text-gray-700 flex items-center gap-1"
                title="随机排序"
              >
                <Shuffle className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
        
        <div className="p-4">
          {/* 已选标签 */}
          {selectedTags.length > 0 && (
            <div className="mb-4">
              <div className="text-xs text-gray-500 mb-2">已选择:</div>
              <div className="flex flex-wrap gap-2">
                {selectedTags.map(tagName => {
                  const tag = propTags.find(t => t.name === tagName);
                  return (
                    <span
                      key={tagName}
                      className="inline-flex items-center gap-1 bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm"
                    >
                      <Tag className="w-3 h-3" />
                      {tagName}
                      {showCounts && tag && (
                        <span className="text-xs">({tag.count})</span>
                      )}
                      <button
                        onClick={() => handleTagClick(tagName)}
                        className="ml-1 hover:text-blue-600"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  );
                })}
              </div>
            </div>
          )}
          
          {/* 标签云 */}
          <div className="flex flex-wrap gap-2 items-center justify-center">
            {displayTags.map((tag) => {
              const isSelected = selectedTags.includes(tag.name);
              const fontSize = getTagFontSize(tag.count, maxCount, minCount);
              const tagStyle = getTagColor(tag.count, maxCount);
              
              return (
                <button
                  key={tag.name}
                  onClick={() => handleTagClick(tag.name)}
                  className={`inline-block px-3 py-1 rounded-lg transition-all duration-200 hover:scale-105 ${
                    isSelected
                      ? 'ring-2 ring-blue-500 ring-offset-1'
                      : 'hover:shadow-md'
                  }`}
                  style={{
                    fontSize: `${fontSize}px`,
                    backgroundColor: isSelected ? '#3b82f6' : tagStyle.backgroundColor,
                    color: isSelected ? 'white' : tagStyle.color,
                  }}
                  title={`${tag.name} (${tag.count} 篇文章)`}
                >
                  {tag.name}
                  {showCounts && (
                    <span className="ml-1 text-xs opacity-75">
                      {tag.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          
          {/* 显示更多按钮 */}
          {tagsToDisplay.length > maxTags && (
            <div className="text-center mt-4">
              <button
                onClick={() => setShowAllTags(!showAllTags)}
                className="text-sm text-blue-600 hover:text-blue-800 font-medium transition-colors duration-200"
              >
                {showAllTags ? '收起' : `显示全部 ${tagsToDisplay.length} 个标签`}
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // 列表样式
  if (variant === 'list') {
    return (
      <div className={`bg-white rounded-lg shadow-sm border border-gray-200 ${className}`}>
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-gray-900 flex items-center gap-2">
              <Tag className="w-5 h-5" />
              热门标签
            </h3>
            {selectedTags.length > 0 && (
              <button
                onClick={clearSelectedTags}
                className="text-xs text-gray-500 hover:text-gray-700 flex items-center gap-1"
              >
                <X className="w-3 h-3" />
                清除选择
              </button>
            )}
          </div>
        </div>
        
        <div className="p-2">
          {displayTags.map((tag) => {
            const isSelected = selectedTags.includes(tag.name);
            
            return (
              <button
                key={tag.name}
                onClick={() => handleTagClick(tag.name)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors duration-200 ${
                  isSelected
                    ? 'bg-blue-50 text-blue-700 font-medium'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <span className="flex items-center gap-2">
                  <Tag className="w-4 h-4" />
                  {tag.name}
                </span>
                {showCounts && (
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                    {tag.count}
                  </span>
                )}
              </button>
            );
          })}
          
          {propTags.length > maxTags && (
            <button
              onClick={() => setShowAllTags(!showAllTags)}
              className="w-full px-3 py-2 text-sm text-blue-600 hover:text-blue-800 font-medium text-center transition-colors duration-200"
            >
              {showAllTags ? '收起' : `查看全部 ${propTags.length} 个标签`}
            </button>
          )}
        </div>
      </div>
    );
  }

  // 紧凑样式
  if (variant === 'compact') {
    return (
      <div className={`flex flex-wrap gap-2 ${className}`}>
        {displayTags.map((tag) => {
          const isSelected = selectedTags.includes(tag.name);
          
          return (
            <button
              key={tag.name}
              onClick={() => handleTagClick(tag.name)}
              className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs transition-colors duration-200 ${
                isSelected
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Tag className="w-3 h-3" />
              {tag.name}
              {showCounts && (
                <span className="ml-1">({tag.count})</span>
              )}
            </button>
          );
        })}
        
        {propTags.length > maxTags && !showAllTags && (
          <button
            onClick={() => setShowAllTags(true)}
            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs bg-gray-200 text-gray-600 hover:bg-gray-300 transition-colors duration-200"
          >
            <Filter className="w-3 h-3" />
            +{propTags.length - maxTags}
          </button>
        )}
      </div>
    );
  }

  return null;
}

// 骨架屏组件
export function TagCloudSkeleton({ variant = 'cloud' }: { variant?: 'cloud' | 'list' | 'compact' }) {
  if (variant === 'cloud') {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-4 border-b border-gray-200">
          <div className="h-5 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded-lg animate-pulse w-20 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30 animate-shimmer" />
          </div>
        </div>
        <div className="p-4">
          <div className="flex flex-wrap gap-2 items-center justify-center">
            {[...Array(15)].map((_, i) => {
              const width = 60 + Math.random() * 40;
              const height = 20 + Math.random() * 10;
              return (
                <div
                  key={i}
                  className="bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded-full animate-pulse relative overflow-hidden"
                  style={{
                    width: `${width}px`,
                    height: `${height}px`,
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30 animate-shimmer" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'list') {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-4 border-b border-gray-200">
          <div className="h-5 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded-lg animate-pulse w-20 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30 animate-shimmer" />
          </div>
        </div>
        <div className="p-2 space-y-2">
          {[...Array(8)].map((_, i) => (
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

  if (variant === 'compact') {
    return (
      <div className="flex flex-wrap gap-2">
        {[...Array(10)].map((_, i) => {
          const width = 40 + Math.random() * 30;
          return (
            <div
              key={i}
              className="h-6 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded-full animate-pulse relative overflow-hidden"
              style={{ width: `${width}px` }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30 animate-shimmer" />
            </div>
          );
        })}
      </div>
    );
  }

  return null;
}