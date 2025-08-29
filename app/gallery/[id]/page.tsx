'use client';
import React from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { galleryData, getGalleryData } from '@/data/gallery';

const GalleryDetailPage = () => {
  const params = useParams();
  const router = useRouter();
  const imageId = params.id as string;

  const currentImage = galleryData[imageId];

  if (!currentImage) {
    return (
      <div className='min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center'>
        <div className='text-center'>
          <h1 className='text-2xl font-bold text-gray-900 dark:text-white mb-4'>图片未找到</h1>
          <button 
            onClick={() => router.push('/?tab=gallery')}
            className='px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors'
          >
            返回案例tab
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
              onClick={() => router.push('/?tab=gallery')}
              className='flex items-center text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors'
            >
              <svg className='w-5 h-5 mr-2' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M15 19l-7-7 7-7' />
              </svg>
              返回案例tab
            </button>
            <h1 className='text-lg font-semibold text-gray-900 dark:text-white'></h1>
            <div className='w-20'></div> {/* 占位符保持居中 */}
          </div>
        </div>
      </nav>

      {/* 主要内容 */}
      <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8'>
        <div className='bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden'>
          {/* 图片展示区域 */}
          <div className='relative h-96 md:h-[500px] lg:h-[600px]'>
            <Image
              src={currentImage.imageUrl}
              alt={currentImage.title}
              fill
              className='object-cover'
              priority
            />
          </div>
          
          {/* 图片信息 */}
          <div className='p-6 md:p-8'>
            <div className='flex flex-col md:flex-row md:items-start md:justify-between mb-6'>
              <div className='flex-1'>
                <h1 className='text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2'>
                  {currentImage.title}
                </h1>
                <span className='inline-block px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-sm font-medium rounded-full'>
                  {currentImage.category}
                </span>
              </div>
            </div>
            
            <div className='prose prose-gray dark:prose-invert max-w-none'>
              <p className='text-gray-600 dark:text-gray-300 text-lg leading-relaxed'>
                {currentImage.description}
              </p>
            </div>
            
            {/* 操作按钮 */}
            <div className='flex flex-wrap gap-4 mt-8'>
              <button className='px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium'>
                下载图片
              </button>
              {/* <button className='px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors font-medium'>
                分享
              </button>
              <button className='px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors font-medium'>
                收藏
              </button> */}
            </div>
          </div>
        </div>
        
        {/* 相关推荐 */}
        {/* <div className='mt-12'> */}
          {/* <h2 className='text-xl font-bold text-gray-900 dark:text-white mb-6'>相关推荐</h2> */}
          {/* <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'> */}
            {/* {Object.entries(galleryData) */}
              {/* .filter(([id]) => id !== imageId) */}
              {/* .slice(0, 4) */}
              {/* .map(([id, data]) => ( */}
                {/* <div  */}
                  {/* key={id} */}
                  {/* className='cursor-pointer group' */}
                  {/* onClick={() => router.push(`/gallery/${id}`)} */}
                {/* > */}
                  {/* <div className='relative h-32 md:h-40 rounded-lg overflow-hidden'> */}
                    {/* <Image */}
                      {/* src={data.imageUrl} */}
                      {/* alt={data.title} */}
                      {/* fill */}
                      {/* className='object-cover group-hover:scale-105 transition-transform duration-300' */}
                    {/* /> */}
                  {/* </div> */}
                  {/* <h3 className='mt-2 text-sm font-medium text-gray-900 dark:text-white truncate'> */}
                    {/* {data.title} */}
                  {/* </h3> */}
                {/* </div> */}
              {/* )) */}
            {/* } */}
          {/* </div> */}
        {/* </div> */}
      </div>
    </div>
  );
};

export default GalleryDetailPage;