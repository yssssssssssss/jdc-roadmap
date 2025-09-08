import { BaseContent } from './content';

// 组件数据接口
export interface ComponentData extends BaseContent {
  beforeImage: string;
  afterImage: string;
  beforeLabel: string;
  afterLabel: string;
  features: string[];
  usage: string;
  jsonUrl?: string;
  redirectUrl?: string;
  videoUrl?: string;
}

// 组件元数据（用于列表展示）
export interface ComponentMeta extends Omit<ComponentData, 'usage'> {}

// 组件配置
export interface ComponentConfig {
  enableVideoPreview: boolean;
  enableJsonDownload: boolean;
  enableRedirect: boolean;
  defaultBeforeLabel: string;
  defaultAfterLabel: string;
}

// 组件分类
export interface ComponentCategory {
  id: string;
  name: string;
  description: string;
  slug: string;
  icon?: string;
  count: number;
}

// 组件特性
export interface ComponentFeature {
  id: string;
  name: string;
  description: string;
  icon?: string;
}