// From Uiverse.io by uiverse-astronaut - https://uiverse.io/uiverse-astronaut/sour-lizard-17
// MIT License. Frosted pill with a charcoal icon chip.
import type { ReactNode } from 'react'
import './uv-aether.css'

type Props = {
  children: ReactNode
  className?: string
  href?: string
  onClick?: () => void
}

export default function UvAetherButton({ children, className, href, onClick }: Props) {
  const cls = className ? `uv-aether ${className}` : 'uv-aether'
  const chip = (
    <span className="uv-aether__chip" aria-hidden>
      <svg viewBox="0 0 26 12" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M0 6h24M18 1l6 5-6 5" />
      </svg>
    </span>
  )
  if (href) {
    return (
      <a className={cls} href={href} target="_blank" rel="noreferrer">
        <span>{children}</span>
        {chip}
      </a>
    )
  }
  return (
    <button type="button" className={cls} onClick={onClick}>
      <span>{children}</span>
      {chip}
    </button>
  )
}
