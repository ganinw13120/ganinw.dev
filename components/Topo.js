// Decorative topographic contour lines, generated deterministically.
function contour(cx, cy, r, seed) {
  const pts = []
  const steps = 72
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * Math.PI * 2
    const wobble =
      1 + 0.16 * Math.sin(a * 3 + seed) + 0.09 * Math.sin(a * 5 + seed * 2.1) + 0.05 * Math.cos(a * 7 + seed * 0.7)
    pts.push([cx + Math.cos(a) * r * wobble, cy + Math.sin(a) * r * wobble * 0.8])
  }
  return 'M' + pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join('L') + 'Z'
}

const CENTERS = [
  [180, 220, 1.3],
  [980, 140, 2.2],
  [640, 620, 3.4],
  [1320, 560, 4.1],
]

const PATHS = CENTERS.flatMap(([cx, cy, seed]) =>
  Array.from({ length: 7 }, (_, i) => contour(cx, cy, 40 + i * 46, seed + i * 0.35))
)

export default function Topo({ className = '' }) {
  return (
    <svg className={`topo ${className}`} viewBox="0 0 1440 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {PATHS.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </svg>
  )
}
