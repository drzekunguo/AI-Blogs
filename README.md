# AI Agents Blog

A modern blog website about AI agents, autonomous systems, and LLM technology, built with Next.js and powered by AI-generated content.

## Features

- 📝 **MDX-powered blogs** - Rich content with custom components
- 🎨 **Beautiful UI** - Tailwind CSS with responsive design
- ⚡ **Fast performance** - Next.js 14+ with App Router
- 🔍 **SEO optimized** - Dynamic metadata for all pages
- 🏷️ **Tag filtering** - Organize and discover content
- 🎯 **Syntax highlighting** - Code blocks with Shiki
- 📱 **Mobile-friendly** - Responsive across all devices

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS
- **Content**: MDX (Markdown + JSX)
- **Language**: TypeScript
- **Deployment**: Vercel (ready)

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

The website will be available at [http://localhost:3000](http://localhost:3000)

## Project Structure

```
ai-blogs/
├── content/              # Blog content
│   ├── blogs/           # MDX blog files
│   └── metadata/        # JSON metadata
├── public/              # Static assets
│   └── images/blogs/    # Blog images
├── src/
│   ├── app/            # Next.js pages
│   │   ├── blog/       # Blog routes
│   │   └── page.tsx    # Homepage
│   ├── components/
│   │   ├── blog/       # Blog UI components
│   │   └── mdx/        # Custom MDX components
│   ├── lib/
│   │   ├── blog.ts     # Blog data fetching
│   │   └── mdx.ts      # MDX processing
│   └── types/          # TypeScript types
├── mdx-components.tsx  # MDX component mapping
└── next.config.ts      # Next.js configuration
```

## Creating Blog Posts

### 1. Create MDX File

Create a new file in `content/blogs/{slug}.mdx`:

```markdown
---
title: "Your Blog Title"
slug: "your-blog-slug"
date: "2026-02-14"
description: "A brief description"
tags: ["AI", "Technology"]
category: "Tutorial"
readingTime: 10
featured: true
status: "published"
---

# Your Blog Content

Your blog content goes here...
```

### 2. Create Metadata JSON

Create `content/metadata/{slug}.json`:

```json
{
  "slug": "your-blog-slug",
  "title": "Your Blog Title",
  "date": "2026-02-14",
  "description": "A brief description",
  "tags": ["AI", "Technology"],
  "category": "Tutorial",
  "readingTime": 10,
  "featured": true,
  "status": "published"
}
```

### 3. Update Index

Add entry to `content/metadata/blogs.json`

## Custom MDX Components

Available components for use in blog posts:

### CodeBlock
```markdown
<CodeBlock language="python" filename="example.py" showLineNumbers>
```python
print("Hello World")
```
</CodeBlock>
```

### Image
```markdown
<Image
  src="/images/example.jpg"
  alt="Description"
  caption="Image caption"
  width={800}
  height={600}
/>
```

### Video
```markdown
<Video
  src="https://youtube.com/embed/..."
  title="Video title"
/>
```

### Callout
```markdown
<Callout type="info|warning|error|success">
Important information here
</Callout>
```

### Note
```markdown
<Note type="info|tip|important">
Helpful note here
</Note>
```

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Configure build settings:
   - Framework Preset: Next.js
   - Build Command: `npm run build`
   - Output Directory: `.next`
4. Deploy!

### Environment Variables

No environment variables required for basic setup.

## Future Enhancements

- [ ] Telegram bot integration for content creation
- [ ] Lead generation agent (Apollo.io integration)
- [ ] Search functionality
- [ ] Comment system
- [ ] Newsletter subscription
- [ ] Analytics integration

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
