'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Calendar, Clock, User, Tag, Share2, BookOpen, ChevronUp, Eye, Heart, MessageCircle } from 'lucide-react';
import { BlogPost as BlogPostType } from '@/lib/types/content';
import { ContentManagerClient } from '@/lib/services/content-manager-client';

interface BlogPostProps {
  post: BlogPostType;
  showRelated?: boolean;
  showComments?: boolean;
  showSocialShare?: boolean;
  showTableOfContents?: boolean;
  className?: string;
}

interface TableOfContentsItem {
  id: string;
  text: string;
  level: number;
}

export function BlogPost({
  post,
  showRelated = true,
  showComments = false,
  showSocialShare = true,
  showTableOfContents = true,
  className = '',
}: BlogPostProps) {
  const [htmlContent, setHtmlContent] = useState<string>('');
  const [tableOfContents, setTableOfContents] = useState<TableOfContentsItem[]>([]);
  const [relatedPosts, setRelatedPosts] = useState<BlogPostType[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeHeading, setActiveHeading] = useState<string>('');
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(post.likes || 0);
  const [viewCount, setViewCount] = useState(post.views || 0);

  useEffect(() => {
    const processContent = async () => {
      try {
        const contentManagerClient = new ContentManagerClient();
        
        // 获取完整的文章数据（包含HTML内容和目录）
        const blogPostResponse = await contentManagerClient.getBlogPostBySlug(post.slug);
        
        if (blogPostResponse) {
          setHtmlContent(blogPostResponse.post.htmlContent);
          
          if (showTableOfContents) {
            setTableOfContents(blogPostResponse.post.tableOfContents);
          }
          
          if (showRelated) {
            setRelatedPosts(blogPostResponse.relatedPosts);
          }
        }
        
        // 增加浏览量
        await incrementViewCount();
      } catch (error) {
        console.error('Failed to process blog post:', error);
      } finally {
        setLoading(false);
      }
    };

    processContent();
  }, [post, showTableOfContents, showRelated]);

  // 监听滚动，更新活跃标题和返回顶部按钮
  useEffect(() => {
    const handleScroll = () => {
      // 显示/隐藏返回顶部按钮
      setShowBackToTop(window.scrollY > 300);
      
      // 更新活跃标题
      if (tableOfContents.length > 0) {
        const headings = tableOfContents.map(item => {
          const element = document.getElementById(item.id);
          if (element) {
            const rect = element.getBoundingClientRect();
            return {
              id: item.id,
              offsetTop: rect.top + window.scrollY,
              isVisible: rect.top <= 100 && rect.bottom >= 0,
            };
          }
          return null;
        }).filter(Boolean);
        
        const visibleHeading = headings.find(h => h?.isVisible);
        if (visibleHeading) {
          setActiveHeading(visibleHeading.id);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [tableOfContents]);

  const incrementViewCount = async () => {
    try {
      const contentManagerClient = new ContentManagerClient();
      await contentManagerClient.incrementViewCount(post.slug);
      setViewCount(prev => prev + 1);
    } catch (error) {
      console.error('Failed to increment view count:', error);
    }
  };

  const handleLike = async () => {
    try {
      const contentManagerClient = new ContentManagerClient();
      const result = await contentManagerClient.toggleLike(post.slug);
      setIsLiked(result.liked);
      setLikeCount(result.count);
    } catch (error) {
      console.error('Failed to like post:', error);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToHeading = (headingId: string) => {
    const element = document.getElementById(headingId);
    if (element) {
      const offsetTop = element.offsetTop - 80; // 考虑固定导航栏高度
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    }
  };

  const sharePost = (platform: string) => {
    const url = window.location.href;
    const title = post.title;
    const text = post.excerpt || post.title;
    
    let shareUrl = '';
    
    switch (platform) {
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`;
        break;
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
        break;
      case 'linkedin':
        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
        break;
      case 'copy':
        navigator.clipboard.writeText(url);
        // 这里可以显示复制成功的提示
        return;
    }
    
    if (shareUrl) {
      window.open(shareUrl, '_blank', 'width=600,height=400');
    }
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (loading) {
    return (
      <div className={`animate-pulse ${className}`}>
        <div className="h-8 bg-gray-200 rounded mb-4"></div>
        <div className="h-4 bg-gray-200 rounded mb-2"></div>
        <div className="h-4 bg-gray-200 rounded mb-8 w-3/4"></div>
        <div className="space-y-4">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="h-4 bg-gray-200 rounded"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <article className={`max-w-none ${className}`}>
      {/* 文章头部 */}
      <header className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
          {post.title}
        </h1>
        
        {post.excerpt && (
          <p className="text-xl text-gray-300 mb-6 leading-relaxed">
            {post.excerpt}
          </p>
        )}
        
        {/* 文章元信息 */}
        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400 mb-6">
          <div className="flex items-center gap-1">
            <User className="w-4 h-4" />
            <span>{post.author}</span>
          </div>
          
          <div className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            <time dateTime={post.createdAt}>
              {formatDate(post.createdAt)}
            </time>
          </div>
          
          {post.readingTime && (
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{typeof post.readingTime === 'object' ? post.readingTime.text : `${post.readingTime}分钟阅读`}</span>
            </div>
          )}
          
          <div className="flex items-center gap-1">
            <Eye className="w-4 h-4" />
            <span>{viewCount} 次浏览</span>
          </div>
          
          {post.category && (
            <Link
              href={`/blog/category/${post.category}`}
              className="flex items-center gap-1 text-blue-600 hover:text-blue-800"
            >
              <BookOpen className="w-4 h-4" />
              <span>{post.category}</span>
            </Link>
          )}
        </div>
        
        {/* 标签 */}
        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {post.tags.map((tag) => (
              <Link
                key={tag}
                href={`/blog/tag/${tag}`}
                className="inline-flex items-center gap-1 px-3 py-1 text-sm bg-gray-700 text-gray-200 rounded-full hover:bg-gray-600 transition-colors"
              >
                <Tag className="w-3 h-3" />
                {tag}
              </Link>
            ))}
          </div>
        )}
        
        {/* 社交分享 */}
        {showSocialShare && (
          <div className="flex items-center gap-4 pt-4 border-t border-gray-700">
            <span className="text-sm text-gray-400">分享到：</span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => sharePost('twitter')}
                className="p-2 text-gray-400 hover:text-blue-400 transition-colors"
                title="分享到Twitter"
              >
                <Share2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => sharePost('facebook')}
                className="p-2 text-gray-400 hover:text-blue-400 transition-colors"
                title="分享到Facebook"
              >
                <Share2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => sharePost('linkedin')}
                className="p-2 text-gray-400 hover:text-blue-400 transition-colors"
                title="分享到LinkedIn"
              >
                <Share2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => sharePost('copy')}
                className="p-2 text-gray-400 hover:text-white transition-colors"
                title="复制链接"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>
            
            <div className="ml-auto flex items-center gap-2">
              <button
                onClick={handleLike}
                className={`flex items-center gap-1 px-3 py-1 rounded-full text-sm transition-colors ${
                  isLiked
                    ? 'bg-red-900 text-red-400'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
                <span>{likeCount}</span>
              </button>
            </div>
          </div>
        )}
      </header>
      
      <div className="flex gap-8">
        {/* 主要内容 */}
        <div className="flex-1 min-w-0">
          {/* 文章内容 */}
          <div 
            className="prose prose-lg max-w-none prose-headings:text-white prose-p:text-white prose-a:text-blue-400 prose-strong:text-white prose-code:text-pink-400 prose-code:bg-gray-800 prose-code:px-2 prose-code:py-1 prose-code:rounded prose-pre:bg-gray-800 prose-pre:text-gray-100 prose-blockquote:text-gray-300 prose-blockquote:border-gray-600 prose-li:text-white prose-ol:text-white prose-ul:text-white"
            dangerouslySetInnerHTML={{ __html: htmlContent }}
          />
          
          {/* 文章底部操作 */}
          <div className="mt-12 pt-8 border-t border-gray-700">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button
                  onClick={handleLike}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isLiked
                      ? 'bg-red-900 text-red-400'
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
                  <span>{isLiked ? '已点赞' : '点赞'} ({likeCount})</span>
                </button>
                
                {showComments && (
                  <button className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-gray-700 text-gray-300 hover:bg-gray-600 transition-colors">
                    <MessageCircle className="w-5 h-5" />
                    <span>评论</span>
                  </button>
                )}
              </div>
              
              {showSocialShare && (
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-400">分享：</span>
                  <button
                    onClick={() => sharePost('twitter')}
                    className="p-2 text-gray-400 hover:text-blue-400 transition-colors"
                  >
                    <Share2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => sharePost('copy')}
                    className="p-2 text-gray-400 hover:text-white transition-colors"
                  >
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
        
        {/* 侧边栏：目录 */}
        {showTableOfContents && tableOfContents.length > 0 && (
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-8">
              <h3 className="text-lg font-semibold text-white mb-4">目录</h3>
              <nav className="space-y-1">
                {tableOfContents.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToHeading(item.id)}
                    className={`block w-full text-left px-3 py-2 text-sm rounded-md transition-colors ${
                      activeHeading === item.id
                        ? 'bg-blue-900 text-blue-400 font-medium'
                        : 'text-gray-400 hover:text-white hover:bg-gray-700'
                    }`}
                    style={{ paddingLeft: `${(item.level - 1) * 12 + 12}px` }}
                  >
                    {item.text}
                  </button>
                ))}
              </nav>
            </div>
          </aside>
        )}
      </div>
      
      {/* 相关文章 */}
      {showRelated && relatedPosts.length > 0 && (
        <section className="mt-16 pt-8 border-t border-gray-700">
          <h2 className="text-2xl font-bold text-white mb-6">相关文章</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedPosts.map((relatedPost) => (
              <Link
                key={relatedPost.slug}
                href={`/blog/${relatedPost.slug}`}
                className="group block p-6 bg-gray-800 border border-gray-700 rounded-lg hover:border-gray-600 hover:shadow-md transition-all"
              >
                <h3 className="text-lg font-semibold text-white group-hover:text-blue-400 mb-2 line-clamp-2">
                  {relatedPost.title}
                </h3>
                {relatedPost.excerpt && (
                  <p className="text-gray-300 text-sm line-clamp-3 mb-3">
                    {relatedPost.excerpt}
                  </p>
                )}
                <div className="flex items-center gap-4 text-xs text-gray-400">
                  <span>{formatDate(relatedPost.createdAt)}</span>
                  {relatedPost.readingTime && (
                    <span>{typeof relatedPost.readingTime === 'object' ? relatedPost.readingTime.text : `${relatedPost.readingTime}分钟阅读`}</span>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
      
      {/* 返回顶部按钮 */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 p-3 bg-gray-700 text-white rounded-full shadow-lg hover:bg-gray-600 transition-colors z-50"
          title="返回顶部"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
      )}
    </article>
  );
}

// 简化版文章组件
export function SimpleBlogPost({
  post,
  className = '',
}: {
  post: BlogPostType;
  className?: string;
}) {
  const [htmlContent, setHtmlContent] = useState<string>('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const processContent = async () => {
      try {
        const markdownParser = new MarkdownParser();
        const html = await markdownParser.toHtml(post.content);
        setHtmlContent(html);
      } catch (error) {
        console.error('Failed to process content:', error);
      } finally {
        setLoading(false);
      }
    };

    processContent();
  }, [post]);

  if (loading) {
    return (
      <div className={`animate-pulse ${className}`}>
        <div className="h-6 bg-gray-200 rounded mb-4"></div>
        <div className="space-y-2">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-4 bg-gray-200 rounded"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <article className={className}>
      <h1 className="text-2xl font-bold text-white mb-4">{post.title}</h1>
      <div 
        className="prose max-w-none prose-headings:text-white prose-p:text-gray-300"
        dangerouslySetInnerHTML={{ __html: htmlContent }}
      />
    </article>
  );
}