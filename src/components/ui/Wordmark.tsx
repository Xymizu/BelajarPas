interface WordmarkProps {
  variant?: 'hero' | 'small'
  className?: string
  as?: 'h1' | 'p' | 'div' | 'span'
}

export function Wordmark({ variant = 'hero', className = '', as }: WordmarkProps) {
  const isHero = variant === 'hero'
  const Tag = as ?? (isHero ? 'h1' : 'p')

  return (
    <Tag className={`wordmark-lockup ${isHero ? 'wordmark-hero' : 'wordmark-sm'} ${className}`}>
      <span className="wordmark-word">Belajar</span>
      <span className="wordmark-pill">Pas!</span>
    </Tag>
  )
}
