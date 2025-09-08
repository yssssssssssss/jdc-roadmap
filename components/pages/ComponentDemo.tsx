'use client'

import React, { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Component from '@/components/ui/image-mask'
import ImageCompareSlider from '@/components/ui/image-compare-slider'
import Loader from '@/components/ui/loader'
import { BlogPost } from '@/lib/types/blog'
import { getAllHomepageComponents } from '@/data/homepage'

const ComponentDemo = () => {
  const [activeTab, setActiveTab] = useState('components')
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([])
  const [blogLoading, setBlogLoading] = useState(false)
  const router = useRouter()
  const searchParams = useSearchParams()
  const homepageComponents = getAllHomepageComponents()

  useEffect(() => {
    const tab = searchParams.get('tab')
    if (tab && ['gallery', 'components', 'demos'].includes(tab)) {
      setActiveTab(tab)
    }
  }, [searchParams])

  // 加载博客数据
  useEffect(() => {
    const loadBlogPosts = async () => {
      if (activeTab === 'demos') {
        setBlogLoading(true)
        try {
          const response = await fetch('/api/blog?limit=6')
          if (response.ok) {
            const data = await response.json()
            setBlogPosts(data.posts || [])
          } else {
            setBlogPosts([])
          }
        } catch (error) {
          console.error('Failed to load blog posts:', error)
          setBlogPosts([])
        } finally {
          setBlogLoading(false)
        }
      }
    }

    loadBlogPosts()
  }, [activeTab])

  const handleSliderClick = (sliderId: string) => {
    router.push(`/components/${sliderId}`)
  }

  const tabs = [
    { id: 'components', label: '工作流' },
    { id: 'gallery', label: '效果案例' },
    { id: 'demos', label: '文章合集' }
  ]

  const renderContent = () => {
    switch (activeTab) {
      case 'gallery':
        return (
          <div className='max-w-7xl mx-auto p-4 sm:p-6 lg:p-8'>
            <div className='bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm'>
              <Component />
            </div>
          </div>
        )
      case 'components':
        return (
          <div className='p-4 sm:p-6 lg:p-8'>
            <div className='text-center mb-8'>
              <h3 className='text-2xl font-bold mb-4'>工作流合集</h3>
              {/* <p className='text-gray-600 dark:text-gray-400'>拖动滑块查看前后对比效果</p> */}
            </div>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-6 p-6'>
              {homepageComponents.map((component) => (
                <div key={component.id} className='relative group bg-gray-50 dark:bg-gray-700 rounded-lg p-4 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors duration-200'>
                  <div className='mb-4'>
                    <ImageCompareSlider
                      beforeImage={component.beforeImage}
                      afterImage={component.afterImage}
                      beforeLabel={component.beforeLabel}
                      afterLabel={component.afterLabel}
                    />
                  </div>
                  <div className='text-center'>
                    <h4 className='text-lg font-semibold text-gray-900 dark:text-white mb-2'>
                      {component.title}
                    </h4>
                  </div>
                  <button 
                    onClick={() => handleSliderClick(component.id)}
                    className='absolute top-4 right-4 bg-[#3B82F6] hover:bg-[#2563EB] text-white px-3 py-1 rounded-lg text-sm opacity-0 group-hover:opacity-100 transition-all duration-200'
                  >
                    查看详情
                  </button>
                </div>
              ))}
            </div>
          </div>
        )
      case 'demos':
        return (
          <div className='p-4 sm:p-6 lg:p-8'>
            <div className='text-center mb-8'>
              <h3 className='text-2xl font-bold mb-4'>文章合集</h3>
              <p className='text-gray-600 dark:text-gray-400'>探索我们的实际应用案例和功能演示</p>
            </div>
            {/* <div className="space-y-8">
              {/* 博客系统演示 */}
              {/* <div className="bg-white rounded-xl shadow-lg overflow-hidden"> */}
                {/* <div className="p-6 border-b border-slate-200"> */}
                  {/* <div className="flex items-center gap-4"> } */}
                    {/* <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center"> */}
                      {/* <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                      </svg> */}
                    {/* </div> */}
                    {/* <div> */}
                      {/* <h3 className="text-xl font-bold text-slate-900">博客系统演示</h3>
                      <p className="text-slate-600 text-sm">完整的博客内容管理和展示系统</p> */}
                    {/* </div> */}
                  {/* </div> */}
                {/* </div> */}
                
                <div className="p-6">
                  {blogLoading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {Array.from({ length: 6 }).map((_, i) => (
                        <div key={i} className="bg-slate-100 rounded-lg animate-pulse">
                          <div className="aspect-video bg-slate-200 rounded-t-lg"></div>
                          <div className="p-4 space-y-3">
                            <div className="h-4 bg-slate-200 rounded w-3/4"></div>
                            <div className="h-3 bg-slate-200 rounded w-full"></div>
                            <div className="h-3 bg-slate-200 rounded w-2/3"></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : blogPosts.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {blogPosts.map((post) => (
                        <div key={post.slug} className="bg-slate-50 rounded-lg overflow-hidden hover:shadow-md transition-all duration-300 hover:-translate-y-1 relative group">
                          {post.coverImage && (
                            <div className="aspect-video bg-gradient-to-r from-blue-600 to-indigo-600 relative">
                              <img
                                src={post.coverImage}
                                alt={post.title}
                                className="w-full h-full object-cover"
                              />
                            </div>
                          )}
                          <div className="p-4">
                            <div className="flex items-center gap-2 mb-2">
                              {post.category && (
                                <span className="bg-blue-50 text-blue-600 px-2 py-1 rounded text-xs font-medium">
                                  {post.category}
                                </span>
                              )}
                              <span className="text-slate-500 text-xs">
                                {new Date(post.publishedAt).toLocaleDateString('zh-CN')}
                              </span>
                            </div>
                            <h4 className="text-lg font-semibold text-slate-900 mb-2 line-clamp-2">
                              {post.title}
                            </h4>
                            <p className="text-slate-600 text-sm mb-3 line-clamp-2">
                              {post.excerpt}
                            </p>
                            <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
                              <span>{post.author}</span>
                              <span>{typeof post.readingTime === 'object' ? post.readingTime.text : `${post.readingTime}分钟阅读`}</span>
                            </div>
                            <button
                              onClick={() => router.push(`/blog/${post.slug}`)}
                              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center justify-center gap-2"
                            >
                              阅读文章
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                              </svg>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                      </div>
                      <p className="text-slate-500">暂无博客文章</p>
                    </div>
                  )}
                  
                  <div className="mt-6 pt-4 border-t border-slate-200 text-center">
                    <a
                      href="/blog"
                      className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium text-sm transition-colors duration-200"
                    >
                      查看完整博客系统
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            // </div>
          // </div>
        )
      default:
        return <Component />
    }
  }

  return (
    <div className='min-h-screen bg-gray-50 dark:bg-gray-900'>
      {/* 英雄区域 - 黑色背景 */}
      <div className='h-[400px] bg-black w-full flex flex-col items-center justify-center'>
        <Loader />
      </div>

      {/* 导航栏 */}
      <div className='bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-10'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <nav className='flex space-x-8'>
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors duration-200 ${
                  activeTab === tab.id
                    ? 'border-[#3B82F6] text-[#3B82F6] dark:text-[#3B82F6]'
                    : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300 hover:border-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* 内容容器 */}
      <div className='max-w-7xl mx-auto p-4 sm:p-6 lg:p-8'>
        <div className='bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm'>
          {renderContent()}
        </div>
      </div>
    </div>
  )
}

export default ComponentDemo