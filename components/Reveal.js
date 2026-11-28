import { createElement, useEffect, useRef, useState } from 'react'

// Fades + lifts its content into view the first time it enters the viewport.
export default function Reveal({ as = 'div', delay = 0, className = '', style, children, ...rest }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) {
      setShown(true)
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -10% 0px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return createElement(
    as,
    {
      ...rest,
      ref,
      className: `reveal ${shown ? 'is-shown' : ''} ${className}`,
      style: { transitionDelay: `${delay}ms`, ...style },
    },
    children
  )
}
