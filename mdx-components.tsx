import type { MDXComponents } from 'mdx/types'
import { CodeBlock } from '@/components/mdx/CodeBlock'
import { Image } from '@/components/mdx/Image'
import { Video } from '@/components/mdx/Video'
import { Callout } from '@/components/mdx/Callout'
import { Note } from '@/components/mdx/Note'

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ...components,
    CodeBlock,
    Image,
    Video,
    Callout,
    Note,
    // Override default components with custom styles
    h1: ({ children }) => (
      <h1 className="text-4xl font-bold mt-8 mb-4 text-gray-900">{children}</h1>
    ),
    h2: ({ children }) => (
      <h2 className="text-3xl font-bold mt-6 mb-3 text-gray-900">{children}</h2>
    ),
    h3: ({ children }) => (
      <h3 className="text-2xl font-semibold mt-5 mb-2 text-gray-900">{children}</h3>
    ),
    p: ({ children }) => (
      <p className="my-4 leading-7 text-gray-700">{children}</p>
    ),
    ul: ({ children }) => (
      <ul className="my-4 list-disc list-inside space-y-2 text-gray-700">{children}</ul>
    ),
    ol: ({ children }) => (
      <ol className="my-4 list-decimal list-inside space-y-2 text-gray-700">{children}</ol>
    ),
    li: ({ children }) => (
      <li className="ml-4">{children}</li>
    ),
    a: ({ href, children }) => (
      <a
        href={href}
        className="text-blue-600 hover:text-blue-800 underline"
        target={href?.startsWith('http') ? '_blank' : undefined}
        rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}
      >
        {children}
      </a>
    ),
    blockquote: ({ children }) => (
      <blockquote className="my-4 border-l-4 border-gray-300 pl-4 italic text-gray-700">
        {children}
      </blockquote>
    ),
    code: ({ children }) => (
      <code className="bg-gray-100 rounded px-1.5 py-0.5 text-sm font-mono text-gray-800">
        {children}
      </code>
    ),
    pre: ({ children }) => (
      <pre className="my-4 overflow-x-auto rounded-lg bg-gray-900 p-4">
        {children}
      </pre>
    ),
  }
}
