export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl">
      <h1 className="text-4xl font-bold mb-6">About AI Agents Blog</h1>

      <div className="prose prose-lg">
        <p className="text-xl text-gray-600 mb-8">
          Welcome to AI Agents Blog - your premier destination for exploring the cutting edge of
          artificial intelligence and autonomous systems.
        </p>

        <h2 className="text-2xl font-bold mt-8 mb-4">Our Mission</h2>
        <p>
          We're dedicated to demystifying AI agent technology and making it accessible to everyone.
          Whether you're a developer, researcher, or simply curious about AI, you'll find valuable
          insights and practical knowledge here.
        </p>

        <h2 className="text-2xl font-bold mt-8 mb-4">What We Cover</h2>
        <ul className="list-disc list-inside space-y-2 mb-8">
          <li>AI agent architectures and design patterns</li>
          <li>Practical tutorials and code examples</li>
          <li>Latest developments in LLMs and autonomous systems</li>
          <li>Real-world applications and case studies</li>
          <li>Best practices for building reliable AI agents</li>
        </ul>

        <h2 className="text-2xl font-bold mt-8 mb-4">Technology Stack</h2>
        <p>
          Our blog posts are generated using Claude AI and cover technologies including Python,
          TypeScript, React, Next.js, and various AI/ML frameworks.
        </p>

        <h2 className="text-2xl font-bold mt-8 mb-4">Get in Touch</h2>
        <p>
          Have questions or suggestions? We'd love to hear from you. Reach out through our social
          media channels or leave a comment on our blog posts.
        </p>
      </div>
    </div>
  )
}
