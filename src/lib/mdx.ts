import { compileMDX } from 'next-mdx-remote/rsc'
import rehypeHighlight from 'rehype-highlight'
import rehypeSlug from 'rehype-slug'
import rehypeAutolinkHeadings from 'rehype-autolink-headings'
import remarkGfm from 'remark-gfm'
import { BlogFrontmatter } from '@/types/blog'
import { CodeBlock } from '@/components/mdx/CodeBlock'
import { Image } from '@/components/mdx/Image'
import { Video } from '@/components/mdx/Video'
import { Callout } from '@/components/mdx/Callout'
import { Note } from '@/components/mdx/Note'

/**
 * Compile MDX content with plugins
 */
export async function compileBlogMDX(content: string) {
  const { content: compiledContent, frontmatter } = await compileMDX<BlogFrontmatter>({
    source: content,
    components: {
      CodeBlock,
      Image,
      Video,
      Callout,
      Note,
    },
    options: {
      parseFrontmatter: true,
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [
          rehypeSlug,
          rehypeHighlight,
          [
            rehypeAutolinkHeadings,
            {
              behavior: 'wrap',
              properties: {
                className: ['anchor'],
              },
            },
          ],
        ],
      },
    },
  })

  return {
    content: compiledContent,
    frontmatter,
  }
}

/**
 * Calculate reading time in minutes
 */
export function calculateReadingTime(content: string): number {
  const wordsPerMinute = 200
  const words = content.split(/\s+/).length
  const readingTime = Math.ceil(words / wordsPerMinute)
  return readingTime
}

/**
 * Generate slug from title
 */
export function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

/**
 * Extract first paragraph as excerpt
 */
export function extractExcerpt(content: string, maxLength: number = 160): string {
  // Remove frontmatter
  const contentWithoutFrontmatter = content.replace(/^---[\s\S]*?---/, '')

  // Remove markdown headers
  const withoutHeaders = contentWithoutFrontmatter.replace(/^#+\s+/gm, '')

  // Remove markdown formatting
  const plain = withoutHeaders
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')

  // Get first paragraph
  const firstPara = plain.trim().split('\n\n')[0]

  if (firstPara.length <= maxLength) {
    return firstPara
  }

  return firstPara.substring(0, maxLength) + '...'
}
