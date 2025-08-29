'use client';
import React, { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Component from '@/components/ui/image-mask';
import ImageCompareSlider from '@/components/ui/image-compare-slider';
import Loader from '@/components/ui/loader';
import { getAllHomepageComponents } from '@/data/homepage';

const ComponentDemo = () => {
  const [activeTab, setActiveTab] = useState('components');
  const router = useRouter();
  const searchParams = useSearchParams();
  const homepageComponents = getAllHomepageComponents();

  useEffect(() => {
    const tab = searchParams.get('tab');
    if (tab && ['gallery', 'components', 'demos'].includes(tab)) {
      setActiveTab(tab);
    }
  }, [searchParams]);

  const handleSliderClick = (sliderId: string) => {
    router.push(`/components/${sliderId}`);
  };

  const tabs = [
    { id: 'components', label: '工作流' },
    { id: 'gallery', label: '效果案例' },
    { id: 'demos', label: '演示案例' }
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'gallery':
        return (
          <div className='max-w-7xl mx-auto p-4 sm:p-6 lg:p-8'>
            <div className='bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm'>
              <Component />
            </div>
          </div>
        );
      case 'components':
        return (
          <div className='p-4 sm:p-6 lg:p-8'>
            <div className='text-center mb-8'>
              <h3 className='text-2xl font-bold mb-4'>图像对比滑块展示</h3>
              <p className='text-gray-600 dark:text-gray-400'>拖动滑块查看前后对比效果</p>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-6 p-6'>
              {homepageComponents.map((component) => (
                <div key={component.id} className='relative group bg-gray-50 dark:bg-gray-700 rounded-lg p-2 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors duration-200'>
                  <ImageCompareSlider
                    beforeImage={component.beforeImage}
                    afterImage={component.afterImage}
                    beforeLabel={component.beforeLabel}
                    afterLabel={component.afterLabel}
                  />
                  <button 
                    onClick={() => handleSliderClick(component.id)}
                    className='absolute top-2 right-2 bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-md text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-200'
                  >
                    查看详情
                  </button>
                </div>
              ))}
            </div>
          </div>
        );
      case 'demos':
        return (
          <div className='p-8 text-center'>
            <h3 className='text-2xl font-bold mb-4'>演示案例</h3>
            <p className='text-gray-600 dark:text-gray-400'>这里将展示各种演示案例</p>
          </div>
        );
      default:
        return <Component />;
    }
  };

  return (
    <div className='min-h-screen bg-gray-50 dark:bg-gray-900'>
      {/* 英雄区域 - 黑色背景 */}
      <div className='h-[400px] bg-black w-full flex flex-col items-center justify-center'>
        {/* <div className='text-center text-white mb-8'> */}
          {/* <h1 className='text-4xl font-bold mb-4'>欢迎来到组件展示平台</h1> */}
          {/* <p className='text-xl text-gray-300'>探索精美的UI组件和设计案例，体验前沿的交互效果</p> */}
        {/* </div> */}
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
                    ? 'border-blue-500 text-blue-600 dark:text-blue-400'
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
  );
};

export default ComponentDemo;