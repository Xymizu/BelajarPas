interface WordmarkProps {
  variant?: 'hero' | 'small'
  className?: string
}

export function Wordmark({ variant = 'hero', className = '' }: WordmarkProps) {
  const isHero = variant === 'hero'
  const Tag = isHero ? 'h1' : 'p'

  return (
    <Tag className={`wordmark-lockup ${isHero ? 'wordmark-hero' : 'wordmark-sm'} ${className}`}>
      <span className="wordmark-word">Belajar</span>
      <span className="wordmark-pill">Pas!</span>
    </Tag>
  )
}
