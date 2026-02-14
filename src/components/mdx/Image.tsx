import NextImage from 'next/image'
import React from 'react'

interface ImageProps {
  src: string
  alt: string
  caption?: string
  width?: number
  height?: number
}

export function Image({ src, alt, caption, width = 800, height = 600 }: ImageProps) {
  return (
    <figure className="my-8">
      <div className="relative overflow-hidden rounded-lg border border-gray-200">
        <NextImage
          src={src}
          alt={alt}
          width={width}
          height={height}
          className="w-full h-auto"
        />
      </div>
      {caption && (
        <figcaption className="mt-2 text-center text-sm text-gray-600">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}
