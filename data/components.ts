// 工作流组件数据配置
export interface ComponentData {
  title: string;
  description: string;
  category: string;
  beforeImage: string;
  afterImage: string;
  beforeLabel: string;
  afterLabel: string;
  features: string[];
  usage: string;
  jsonUrl?: string; // JSON文件下载地址
  redirectUrl?: string; // 跳转地址（当没有JSON时使用）
  videoUrl?: string; // 视频播放地址
}

export const componentData: Record<string, ComponentData> = {
  'vintage-filter': {
    title: '多物品组合出图',
    description: '通过应用复古滤镜，为现代照片增添怀旧的氛围和温暖的色调。',
    category: '图像滤镜',
    beforeImage: 'https://tc.z.wiki/autoupload/f/P9fMWrEzi18lXM6qMBFMfSfNcKcqEnRmcljopnyJoMs/20250908/jNDT/724X455/banana-1b.png/webp',
    afterImage: 'https://tc.z.wiki/autoupload/f/P9fMWrEzi18lXM6qMBFMfSfNcKcqEnRmcljopnyJoMs/20250908/eEvR/724X438/banana-1a.png/webp',
    beforeLabel: '原图',
    afterLabel: '复古滤镜',
    features: ['增强怀旧感', '温暖色调', '柔和对比度', '经典胶片效果'],
    usage: '适用于人像摄影、风景照片、艺术创作等场景，能够营造温馨怀旧的视觉效果。',
    jsonUrl: '/api/components/vintage-filter.json',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4'
  },
  'grayscale-effect': {
    title: '黑白效果转换',
    description: '将彩色图像转换为经典的黑白效果，突出光影对比和构图美感。',
    category: '图像处理',
    beforeImage: 'https://tc.z.wiki/autoupload/f/P9fMWrEzi18lXM6qMBFMfSfNcKcqEnRmcljopnyJoMs/20250908/8heu/713X1355/banana-2a.png/webp',
    afterImage: 'https://tc-new.z.wiki/autoupload/f/P9fMWrEzi18lXM6qMBFMfSfNcKcqEnRmcljopnyJoMs/20250908/2DOd/700X1355/banana-2b.png/webp',
    beforeLabel: '彩色',
    afterLabel: '黑白',
    features: ['经典黑白效果', '突出光影', '增强对比度', '艺术感强'],
    usage: '适用于艺术摄影、纪实摄影、建筑摄影等，能够突出主题和情感表达。',
    redirectUrl: 'https://github.com/example/grayscale-effect'
  },
  'brightness-enhance': {
    title: '亮度对比度增强',
    description: '通过调整亮度和对比度，让图像更加生动明亮，细节更加清晰。',
    category: '图像增强',
    beforeImage: '/images/a3.png',
    afterImage: '/images/a3.png',
    beforeLabel: '原始',
    afterLabel: '增强',
    features: ['提升亮度', '增强对比度', '细节清晰', '色彩鲜艳'],
    usage: '适用于暗光环境拍摄的照片，能够有效提升图像质量和视觉效果。',
    jsonUrl: '/api/components/brightness-enhance.json',
    redirectUrl: 'https://github.com/example/brightness-enhance',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4'
  },
  'blur-to-sharp': {
    title: '模糊到清晰',
    description: '展示从模糊到清晰的视觉效果，突出图像锐化处理的重要性。',
    category: '图像锐化',
    beforeImage: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&auto=format&fit=crop&blur=5',
    afterImage: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&auto=format&fit=crop',
    beforeLabel: '模糊',
    afterLabel: '清晰',
    features: ['图像锐化', '细节恢复', '边缘增强', '清晰度提升'],
    usage: '适用于因拍摄条件导致的轻微模糊图像，能够有效提升图像清晰度。'
  },
  'hue-adjustment': {
    title: '色调调整',
    description: '通过调整图像的色调，创造出不同的视觉氛围和艺术效果。',
    category: '色彩调整',
    beforeImage: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=500&auto=format&fit=crop',
    afterImage: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=500&auto=format&fit=crop&hue=180',
    beforeLabel: '原色调',
    afterLabel: '色调调整',
    features: ['色调转换', '创意效果', '氛围营造', '艺术表现'],
    usage: '适用于创意摄影、艺术创作、主题设计等，能够创造独特的视觉效果。'
  },
  'saturation-control': {
    title: '饱和度控制',
    description: '通过调整饱和度，控制图像的色彩强度，从淡雅到浓郁的视觉效果。',
    category: '色彩调整',
    beforeImage: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=500&auto=format&fit=crop&saturation=-50',
    afterImage: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=500&auto=format&fit=crop&saturation=50',
    beforeLabel: '低饱和度',
    afterLabel: '高饱和度',
    features: ['饱和度调节', '色彩控制', '视觉冲击', '情感表达'],
    usage: '适用于风景摄影、产品摄影、广告设计等，能够根据需求调整色彩强度。'
  },
  'brightness-control': {
    title: '明暗对比',
    description: '展示明暗对比的视觉效果，突出光线在摄影中的重要作用。',
    category: '光线调整',
    beforeImage: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=500&auto=format&fit=crop&brightness=70',
    afterImage: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=500&auto=format&fit=crop&brightness=130',
    beforeLabel: '暗调',
    afterLabel: '亮调',
    features: ['明暗对比', '光线调节', '氛围营造', '情绪表达'],
    usage: '适用于人像摄影、风景摄影、室内摄影等，能够营造不同的光线氛围。'
  },
  'noise-reduction': {
    title: '噪点降噪',
    description: '智能识别并去除图像中的噪点，保持图像细节的同时提升整体质量。',
    category: '图像增强',
    beforeImage: './images/a3.png',
    afterImage: './images/a3.png',
    beforeLabel: '有噪点',
    afterLabel: '降噪后',
    features: ['智能降噪', '细节保护', '质量提升', '噪点去除'],
    usage: '适用于高ISO拍摄、低光环境或老旧照片的噪点处理，有效提升图像质量。'
  },
  'contrast-adjustment': {
    title: '对比度调整',
    description: '精确控制图像的明暗对比，突出主体，增强视觉冲击力。',
    category: '图像增强',
    beforeImage: 'D:\\project\\web_show\\jdc-roadmap\\public\\images\\a3.png',
    afterImage: 'D:\\project\\web_show\\jdc-roadmap\\public\\images\\a3.png',
    beforeLabel: '原始',
    afterLabel: '高对比度',
    features: ['对比度增强', '层次分明', '视觉冲击', '细节突出'],
    usage: '适用于需要突出主体、增强视觉效果的各类摄影作品和设计项目。'
  }
};

// 获取所有组件ID列表
export const getComponentIds = (): string[] => {
  return Object.keys(componentData);
};

// 获取特定组件数据
export const getComponentData = (id: string): ComponentData | null => {
  return componentData[id] || null;
};

// 按分类获取组件
export const getComponentsByCategory = (category: string): Array<{id: string, data: ComponentData}> => {
  return Object.entries(componentData)
    .filter(([_, data]) => data.category === category)
    .map(([id, data]) => ({ id, data }));
};

// 获取所有分类
export const getCategories = (): string[] => {
  const categories = new Set(Object.values(componentData).map(item => item.category));
  return Array.from(categories);
};