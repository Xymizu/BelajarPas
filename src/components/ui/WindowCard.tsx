import type { ReactNode } from 'react'

interface WindowCardProps {
  children: ReactNode
  className?: string
  bodyClassName?: string
}

export function WindowCard({ children, className = '', bodyClassName = '' }: WindowCardProps) {
  return (
    <div className={`w-full overflow-hidden rounded-card border-[3px] border-ink bg-cream shadow-hard ${className}`}>
      <div aria-hidden="true" className="flex h-9 items-center gap-1.5 border-b-[3px] border-ink px-3">
        <span className="h-3 w-3 rounded-full bg-ink" />
        <span className="h-3 w-3 rounded-full border-2 border-ink" />
        <span className="h-3 w-3 rounded-full border-2 border-ink" />
      </div>
      <div className={`text-center ${bodyClassName}`}>{children}</div>
    </div>
  )
}
