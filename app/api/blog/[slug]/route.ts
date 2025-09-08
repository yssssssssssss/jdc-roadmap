import { NextRequest, NextResponse } from 'next/server';
import { ContentManager } from '@/lib/services/content-manager';
import { MarkdownParser } from '@/lib/services/markdown-parser';

export async function GET(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    const { slug } = params;
    
    if (!slug) {
      return NextResponse.json(
        { error: 'Slug is required' },
        { status: 400 }
      );
    }

    const contentManager = new ContentManager();
    const post = await contentManager.getBlogPostBySlug(slug);

    if (!post) {
      return NextResponse.json(
        { error: 'Post not found' },
        { status: 404 }
      );
    }

    // 解析Markdown内容
    const markdownParser = new MarkdownParser();
    const parsedContent = await markdownParser.parse(post.content);
    const htmlContent = parsedContent.html;
    const tableOfContents = parsedContent.toc;

    // 获取相关文章
    const relatedPostsResult = await contentManager.getBlogPosts({
      category: post.category,
      exclude: [post.slug],
      limit: 3,
      published: true,
    });

    const response = {
      post: {
        ...post,
        htmlContent,
        tableOfContents,
      },
      relatedPosts: relatedPostsResult.posts,
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('Error fetching blog post:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}