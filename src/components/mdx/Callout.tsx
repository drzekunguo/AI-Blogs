import React from 'react'

interface CalloutProps {
  children: React.ReactNode
  type?: 'info' | 'warning' | 'error' | 'success'
}

const typeStyles = {
  info: 'bg-blue-50 border-blue-200 text-blue-900',
  warning: 'bg-yellow-50 border-yellow-200 text-yellow-900',
  error: 'bg-red-50 border-red-200 text-red-900',
  success: 'bg-green-50 border-green-200 text-green-900',
}

const iconStyles = {
  info: '💡',
  warning: '⚠️',
  error: '🚫',
  success: '✅',
}

export function Callout({ children, type = 'info' }: CalloutProps) {
  return (
    <div className={`my-6 rounded-lg border p-4 ${typeStyles[type]}`}>
      <div className="flex gap-3">
        <span className="text-xl">{iconStyles[type]}</span>
        <div className="flex-1 [&>*:first-child]:mt-0 [&>*:last-child]:mb-0">
          {children}
        </div>
      </div>
    </div>
  )
}
