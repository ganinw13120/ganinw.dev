// Hand-drawn decorations: a loose oval drawn around a link, and a swoosh underline.
// The paths are drawn on hover via stroke-dashoffset.

export function OvalLink({ href, children, external, className = '', ...rest }) {
  const ext = external ? { target: '_blank', rel: 'noreferrer' } : {}
  return (
    <a href={href} className={`oval-link ${className}`} {...ext} {...rest}>
      <span>{children}</span>
      <svg viewBox="0 0 200 64" preserveAspectRatio="none" aria-hidden="true" className="oval-svg">
        <path
          d="M118 6C64 2 12 12 6 32c-5 17 40 27 96 26 54-1 94-11 92-28C192 13 150 5 96 7 70 8 48 12 34 17"
          pathLength="1"
        />
      </svg>
    </a>
  )
}

export function SwooshLink({ href, children, external, className = '', ...rest }) {
  const ext = external ? { target: '_blank', rel: 'noreferrer' } : {}
  return (
    <a href={href} className={`swoosh-link ${className}`} {...ext} {...rest}>
      <span>{children}</span>
      <svg viewBox="0 0 200 16" preserveAspectRatio="none" aria-hidden="true" className="swoosh-svg">
        <path d="M2 10C40 5 92 3 140 5c22 1 42 3 56 6" pathLength="1" />
      </svg>
    </a>
  )
}
