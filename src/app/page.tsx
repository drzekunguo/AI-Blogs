import Link from 'next/link'
import { getAllBlogs } from '@/lib/blog'

export default async function HomePage() {
  const blogs = await getAllBlogs()
  const featuredBlogs = blogs.filter(blog => blog.frontmatter.featured).slice(0, 3)
  const recentBlogs = blogs.slice(0, 6)

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl font-bold mb-4">
            Welcome to AI Agents Blog
          </h1>
          <p className="text-xl mb-8 max-w-2xl">
            Explore the cutting edge of AI agent technology, automation, and intelligent systems.
          </p>
          <Link
            href="/blog"
            className="inline-block bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
          >
            Read Blog Posts
          </Link>
        </div>
      </section>

      {/* Featured Blogs */}
      {featuredBlogs.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-8">Featured Posts</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredBlogs.map(blog => (
                <Link
                  key={blog.slug}
                  href={`/blog/${blog.slug}`}
                  className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition"
                >
                  {blog.frontmatter.coverImage && (
                    <img
                      src={blog.frontmatter.coverImage}
                      alt={blog.frontmatter.title}
                      className="w-full h-48 object-cover"
                    />
                  )}
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2">{blog.frontmatter.title}</h3>
                    <p className="text-gray-600 mb-4">{blog.frontmatter.description}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span>{new Date(blog.frontmatter.date).toLocaleDateString()}</span>
                      <span>•</span>
                      <span>{blog.frontmatter.readingTime} min read</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Recent Blogs */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8">Recent Posts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recentBlogs.map(blog => (
              <Link
                key={blog.slug}
                href={`/blog/${blog.slug}`}
                className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition"
              >
                <div className="flex flex-wrap gap-2 mb-3">
                  {blog.frontmatter.tags.slice(0, 3).map(tag => (
                    <span
                      key={tag}
                      className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-xl font-bold mb-2">{blog.frontmatter.title}</h3>
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {blog.frontmatter.description}
                </p>
                <div className="text-sm text-gray-500">
                  {new Date(blog.frontmatter.date).toLocaleDateString()}
                </div>
              </Link>
            ))}
          </div>
          {recentBlogs.length === 0 && (
            <p className="text-center text-gray-500 py-12">
              No blog posts yet. Check back soon!
            </p>
          )}
        </div>
      </section>
    </div>
  )
}
