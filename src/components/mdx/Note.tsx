import React from 'react'

interface NoteProps {
  children: React.ReactNode
  type?: 'info' | 'tip' | 'important'
}

export function Note({ children, type = 'info' }: NoteProps) {
  const styles = {
    info: 'border-l-blue-500 bg-blue-50',
    tip: 'border-l-green-500 bg-green-50',
    important: 'border-l-purple-500 bg-purple-50',
  }

  const labels = {
    info: 'Note',
    tip: 'Tip',
    important: 'Important',
  }

  return (
    <div className={`my-6 border-l-4 p-4 ${styles[type]}`}>
      <p className="font-semibold text-gray-900 mb-2">{labels[type]}</p>
      <div className="text-gray-700 [&>*:first-child]:mt-0 [&>*:last-child]:mb-0">
        {children}
      </div>
    </div>
  )
}
