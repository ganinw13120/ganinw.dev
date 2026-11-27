// Simple geometric SVG shapes used as decorative "stickers" across the page.

function polygonPoints(sides, r, inner = null, rotate = 0) {
  const pts = []
  const count = inner ? sides * 2 : sides
  for (let i = 0; i < count; i++) {
    const radius = inner && i % 2 ? inner : r
    const a = (Math.PI * 2 * i) / count + rotate - Math.PI / 2
    pts.push(`${(50 + radius * Math.cos(a)).toFixed(2)},${(50 + radius * Math.sin(a)).toFixed(2)}`)
  }
  return pts.join(' ')
}

function scallopPath(bumps, r, depth) {
  let d = ''
  const steps = bumps * 12
  for (let i = 0; i <= steps; i++) {
    const a = (Math.PI * 2 * i) / steps
    const radius = r + depth * Math.cos(a * bumps)
    const x = 50 + radius * Math.cos(a)
    const y = 50 + radius * Math.sin(a)
    d += `${i ? 'L' : 'M'}${x.toFixed(2)},${y.toFixed(2)}`
  }
  return d + 'Z'
}

const SHAPES = {
  burst: (c) => <polygon points={polygonPoints(16, 50, 30)} fill={c} />,
  star: (c) => <polygon points={polygonPoints(20, 50, 38)} fill={c} />,
  octagon: (c) => <polygon points={polygonPoints(8, 50, null, Math.PI / 8)} fill={c} />,
  flower: (c) => <path d={scallopPath(12, 44, 5)} fill={c} />,
  petals: (c) => <path d={scallopPath(4, 38, 12)} fill={c} />,
  rays: (c) => (
    <g stroke={c} strokeWidth="7" strokeLinecap="butt">
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (Math.PI * i) / 12
        return (
          <line
            key={i}
            x1={50 - 48 * Math.cos(a)}
            y1={50 - 48 * Math.sin(a)}
            x2={50 + 48 * Math.cos(a)}
            y2={50 + 48 * Math.sin(a)}
          />
        )
      })}
    </g>
  ),
}

export default function Shape({ type = 'burst', color = 'currentColor', className = '', size, style }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={`shape ${className}`}
      width={size}
      height={size}
      style={style}
      aria-hidden="true"
    >
      {SHAPES[type](color)}
    </svg>
  )
}

export const SHAPE_TYPES = Object.keys(SHAPES)
