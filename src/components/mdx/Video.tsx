import React from 'react'

interface VideoProps {
  src: string
  title?: string
}

export function Video({ src, title = 'Video' }: VideoProps) {
  return (
    <div className="my-8">
      <div className="relative aspect-video overflow-hidden rounded-lg border border-gray-200">
        <iframe
          src={src}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      </div>
    </div>
  )
}
