import { ArrowUpRight } from 'lucide-react'
import type { ReactNode } from 'react'

type Variant = 'primary' | 'outline' | 'outlineLight' | 'solidDark'

interface ButtonProps {
  href: string
  children: ReactNode
  variant?: Variant
  external?: boolean
  className?: string
  withArrow?: boolean
}

const variants: Record<Variant, string> = {
  primary:
    'bg-neon text-charcoal hover:bg-white focus-visible:bg-white',
  outline:
    'border border-white/25 text-white hover:border-neon hover:text-neon',
  outlineLight:
    'border border-charcoal/25 text-charcoal hover:border-neon hover:bg-neon hover:text-charcoal',
  solidDark:
    'bg-charcoal text-white hover:bg-neon hover:text-charcoal',
}

export function Button({
  href,
  children,
  variant = 'primary',
  external = false,
  className = '',
  withArrow = true,
}: ButtonProps) {
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-display text-sm font-medium tracking-wide transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 ${variants[variant]} ${className}`}
    >
      <span>{children}</span>
      {withArrow && (
        <ArrowUpRight
          aria-hidden="true"
          size={16}
          className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
        />
      )}
    </a>
  )
}
