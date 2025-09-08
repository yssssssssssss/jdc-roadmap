---
title: "Markdown格式测试文章"
excerpt: "测试各种Markdown元素的渲染效果，包括代码高亮、图片、视频、表格等。"
author: "测试用户"
createdAt: "2024-01-15T10:00:00.000Z"
updatedAt: "2024-01-15T10:00:00.000Z"
category: "test"
tags: ["markdown", "test", "formatting"]
featured: false
published: true
readingTime: 5
views: 0
likes: 0
cover: "https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=markdown%20document%20with%20code%20syntax%20highlighting%20colorful%20modern%20interface&image_size=landscape_16_9"
seo:
  title: "Markdown格式测试 - 各种元素渲染效果"
  description: "测试Markdown各种元素的渲染效果，包括代码高亮、图片、视频、表格等格式化内容。"
  keywords: ["Markdown", "测试", "格式化", "代码高亮"]
---

# Markdown格式测试文章

这是一篇用于测试各种Markdown元素渲染效果的文章。

## 代码高亮测试

### JavaScript代码

```javascript
// 这是一个JavaScript函数示例
function calculateSum(a, b) {
  const result = a + b;
  console.log(`计算结果: ${result}`);
  return result;
}

// 使用箭头函数
const multiply = (x, y) => x * y;

// 异步函数
async function fetchData(url) {
  try {
    const response = await fetch(url);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('获取数据失败:', error);
    throw error;
  }
}
```

### CSS代码

```css
/* 响应式设计示例 */
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.card {
  background: #ffffff;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  padding: 24px;
  transition: transform 0.2s ease;
}

.card:hover {
  transform: translateY(-2px);
}

@media (max-width: 768px) {
  .container {
    padding: 0 16px;
  }
  
  .card {
    padding: 16px;
  }
}
```

### Python代码

```python
# Python类和函数示例
class DataProcessor:
    def __init__(self, data):
        self.data = data
        self.processed = False
    
    def process(self):
        """处理数据"""
        if not self.data:
            raise ValueError("数据不能为空")
        
        # 数据处理逻辑
        result = [item * 2 for item in self.data if item > 0]
        self.processed = True
        return result
    
    def __str__(self):
        status = "已处理" if self.processed else "未处理"
        return f"DataProcessor(数据量: {len(self.data)}, 状态: {status})"

# 使用示例
processor = DataProcessor([1, 2, 3, 4, 5])
result = processor.process()
print(f"处理结果: {result}")
```

## 行内代码测试

这里有一些行内代码：`const variable = 'value'`，以及 `npm install package-name`，还有 `git commit -m "message"`。

## 图片测试

### 外部图片
![外部图片](https://tc-new.z.wiki/autoupload/f/P9fMWrEzi18lXM6qMBFMfSfNcKcqEnRmcljopnyJoMs/20250908/OsKN/864X1184/Generated_Image_September_08%2C_2025_-_11_49AM.png/webp)

### 本地图片测试
![本地SVG图片](/images/a3.png)

### 相对路径图片
![相对路径图片](/images/test-image.svg)

### 绝对路径图片
![绝对路径图片](/images/test-image.svg)

## 视频测试

### 外部视频 - HTML5标签
<video width="400" height="300" controls>
  <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4">
  您的浏览器不支持视频标签。
</video>

### 本地视频测试 - HTML文件
<iframe src="/images/test-video.html" width="400" height="300" frameborder="0"></iframe>

### 嵌入式视频 - YouTube
<iframe width="400" height="225" src="https://www.youtube.com/embed/dQw4w9WgXcQ" frameborder="0" allowfullscreen></iframe>

### 本地HTML视频测试
<iframe src="/images/test-video.html" width="400" height="300" frameborder="0" style="border-radius: 8px;"></iframe>

### 视频支持说明
- ✅ 外部视频链接（如YouTube、Vimeo等）
- ✅ HTML5 video标签支持外部视频文件
- ✅ 本地HTML文件嵌入（如上方示例）
- ❌ 本地视频文件需要放在public目录下，路径为 `/videos/filename.mp4`

## 表格测试

| 功能 | 支持状态 | 备注 |
|------|----------|------|
| 代码高亮 | ✅ 支持 | 使用highlight.js |
| 图片显示 | ✅ 支持 | 支持外部链接和本地文件 |
| 视频播放 | ⚠️ 部分支持 | 需要HTML标签 |
| 表格渲染 | ✅ 支持 | 标准Markdown表格 |
| 数学公式 | ❌ 不支持 | 需要额外插件 |

## 引用测试

> 这是一个引用块的示例。引用块通常用于突出显示重要的信息或者引用他人的话语。
> 
> 引用块可以包含多个段落，也可以包含其他Markdown元素。

> **重要提示：** 这是一个包含粗体文本的引用块。

## 列表测试

### 无序列表

- 第一项
- 第二项
  - 嵌套项目 1
  - 嵌套项目 2
    - 更深层嵌套
- 第三项

### 有序列表

1. 首先做这个
2. 然后做那个
   1. 子步骤 A
   2. 子步骤 B
      1. 详细步骤 i
      2. 详细步骤 ii
3. 最后完成

### 任务列表

- [x] 已完成的任务
- [x] 另一个已完成的任务
- [ ] 待完成的任务
- [ ] 另一个待完成的任务

## 文本格式测试

**粗体文本** 和 *斜体文本* 以及 ***粗斜体文本***。

~~删除线文本~~ 和 `行内代码`。

## 链接测试

[这是一个外部链接](https://www.example.com)

[这是一个内部链接](/blog)

[这是一个邮箱链接](mailto:test@example.com)

## 分隔线测试

---

上面是一条分隔线。

## 总结

这篇文章测试了各种Markdown格式的渲染效果，包括：

### ✅ 已支持的功能
- **代码高亮**：支持多种编程语言的语法高亮
- **图片显示**：支持外部链接图片和本地图片（放在public目录下）
- **视频嵌入**：支持YouTube等外部视频和HTML5视频标签
- **表格格式**：完整的表格渲染支持
- **文本样式**：粗体、斜体、删除线等
- **列表和引用**：有序列表、无序列表、引用块
- **链接**：内部链接和外部链接

### 📁 文件引用规则

**图片引用：**
- 外部图片：`![描述](https://example.com/image.jpg)`
- 本地图片：`![描述](/images/filename.jpg)` （文件需放在 `public/images/` 目录下）

**视频引用：**
- 外部视频：使用iframe嵌入或HTML5 video标签
- 本地视频：`<video><source src="/videos/filename.mp4"></video>` （文件需放在 `public/videos/` 目录下）
- 本地HTML：`<iframe src="/path/filename.html"></iframe>`

### 🎯 最佳实践
1. 本地静态文件统一放在 `public` 目录下
2. 图片建议使用 `/images/` 路径
3. 视频建议使用 `/videos/` 路径
4. 支持SVG、PNG、JPG等图片格式
5. 支持MP4、WebM等视频格式