import React from 'react'

interface CardProps {
  children: React.ReactNode
  childrenHeader?: React.ReactNode
  title: string
  description?: string
  className?: string
}

function Card({
  children,
  childrenHeader,
  title,
  description,
  className,
}: CardProps) {
  return (
    <div className={'bg-white rounded-lg shadow overflow-hidden ' + className}>
      {/* Header */}
      <div className="p-6 border-b border-gray-200 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-medium text-gray-800">{title}</h2>
          {description && (
            <p className="text-sm text-gray-600">{description}</p>
          )}
        </div>

        {/* Slot untuk header kanan */}
        {childrenHeader && <div className="ml-4">{childrenHeader}</div>}
      </div>

      {/* Body */}
      <div className="p-6">{children}</div>
    </div>
  )
}

export default Card
