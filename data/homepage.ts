// 首页展示配置
import { ComponentData } from './components';

// 首页工作流展示项配置
export interface HomepageComponentItem {
  id: string; // 对应 componentData 中的 key
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
  featured?: boolean; // 是否为推荐项
}

// 首页展示的工作流组件列表
export const homepageComponents: HomepageComponentItem[] = [
  {
    id: 'vintage-filter',
    beforeImage: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&auto=format&fit=crop',
    afterImage: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&auto=format&fit=crop&sepia=100',
    featured: true
  },
  {
    id: 'grayscale-effect',
    beforeImage: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=500&auto=format&fit=crop',
    afterImage: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=500&auto=format&fit=crop&grayscale=100',
    beforeLabel: '彩色',
    afterLabel: '黑白',
    featured: true
  },
  {
    id: 'brightness-enhance',
    beforeImage: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=500&auto=format&fit=crop',
    afterImage: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=500&auto=format&fit=crop&brightness=150&contrast=120',
    beforeLabel: '原始',
    afterLabel: '增强'
  },
  {
    id: 'blur-to-sharp',
    beforeImage: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&auto=format&fit=crop&blur=5',
    afterImage: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&auto=format&fit=crop',
    beforeLabel: '模糊',
    afterLabel: '清晰'
  },
  {
    id: 'hue-adjustment',
    beforeImage: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=500&auto=format&fit=crop',
    afterImage: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=500&auto=format&fit=crop&hue=180',
    beforeLabel: '原色调',
    afterLabel: '色调调整'
  },
  {
    id: 'saturation-control',
    beforeImage: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=500&auto=format&fit=crop&saturation=-50',
    afterImage: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=500&auto=format&fit=crop&saturation=50',
    beforeLabel: '低饱和度',
    afterLabel: '高饱和度'
  },
  {
    id: 'brightness-control',
    beforeImage: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=500&auto=format&fit=crop&brightness=70',
    afterImage: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=500&auto=format&fit=crop&brightness=130',
    beforeLabel: '暗调',
    afterLabel: '亮调'
  },
  {
    id: 'contrast-adjustment',
    beforeImage: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=500&auto=format&fit=crop&contrast=50',
    afterImage: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=500&auto=format&fit=crop&contrast=150',
    beforeLabel: '低对比度',
    afterLabel: '高对比度'
  }
];

// 获取推荐组件
export const getFeaturedComponents = (): HomepageComponentItem[] => {
  return homepageComponents.filter(item => item.featured);
};

// 获取所有首页组件
export const getAllHomepageComponents = (): HomepageComponentItem[] => {
  return homepageComponents;
};

// 获取指定数量的组件
export const getHomepageComponents = (count?: number): HomepageComponentItem[] => {
  if (count && count > 0) {
    return homepageComponents.slice(0, count);
  }
  return homepageComponents;
};