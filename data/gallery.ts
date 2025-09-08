// 效果案例图片数据配置
export interface GalleryData {
  title: string;
  description: string;
  imageUrl: string;
  category: string;
}

export const galleryData: Record<string, GalleryData> = {
  'nature-1': {
    title: 'video转换成gif图片',
    description: '这是一张展现大自然壮美景色的照片，山川湖泊在阳光下显得格外迷人。',
    imageUrl: 'https://tc.z.wiki/autoupload/f/P9fMWrEzi18lXM6qMBFMfSfNcKcqEnRmcljopnyJoMs/20250908/2yNH/450X600/%E7%BB%84_3.png/webp',
    category: '自然风光'
  },
  'nature-2': {
    title: '一键生成3D模型',
    description: '深邃的森林中隐藏着无数的秘密，每一片叶子都诉说着生命的故事。',
    imageUrl: 'https://tc.z.wiki/autoupload/f/P9fMWrEzi18lXM6qMBFMfSfNcKcqEnRmcljopnyJoMs/20250908/jqBT/823X600/image_31.png/webp',
    category: '自然风光'
  },
  'nature-3': {
    title: '图片一键转吧唧',
    description: '波涛汹涌的海岸线，展现了大海的磅礴气势和无穷魅力。',
    imageUrl: 'https://tc-new.z.wiki/autoupload/f/P9fMWrEzi18lXM6qMBFMfSfNcKcqEnRmcljopnyJoMs/20250908/GI4i/540X600/image_30.png/webp',
    category: '自然风光'
  },
  'nature-4': {
    title: 'png转动态帧',
    description: '宁静的田园风光，让人感受到乡村生活的美好与宁静。',
    imageUrl: 'https://tc.z.wiki/autoupload/f/P9fMWrEzi18lXM6qMBFMfSfNcKcqEnRmcljopnyJoMs/20250908/23nB/450X600/%E7%BB%84_2_%282%29.png/webp',
    category: '自然风光'
  },
  'nature-5': {
    title: '家具一键3D建模',
    description: '现代城市建筑与自然环境的完美融合，展现了人与自然的和谐共处。',
    imageUrl: 'https://images.unsplash.com/photo-1555212697-194d092e3b8f?w=500&auto=format&fit=crop',
    category: '城市建筑'
  },
  'nature-6': {
    title: '单图生成家装方案',
    description: '精美的花卉特写，展现了大自然细腻的美感和生命力。',
    imageUrl: 'https://images.unsplash.com/photo-1572025442646-866d16c84a54?w=500&auto=format&fit=crop',
    category: '花卉植物'
  },
  'nature-7': {
    title: '自然风光 - 日落时分',
    description: '夕阳西下的美丽时刻，天空被染成了金黄色，美不胜收。',
    imageUrl: 'https://images.unsplash.com/photo-1718838541476-d04e71caa347?w=500&auto=format&fit=crop',
    category: '自然风光'
  },
  'nature-8': {
    title: '自然风光 - 湖光山色',
    description: '清澈的湖水倒映着远山，构成了一幅完美的自然画卷。',
    imageUrl: 'https://images.unsplash.com/photo-1718633739487-6efee8ac466d?w=500&auto=format&fit=crop',
    category: '自然风光'
  },
  'nature-9': {
    title: '自然风光 - 星空夜景',
    description: '璀璨的星空下，大地显得格外宁静，让人感受到宇宙的浩瀚。',
    imageUrl: 'https://images.unsplash.com/photo-1718601980986-0ce75101d52d?w=500&auto=format&fit=crop',
    category: '夜景星空'
  }
};

// 获取所有图片ID列表
export const getGalleryIds = (): string[] => {
  return Object.keys(galleryData);
};

// 获取特定图片数据
export const getGalleryData = (id: string): GalleryData | null => {
  return galleryData[id] || null;
};

// 按分类获取图片
export const getGalleryByCategory = (category: string): Array<{id: string, data: GalleryData}> => {
  return Object.entries(galleryData)
    .filter(([_, data]) => data.category === category)
    .map(([id, data]) => ({ id, data }));
};

// 获取所有分类
export const getGalleryCategories = (): string[] => {
  const categories = new Set(Object.values(galleryData).map(item => item.category));
  return Array.from(categories);
};

// 获取随机图片
export const getRandomGalleryItems = (count: number): Array<{id: string, data: GalleryData}> => {
  const entries = Object.entries(galleryData);
  const shuffled = entries.sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count).map(([id, data]) => ({ id, data }));
};