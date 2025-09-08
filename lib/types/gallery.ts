import { BaseContent } from './content';

// 图片数据接口
export interface GalleryData extends BaseContent {
  imageUrl: string;
  thumbnailUrl?: string;
  altText: string;
  dimensions: {
    width: number;
    height: number;
  };
  fileSize?: number;        // 文件大小（字节）
  format?: string;          // 图片格式（jpg, png, webp等）
  photographer?: string;    // 摄影师
  location?: string;        // 拍摄地点
  camera?: string;          // 相机型号
  lens?: string;            // 镜头信息
  settings?: {
    iso?: number;
    aperture?: string;
    shutterSpeed?: string;
    focalLength?: string;
  };
}

// 图片元数据（用于列表展示）
export interface GalleryMeta extends Omit<GalleryData, 'settings' | 'camera' | 'lens'> {}

// 图片分类
export interface GalleryCategory {
  id: string;
  name: string;
  description: string;
  slug: string;
  coverImage?: string;
  count: number;
}

// 图片集合
export interface GalleryCollection {
  id: string;
  name: string;
  description: string;
  slug: string;
  coverImage: string;
  images: string[];         // 图片ID数组
  createdAt: string;
  updatedAt: string;
  featured: boolean;
  published: boolean;
}

// 图片配置
export interface GalleryConfig {
  enableLightbox: boolean;
  enableDownload: boolean;
  enableExifData: boolean;
  thumbnailSize: {
    width: number;
    height: number;
  };
  supportedFormats: string[];
  maxFileSize: number;      // 最大文件大小（字节）
}