import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AI Agents Blog',
  description: 'Exploring the world of AI agents and automation',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen flex flex-col">
          <header className="border-b border-gray-200 bg-white">
            <div className="container mx-auto px-4 py-6">
              <nav className="flex items-center justify-between">
                <a href="/" className="text-2xl font-bold text-gray-900">
                  AI Agents Blog
                </a>
                <div className="flex gap-6">
                  <a href="/blog" className="text-gray-600 hover:text-gray-900">
                    Blog
                  </a>
                  <a href="/about" className="text-gray-600 hover:text-gray-900">
                    About
                  </a>
                </div>
              </nav>
            </div>
          </header>
          <main className="flex-1">
            {children}
          </main>
          <footer className="border-t border-gray-200 bg-gray-50 py-8">
            <div className="container mx-auto px-4 text-center text-gray-600">
              <p>&copy; 2026 AI Agents Blog. All rights reserved.</p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  )
}
