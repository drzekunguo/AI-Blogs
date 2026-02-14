import { notFound } from 'next/navigation'
import { getAllBlogSlugs, getBlogBySlug } from '@/lib/blog'
import { compileBlogMDX } from '@/lib/mdx'
import Link from 'next/link'

export async function generateStaticParams() {
  const slugs = await getAllBlogSlugs()
  return slugs.map(slug => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const blog = await getBlogBySlug(slug)

  if (!blog) {
    return {
      title: 'Blog Not Found',
    }
  }

  return {
    title: blog.frontmatter.title,
    description: blog.frontmatter.description,
    keywords: blog.frontmatter.seo?.keywords || blog.frontmatter.tags,
    openGraph: {
      title: blog.frontmatter.title,
      description: blog.frontmatter.description,
      images: blog.frontmatter.seo?.ogImage || blog.frontmatter.coverImage,
    },
  }
}

export default async function BlogPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const blog = await getBlogBySlug(slug)

  if (!blog) {
    notFound()
  }

  const { content } = await compileBlogMDX(blog.content)

  return (
    <article className="container mx-auto px-4 py-12 max-w-4xl">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-600 mb-6">
        <Link href="/" className="hover:text-gray-900">Home</Link>
        {' / '}
        <Link href="/blog" className="hover:text-gray-900">Blog</Link>
        {' / '}
        <span className="text-gray-900">{blog.frontmatter.title}</span>
      </nav>

      {/* Header */}
      <header className="mb-8">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          {blog.frontmatter.title}
        </h1>
        <p className="text-xl text-gray-600 mb-6">
          {blog.frontmatter.description}
        </p>
        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
          <time dateTime={blog.frontmatter.date}>
            {new Date(blog.frontmatter.date).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </time>
          <span>•</span>
          <span>{blog.frontmatter.readingTime} min read</span>
          {blog.frontmatter.author && (
            <>
              <span>•</span>
              <span>By {blog.frontmatter.author}</span>
            </>
          )}
        </div>
        <div className="flex flex-wrap gap-2 mt-4">
          {blog.frontmatter.tags.map(tag => (
            <Link
              key={tag}
              href={`/blog?tag=${encodeURIComponent(tag)}`}
              className="text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded-full hover:bg-blue-200 transition"
            >
              {tag}
            </Link>
          ))}
        </div>
      </header>

      {/* Cover Image */}
      {blog.frontmatter.coverImage && (
        <div className="mb-8">
          <img
            src={blog.frontmatter.coverImage}
            alt={blog.frontmatter.title}
            className="w-full h-auto rounded-lg shadow-lg"
          />
        </div>
      )}

      {/* Content */}
      <div className="prose prose-lg max-w-none">
        {content}
      </div>

      {/* Footer */}
      <footer className="mt-12 pt-8 border-t border-gray-200">
        <div className="flex justify-between items-center">
          <Link
            href="/blog"
            className="text-blue-600 hover:text-blue-800 font-medium"
          >
            ← Back to all posts
          </Link>
          <div className="flex gap-4">
            {/* Social share buttons can go here */}
          </div>
        </div>
      </footer>
    </article>
  )
}
