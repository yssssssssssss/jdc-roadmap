// 首页展示配置
import { ComponentData } from './components';

// 首页工作流展示项配置
export interface HomepageComponentItem {
  id: string; // 对应 componentData 中的 key
  title: string; // 组件标题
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
    title: 'banana-多物品组合出图',
    beforeImage: 'https://tc.z.wiki/autoupload/f/P9fMWrEzi18lXM6qMBFMfSfNcKcqEnRmcljopnyJoMs/20250908/jNDT/724X455/banana-1b.png/webp',
    afterImage: 'https://tc.z.wiki/autoupload/f/P9fMWrEzi18lXM6qMBFMfSfNcKcqEnRmcljopnyJoMs/20250908/eEvR/724X438/banana-1a.png/webp',
    featured: true
  },
  {
    id: 'grayscale-effect',
    title: 'banana-基于线稿生成人物姿态',
    beforeImage: 'https://tc.z.wiki/autoupload/f/P9fMWrEzi18lXM6qMBFMfSfNcKcqEnRmcljopnyJoMs/20250908/8heu/713X1355/banana-2a.png/webp',
    afterImage: 'https://tc-new.z.wiki/autoupload/f/P9fMWrEzi18lXM6qMBFMfSfNcKcqEnRmcljopnyJoMs/20250908/2DOd/700X1355/banana-2b.png/webp',
    beforeLabel: '彩色',
    afterLabel: '黑白',
    featured: true
  },
  {
    id: 'brightness-enhance',
    title: 'banana-模仿建筑腐朽',
    beforeImage: 'https://tc.z.wiki/autoupload/f/P9fMWrEzi18lXM6qMBFMfSfNcKcqEnRmcljopnyJoMs/20250908/LM6k/1184X886/banana-3a.png/webp',
    afterImage: 'https://tc-new.z.wiki/autoupload/f/P9fMWrEzi18lXM6qMBFMfSfNcKcqEnRmcljopnyJoMs/20250908/KbcV/1184X863/banana-3b.png/webp',
    beforeLabel: '原始',
    afterLabel: '增强'
  },
  {
    id: 'blur-to-sharp',
    title: '清晰度优化',
    beforeImage: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&auto=format&fit=crop&blur=5',
    afterImage: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&auto=format&fit=crop',
    beforeLabel: '模糊',
    afterLabel: '清晰'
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