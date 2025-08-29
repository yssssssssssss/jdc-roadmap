'use client';
import React from 'react';
import { useParams, useRouter } from 'next/navigation';
import ImageCompareSlider from '@/components/ui/image-compare-slider';
import { componentData, getComponentData } from '@/data/components';

const ComponentDetailPage = () => {
  const params = useParams();
  const router = useRouter();
  const componentId = params.id as string;

  const currentComponent = componentData[componentId];

  if (!currentComponent) {
    return (
      <div className='min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center'>
        <div className='text-center'>
          <h1 className='text-2xl font-bold text-gray-900 dark:text-white mb-4'>组件未找到</h1>
          <button 
            onClick={() => router.push('/?tab=components')}
            className='px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors'
          >
            返回工作流tab
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className='min-h-screen bg-gray-50 dark:bg-gray-900'>
      {/* 导航栏 */}
      <nav className='bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='flex justify-between items-center h-16'>
            <button 
              onClick={() => router.push('/?tab=components')}
              className='flex items-center text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors'
            >
              <svg className='w-5 h-5 mr-2' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M15 19l-7-7 7-7' />
              </svg>
              返回工作流tab
            </button>
            <h1 className='text-lg font-semibold text-gray-900 dark:text-white'></h1>
            <div className='w-20'></div>
          </div>
        </div>
      </nav>

      {/* 主要内容 */}
      <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8'>
        <div className='bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden'>
          {/* 组件展示区域 */}
          <div className='p-6 md:p-8'>
            <div className='flex flex-col md:flex-row md:items-start md:justify-between mb-6'>
              <div className='flex-1'>
                <h1 className='text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2'>
                  {currentComponent.title}
                </h1>
                <span className='inline-block px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-sm font-medium rounded-full'>
                  {currentComponent.category}
                </span>
              </div>
            </div>
            
            <div className='prose prose-gray dark:prose-invert max-w-none'>
              <p className='text-gray-600 dark:text-gray-300 text-lg leading-relaxed'>
                {currentComponent.description}
              </p>
            </div>
            
            {/* 交互式组件展示 */}
            <div className='bg-gray-50 dark:bg-gray-700 rounded-lg p-6 mb-8'>
              <h2 className='text-xl font-semibold text-gray-900 dark:text-white mb-4'>交互式演示</h2>
              <div className='flex justify-center'>
                <ImageCompareSlider
                  beforeImage={currentComponent.beforeImage}
                  afterImage={currentComponent.afterImage}
                  beforeLabel={currentComponent.beforeLabel}
                  afterLabel={currentComponent.afterLabel}
                />
              </div>
            </div>
            
            {/* 视频演示 */}
            {currentComponent.videoUrl && (
              <div className='bg-gray-50 dark:bg-gray-700 rounded-lg p-6 mb-8'>
                <h2 className='text-xl font-semibold text-gray-900 dark:text-white mb-4'>视频演示</h2>
                <div className='flex justify-center'>
                  <video 
                    className='w-full max-w-4xl rounded-lg shadow-lg'
                    controls
                    preload='metadata'
                  >
                    <source src={currentComponent.videoUrl} type='video/mp4' />
                    您的浏览器不支持视频播放。
                  </video>
                </div>
              </div>
            )}
            
            {/* 功能特性 */}
            {/* <div className='mb-8'>
              <h2 className='text-xl font-semibold text-gray-900 dark:text-white mb-4'>功能特性</h2>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                {currentComponent.features.map((feature, index) => (
                  <div key={index} className='flex items-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg'>
                    <svg className='w-5 h-5 text-green-600 dark:text-green-400 mr-3' fill='currentColor' viewBox='0 0 20 20'>
                      <path fillRule='evenodd' d='M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z' clipRule='evenodd' />
                    </svg>
                    <span className='text-gray-800 dark:text-gray-200'>{feature}</span>
                  </div>
                ))}
              </div>
            </div> */}
            
            {/* 使用场景 */}
            <div className='mb-8'>
              <h2 className='text-xl font-semibold text-gray-900 dark:text-white mb-4'>使用场景</h2>
              <div className='bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6'>
                <p className='text-gray-700 dark:text-gray-300 leading-relaxed'>
                  {currentComponent.usage}
                </p>
              </div>
            </div>
            
            {/* 操作按钮 */}
            <div className='flex flex-wrap gap-4'>
              {currentComponent.jsonUrl && (
                <button 
                  onClick={() => {
                    // 下载JSON文件
                    const link = document.createElement('a');
                    link.href = currentComponent.jsonUrl!;
                    link.download = `${componentId}.json`;
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                  }}
                  className='px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-black transition-colors font-medium'
                >
                  下载 JSON
                </button>
              )}
              {currentComponent.redirectUrl && (
                <button 
                  onClick={() => {
                    // 跳转到预设URL
                    window.open(currentComponent.redirectUrl, '_blank');
                  }}
                  className='px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-black transition-colors font-medium'
                >
                  一键直达
                </button>
              )}
            </div>
          </div>
        </div>
        
        {/* 相关组件 */}
        <div className='mt-12'>
          {/* <h2 className='text-xl font-bold text-gray-900 dark:text-white mb-6'>相关组件</h2> */}
          {/* <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'> */}
            {/* {Object.entries(componentData)
              .filter(([id]) => id !== componentId)
              .slice(0, 3)
              .map(([id, data]) => (
                <div 
                  key={id}
                  className='cursor-pointer group bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow'
                  onClick={() => router.push(`/components/${id}`)}
                >
                  <div className='p-4'>
                    <div className='mb-4'>
                      <ImageCompareSlider
                        beforeImage={data.beforeImage}
                        afterImage={data.afterImage}
                        beforeLabel={data.beforeLabel}
                        afterLabel={data.afterLabel}
                      />
                    </div>
                    <h3 className='text-lg font-semibold text-gray-900 dark:text-white mb-2'>
                      {data.title}
                    </h3>
                    <span className='inline-block px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs rounded'>
                      {data.category} */}
                    {/* </span> */}
                  {/* </div> */}
                {/* </div> */}
              {/* )) */}
            {/* } */}
          {/* </div> */}
        </div>
      </div>
    </div>
  );
};

export default ComponentDetailPage;