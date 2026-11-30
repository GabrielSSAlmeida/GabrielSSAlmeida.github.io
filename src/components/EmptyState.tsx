import type React from 'react'
import type { ReactNode } from 'react'

interface EmptyStateProps {
  children: ReactNode
}

export const EmptyState: React.FC<EmptyStateProps> = ({ children }) => {
  return <p className="empty-state my-3 text-center font-monospace text-body-tertiary">{children}</p>
}
