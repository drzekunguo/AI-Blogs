export interface BlogFrontmatter {
  title: string
  slug: string
  date: string
  lastModified?: string
  description: string
  tags: string[]
  category: string
  readingTime: number
  featured?: boolean
  coverImage?: string
  status: 'draft' | 'published'
  author?: string
  seo?: {
    keywords: string[]
    ogImage?: string
  }
  leadGeneration?: {
    targetAudience: string[]
    technologies: string[]
    industries: string[]
  }
}

export interface BlogMetadata extends BlogFrontmatter {
  views?: number
  likes?: number
}

export interface BlogPost {
  slug: string
  frontmatter: BlogFrontmatter
  content: string
}
