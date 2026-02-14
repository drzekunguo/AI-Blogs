import Link from 'next/link'
import { getAllBlogs, getAllTags } from '@/lib/blog'

export default async function BlogListingPage() {
  const blogs = await getAllBlogs()
  const tags = await getAllTags()

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">All Blog Posts</h1>

      {/* Tags Filter */}
      {tags.length > 0 && (
        <div className="mb-8 flex flex-wrap gap-2">
          <span className="text-gray-600 mr-2">Filter by tag:</span>
          {tags.map(tag => (
            <Link
              key={tag}
              href={`/blog?tag=${encodeURIComponent(tag)}`}
              className="text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1 rounded-full transition"
            >
              {tag}
            </Link>
          ))}
        </div>
      )}

      {/* Blog List */}
      <div className="grid grid-cols-1 gap-8">
        {blogs.map(blog => (
          <article
            key={blog.slug}
            className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition"
          >
            <div className="flex flex-col md:flex-row gap-6">
              {blog.frontmatter.coverImage && (
                <div className="md:w-64 flex-shrink-0">
                  <img
                    src={blog.frontmatter.coverImage}
                    alt={blog.frontmatter.title}
                    className="w-full h-48 md:h-full object-cover rounded-lg"
                  />
                </div>
              )}
              <div className="flex-1">
                <div className="flex flex-wrap gap-2 mb-3">
                  {blog.frontmatter.tags.map(tag => (
                    <span
                      key={tag}
                      className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <Link href={`/blog/${blog.slug}`}>
                  <h2 className="text-2xl font-bold mb-2 hover:text-blue-600 transition">
                    {blog.frontmatter.title}
                  </h2>
                </Link>
                <p className="text-gray-600 mb-4">{blog.frontmatter.description}</p>
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span>{new Date(blog.frontmatter.date).toLocaleDateString()}</span>
                  <span>•</span>
                  <span>{blog.frontmatter.readingTime} min read</span>
                  {blog.frontmatter.category && (
                    <>
                      <span>•</span>
                      <span>{blog.frontmatter.category}</span>
                    </>
                  )}
                </div>
                <Link
                  href={`/blog/${blog.slug}`}
                  className="inline-block mt-4 text-blue-600 hover:text-blue-800 font-medium"
                >
                  Read more →
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      {blogs.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No blog posts yet. Check back soon!</p>
        </div>
      )}
    </div>
  )
}
