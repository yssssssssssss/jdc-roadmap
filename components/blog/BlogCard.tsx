import Link from 'next/link';
import Image from 'next/image';
import { Calendar, Clock, User, Tag, Eye } from 'lucide-react';
import { BlogPost } from '@/lib/types/content';

interface BlogCardProps {
  post: BlogPost;
  variant?: 'default' | 'featured' | 'compact';
  showExcerpt?: boolean;
  showAuthor?: boolean;
  showReadingTime?: boolean;
  showTags?: boolean;
  className?: string;
}

export function BlogCard({
  post,
  variant = 'default',
  showExcerpt = true,
  showAuthor = true,
  showReadingTime = true,
  showTags = true,
  className = '',
}: BlogCardProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const cardClasses = {
    default: 'bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden transform hover:-translate-y-1',
    featured: 'bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-blue-100 transform hover:-translate-y-2',
    compact: 'bg-white rounded-lg shadow-sm hover:shadow-lg transition-all duration-200 overflow-hidden transform hover:-translate-y-0.5',
  };

  const imageHeight = {
    default: 'aspect-[16/9]',
    featured: 'aspect-[16/9]',
    compact: 'aspect-[16/9]',
  };

  return (
    <article className={`${cardClasses[variant]} ${className}`}>
      {/* 封面图片 */}
      {post.coverImage && (
        <div className={`relative ${imageHeight[variant]} overflow-hidden`}>
          <Link href={`/blog/${post.slug}`}>
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              className="object-cover hover:scale-105 transition-transform duration-300"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </Link>
          {post.featured && (
            <div className="absolute top-4 left-4">
              <span className="bg-yellow-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                精选
              </span>
            </div>
          )}
          {post.category && (
            <div className="absolute top-4 right-4">
              <Link
                href={`/blog/category/${post.category}`}
                className="bg-black bg-opacity-70 text-white px-2 py-1 rounded text-xs hover:bg-opacity-90 transition-colors"
              >
                {post.category}
              </Link>
            </div>
          )}
        </div>
      )}

      {/* 内容区域 */}
      <div className={variant === 'featured' ? 'p-6' : variant === 'compact' ? 'p-4' : 'p-5'}>
        {/* 标题 */}
        <h2 className={`font-bold text-gray-900 mb-2 line-clamp-2 hover:text-[#3B82F6] transition-colors ${
          variant === 'featured' ? 'text-xl' : variant === 'compact' ? 'text-base' : 'text-lg'
        }`}>
          <Link href={`/blog/${post.slug}`}>
            {post.title}
          </Link>
        </h2>

        {/* 摘要 */}
        {showExcerpt && post.excerpt && variant !== 'compact' && (
          <p className="text-gray-600 mb-4 line-clamp-3 text-sm leading-relaxed">
            {post.excerpt}
          </p>
        )}

        {/* 标签 */}
        {showTags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {post.tags.slice(0, variant === 'compact' ? 2 : 3).map((tag) => (
              <Link
                key={tag}
                href={`/blog/tag/${tag}`}
                className="inline-flex items-center gap-1 bg-gray-100 hover:bg-gray-200 text-gray-700 px-2 py-1 rounded-full text-xs transition-colors"
              >
                <Tag className="w-3 h-3" />
                {tag}
              </Link>
            ))}
            {post.tags.length > (variant === 'compact' ? 2 : 3) && (
              <span className="text-gray-500 text-xs">
                +{post.tags.length - (variant === 'compact' ? 2 : 3)}
              </span>
            )}
          </div>
        )}

        {/* 元信息 */}
        <div className="flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center gap-4">
            {/* 发布日期 */}
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              <time dateTime={post.createdAt}>
                {formatDate(post.createdAt)}
              </time>
            </div>

            {/* 作者 */}
            {showAuthor && (
              <div className="flex items-center gap-1">
                <User className="w-4 h-4" />
                <span>{post.author}</span>
              </div>
            )}

            {/* 阅读时间 */}
            {showReadingTime && post.readingTime && (
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>{post.readingTime.text}</span>
              </div>
            )}
          </div>

          {/* 阅读更多 */}
          <Link
            href={`/blog/${post.slug}`}
            className="text-[#3B82F6] hover:text-blue-800 font-medium transition-colors flex items-center gap-1"
          >
            <Eye className="w-4 h-4" />
            阅读
          </Link>
        </div>
      </div>
    </article>
  );
}

// 骨架屏组件
export function BlogCardSkeleton({ variant = 'default' }: { variant?: 'default' | 'featured' | 'compact' }) {
  const cardClasses = {
    default: 'bg-white rounded-lg shadow-md overflow-hidden',
    featured: 'bg-white rounded-lg shadow-lg overflow-hidden border border-gray-100',
    compact: 'bg-white rounded-lg shadow-sm overflow-hidden',
  };

  const imageHeight = {
    default: 'aspect-[16/9]',
    featured: 'aspect-[16/9]',
    compact: 'aspect-[16/9]',
  };

  return (
    <div className={cardClasses[variant]}>
      {/* 图片骨架 */}
      <div className={`${imageHeight[variant]} bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 animate-pulse relative overflow-hidden`}>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30 animate-shimmer" />
      </div>
      
      {/* 内容骨架 */}
      <div className={variant === 'featured' ? 'p-6' : variant === 'compact' ? 'p-4' : 'p-5'}>
        {/* 标题骨架 */}
        <div className="space-y-2 mb-4">
          <div className="h-5 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded-lg animate-pulse relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30 animate-shimmer" />
          </div>
          <div className="h-5 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded-lg animate-pulse w-3/4 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30 animate-shimmer" />
          </div>
        </div>
        
        {/* 摘要骨架 */}
        {variant !== 'compact' && (
          <div className="space-y-2 mb-4">
            <div className="h-4 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded-lg animate-pulse relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30 animate-shimmer" />
            </div>
            <div className="h-4 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded-lg animate-pulse w-5/6 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30 animate-shimmer" />
            </div>
            <div className="h-4 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded-lg animate-pulse w-2/3 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30 animate-shimmer" />
            </div>
          </div>
        )}
        
        {/* 标签骨架 */}
        <div className="flex gap-2 mb-4">
          <div className="h-6 w-16 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded-full animate-pulse relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30 animate-shimmer" />
          </div>
          <div className="h-6 w-20 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded-full animate-pulse relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30 animate-shimmer" />
          </div>
          <div className="h-6 w-14 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded-full animate-pulse relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30 animate-shimmer" />
          </div>
        </div>
        
        {/* 元信息骨架 */}
        <div className="flex justify-between">
          <div className="flex gap-4">
            <div className="h-4 w-20 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded-lg animate-pulse relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30 animate-shimmer" />
            </div>
            <div className="h-4 w-16 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded-lg animate-pulse relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30 animate-shimmer" />
            </div>
            <div className="h-4 w-18 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded-lg animate-pulse relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30 animate-shimmer" />
            </div>
          </div>
          <div className="h-4 w-12 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded-lg animate-pulse relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30 animate-shimmer" />
          </div>
        </div>
      </div>
    </div>
  );
}

// 默认导出
export default BlogCard;