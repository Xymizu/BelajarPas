import type { ButtonHTMLAttributes, MouseEvent } from 'react'
import { playClick } from '../../lib/sfx'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  tone?: 'cream' | 'light'
  size?: 'default' | 'small'
}

export function Button({
  tone = 'cream',
  size = 'default',
  className = '',
  type = 'button',
  children,
  onClick,
  disabled,
  ...props
}: ButtonProps) {
  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (!disabled) playClick()
    onClick?.(event)
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={handleClick}
      className={`btn-press focus-ring inline-flex w-full items-center justify-center rounded-card border-[3px] border-ink px-4 py-3 text-center font-bold leading-tight text-ink shadow-hard disabled:cursor-not-allowed disabled:border-ink/40 disabled:opacity-40 disabled:shadow-none ${
        tone === 'light' ? 'bg-green-light' : 'bg-cream'
      } ${size === 'small' ? 'min-h-14 text-[18px]' : 'min-h-16 text-[20px]'} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
