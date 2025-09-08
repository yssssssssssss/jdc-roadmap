import { remark } from 'remark';
import remarkGfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';
import rehypeHighlight from 'rehype-highlight';
import rehypeSlug from 'rehype-slug';
import rehypeStringify from 'rehype-stringify';
import readingTime from 'reading-time';

export interface TableOfContentsItem {
  id: string;
  title: string;
  level: number;
  children?: TableOfContentsItem[];
}

export interface ParsedMarkdown {
  html: string;
  toc: TableOfContentsItem[];
  readingTime: {
    text: string;
    minutes: number;
    time: number;
    words: number;
  };
}

export class MarkdownParser {
  private processor: any;
  private parseCache = new Map<string, ParsedMarkdown>();
  private readonly CACHE_SIZE_LIMIT = 100; // 限制缓存大小

  constructor() {
    this.processor = remark()
      .use(remarkGfm) // GitHub Flavored Markdown
      .use(remarkRehype, { allowDangerousHtml: true }) // 转换为HTML
      .use(rehypeSlug) // 为标题添加ID
      .use(rehypeHighlight, { // 代码高亮
        detect: true,
        subset: false,
      })
      .use(rehypeStringify, { allowDangerousHtml: true }); // 转换为字符串
  }

  // 解析Markdown内容
  async parse(markdown: string): Promise<ParsedMarkdown> {
    try {
      // 生成缓存键
      const cacheKey = this.generateCacheKey(markdown);
      
      // 检查缓存
      if (this.parseCache.has(cacheKey)) {
        return this.parseCache.get(cacheKey)!;
      }

      // 处理Markdown内容
      const result = await this.processor.process(markdown);
      const html = String(result);

      // 生成目录
      const toc = this.generateTableOfContents(markdown);

      // 计算阅读时间
      const readingTimeStats = readingTime(markdown, {
        wordsPerMinute: 200, // 中文阅读速度约200字/分钟
      });

      const parsed: ParsedMarkdown = {
        html,
        toc,
        readingTime: readingTimeStats,
      };
      
      // 缓存结果
      this.cacheResult(cacheKey, parsed);

      return parsed;
    } catch (error) {
      console.error('Markdown解析失败:', error);
      throw new Error('Markdown解析失败');
    }
  }

  // 生成目录
  private generateTableOfContents(markdown: string): TableOfContentsItem[] {
    const headingRegex = /^(#{1,6})\s+(.+)$/gm;
    const headings: { level: number; title: string; id: string }[] = [];
    let match;

    while ((match = headingRegex.exec(markdown)) !== null) {
      const level = match[1].length;
      const title = match[2].trim();
      const id = this.generateHeadingId(title);

      headings.push({ level, title, id });
    }

    return this.buildNestedToc(headings);
  }

  // 构建嵌套的目录结构
  private buildNestedToc(headings: { level: number; title: string; id: string }[]): TableOfContentsItem[] {
    const toc: TableOfContentsItem[] = [];
    const stack: TableOfContentsItem[] = [];

    for (const heading of headings) {
      const item: TableOfContentsItem = {
        id: heading.id,
        title: heading.title,
        level: heading.level,
        children: [],
      };

      // 找到合适的父级
      while (stack.length > 0 && stack[stack.length - 1].level >= heading.level) {
        stack.pop();
      }

      if (stack.length === 0) {
        // 顶级标题
        toc.push(item);
      } else {
        // 子级标题
        const parent = stack[stack.length - 1];
        if (!parent.children) {
          parent.children = [];
        }
        parent.children.push(item);
      }

      stack.push(item);
    }

    return toc;
  }

  // 生成标题ID
  private generateHeadingId(title: string): string {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9\u4e00-\u9fff\s-]/g, '') // 保留字母、数字、中文、空格和连字符
      .replace(/\s+/g, '-') // 空格替换为连字符
      .replace(/-+/g, '-') // 多个连字符合并为一个
      .replace(/^-+|-+$/g, ''); // 移除开头和结尾的连字符
  }

  // 提取纯文本（用于搜索）
  extractPlainText(markdown: string): string {
    return markdown
      .replace(/```[\s\S]*?```/g, '') // 移除代码块
      .replace(/`[^`]+`/g, '') // 移除行内代码
      .replace(/!\[[^\]]*\]\([^)]+\)/g, '') // 移除图片
      .replace(/\[[^\]]*\]\([^)]+\)/g, '$1') // 移除链接，保留文本
      .replace(/[#*_~`]/g, '') // 移除Markdown标记
      .replace(/\n+/g, ' ') // 换行替换为空格
      .replace(/\s+/g, ' ') // 多个空格合并为一个
      .trim();
  }

  // 生成摘要
  generateExcerpt(markdown: string, maxLength: number = 200): string {
    const plainText = this.extractPlainText(markdown);
    return plainText.length > maxLength
        ? plainText.substring(0, maxLength) + '...'
        : plainText;
  }

  // 缓存相关方法
  private generateCacheKey(markdown: string): string {
    // 使用简单的哈希函数生成缓存键
    let hash = 0;
    for (let i = 0; i < markdown.length; i++) {
      const char = markdown.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // 转换为32位整数
    }
    return hash.toString();
  }

  private cacheResult(key: string, result: ParsedMarkdown): void {
    // 如果缓存已满，删除最旧的条目
    if (this.parseCache.size >= this.CACHE_SIZE_LIMIT) {
      const firstKey = this.parseCache.keys().next().value;
      this.parseCache.delete(firstKey);
    }
    
    this.parseCache.set(key, result);
  }

  // 清理缓存
  clearCache(): void {
    this.parseCache.clear();
  }

  // 提取图片
  extractImages(markdown: string): string[] {
    const imageRegex = /!\[[^\]]*\]\(([^)]+)\)/g;
    const images: string[] = [];
    let match;

    while ((match = imageRegex.exec(markdown)) !== null) {
      images.push(match[1]);
    }

    return images;
  }

  // 提取链接
  extractLinks(markdown: string): { text: string; url: string }[] {
    const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
    const links: { text: string; url: string }[] = [];
    let match;

    while ((match = linkRegex.exec(markdown)) !== null) {
      links.push({
        text: match[1],
        url: match[2],
      });
    }

    return links;
  }

  // 验证Markdown语法
  validateMarkdown(markdown: string): { isValid: boolean; errors: string[] } {
    const errors: string[] = [];

    try {
      // 检查代码块是否正确闭合
      const codeBlockMatches = markdown.match(/```/g);
      if (codeBlockMatches && codeBlockMatches.length % 2 !== 0) {
        errors.push('代码块未正确闭合');
      }

      // 检查链接格式
      const invalidLinks = markdown.match(/\[[^\]]*\]\([^)]*$/gm);
      if (invalidLinks) {
        errors.push('存在格式错误的链接');
      }

      // 检查图片格式
      const invalidImages = markdown.match(/!\[[^\]]*\]\([^)]*$/gm);
      if (invalidImages) {
        errors.push('存在格式错误的图片');
      }

      // 尝试解析
      this.processor.processSync(markdown);

      return {
        isValid: errors.length === 0,
        errors,
      };
    } catch (error) {
      errors.push(`解析错误: ${error instanceof Error ? error.message : '未知错误'}`);
      return {
        isValid: false,
        errors,
      };
    }
  }

  // 统计Markdown内容
  getStatistics(markdown: string): {
    wordCount: number;
    characterCount: number;
    paragraphCount: number;
    headingCount: number;
    imageCount: number;
    linkCount: number;
    codeBlockCount: number;
  } {
    const plainText = this.extractPlainText(markdown);
    const words = plainText.split(/\s+/).filter(word => word.length > 0);
    const paragraphs = markdown.split(/\n\s*\n/).filter(p => p.trim().length > 0);
    const headings = markdown.match(/^#{1,6}\s+.+$/gm) || [];
    const images = this.extractImages(markdown);
    const links = this.extractLinks(markdown);
    const codeBlocks = markdown.match(/```[\s\S]*?```/g) || [];

    return {
      wordCount: words.length,
      characterCount: plainText.length,
      paragraphCount: paragraphs.length,
      headingCount: headings.length,
      imageCount: images.length,
      linkCount: links.length,
      codeBlockCount: codeBlocks.length,
    };
  }
}