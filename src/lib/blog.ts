import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { BlogFrontmatter, BlogPost, BlogMetadata } from '@/types/blog'

const contentDirectory = path.join(process.cwd(), 'content')
const blogsDirectory = path.join(contentDirectory, 'blogs')
const metadataDirectory = path.join(contentDirectory, 'metadata')

/**
 * Get all blog posts
 */
export async function getAllBlogs(): Promise<BlogPost[]> {
  // Ensure directories exist
  if (!fs.existsSync(blogsDirectory)) {
    fs.mkdirSync(blogsDirectory, { recursive: true })
    return []
  }

  const files = fs.readdirSync(blogsDirectory)
  const mdxFiles = files.filter(file => file.endsWith('.mdx'))

  const blogs = mdxFiles.map(filename => {
    const slug = filename.replace('.mdx', '')
    const fullPath = path.join(blogsDirectory, filename)
    const fileContents = fs.readFileSync(fullPath, 'utf8')
    const { data, content } = matter(fileContents)

    return {
      slug,
      frontmatter: data as BlogFrontmatter,
      content,
    }
  })

  // Sort by date (newest first)
  return blogs.sort((a, b) => {
    return new Date(b.frontmatter.date).getTime() - new Date(a.frontmatter.date).getTime()
  })
}

/**
 * Get a single blog post by slug
 */
export async function getBlogBySlug(slug: string): Promise<BlogPost | null> {
  try {
    const fullPath = path.join(blogsDirectory, `${slug}.mdx`)

    if (!fs.existsSync(fullPath)) {
      return null
    }

    const fileContents = fs.readFileSync(fullPath, 'utf8')
    const { data, content } = matter(fileContents)

    return {
      slug,
      frontmatter: data as BlogFrontmatter,
      content,
    }
  } catch (error) {
    console.error(`Error reading blog ${slug}:`, error)
    return null
  }
}

/**
 * Get all blog slugs for static generation
 */
export async function getAllBlogSlugs(): Promise<string[]> {
  if (!fs.existsSync(blogsDirectory)) {
    return []
  }

  const files = fs.readdirSync(blogsDirectory)
  return files
    .filter(file => file.endsWith('.mdx'))
    .map(file => file.replace('.mdx', ''))
}

/**
 * Get blog metadata from JSON file
 */
export async function getBlogMetadata(slug: string): Promise<BlogMetadata | null> {
  try {
    const metadataPath = path.join(metadataDirectory, `${slug}.json`)

    if (!fs.existsSync(metadataPath)) {
      return null
    }

    const fileContents = fs.readFileSync(metadataPath, 'utf8')
    return JSON.parse(fileContents) as BlogMetadata
  } catch (error) {
    console.error(`Error reading metadata for ${slug}:`, error)
    return null
  }
}

/**
 * Get all blogs metadata index
 */
export async function getAllBlogsMetadata(): Promise<BlogMetadata[]> {
  try {
    const indexPath = path.join(metadataDirectory, 'blogs.json')

    if (!fs.existsSync(indexPath)) {
      // Fallback: generate from individual files
      const slugs = await getAllBlogSlugs()
      const metadata = await Promise.all(
        slugs.map(async slug => {
          const blog = await getBlogBySlug(slug)
          return blog ? (blog.frontmatter as BlogMetadata) : null
        })
      )
      return metadata.filter(Boolean) as BlogMetadata[]
    }

    const fileContents = fs.readFileSync(indexPath, 'utf8')
    return JSON.parse(fileContents) as BlogMetadata[]
  } catch (error) {
    console.error('Error reading blogs metadata:', error)
    return []
  }
}

/**
 * Filter blogs by tag
 */
export async function getBlogsByTag(tag: string): Promise<BlogPost[]> {
  const blogs = await getAllBlogs()
  return blogs.filter(blog =>
    blog.frontmatter.tags.some(t => t.toLowerCase() === tag.toLowerCase())
  )
}

/**
 * Get all unique tags
 */
export async function getAllTags(): Promise<string[]> {
  const blogs = await getAllBlogs()
  const tags = new Set<string>()

  blogs.forEach(blog => {
    blog.frontmatter.tags.forEach(tag => tags.add(tag))
  })

  return Array.from(tags).sort()
}
