import React from 'react'

interface CodeBlockProps {
  children?: React.ReactNode
  language?: string
  filename?: string
  showLineNumbers?: boolean
  className?: string
}

export function CodeBlock({
  children,
  language,
  filename,
  showLineNumbers = false,
  className = '',
}: CodeBlockProps) {
  return (
    <div className="my-6 overflow-hidden rounded-lg border border-gray-200 bg-gray-50">
      {filename && (
        <div className="flex items-center gap-2 border-b border-gray-200 bg-gray-100 px-4 py-2">
          <div className="flex gap-1.5">
            <div className="h-3 w-3 rounded-full bg-red-500" />
            <div className="h-3 w-3 rounded-full bg-yellow-500" />
            <div className="h-3 w-3 rounded-full bg-green-500" />
          </div>
          <span className="text-sm font-mono text-gray-600">{filename}</span>
        </div>
      )}
      <div className="overflow-x-auto">
        <pre className={`p-4 ${className}`}>
          <code
            className={language ? `language-${language}` : ''}
            data-line-numbers={showLineNumbers}
          >
            {children}
          </code>
        </pre>
      </div>
    </div>
  )
}
