// Infinite horizontal ticker. Content is rendered twice and shifted by -50%
// so the loop is seamless. `repeat` fills wide screens when content is short.
export default function Marquee({ children, speed = 40, reverse = false, repeat = 2, className = '' }) {
  const group = (
    <div className="marquee-group">
      {Array.from({ length: repeat }).map((_, i) => (
        <div className="marquee-item" key={i}>
          {children}
        </div>
      ))}
    </div>
  )
  return (
    <div className={`marquee ${className}`}>
      <div
        className="marquee-track"
        style={{ animationDuration: `${speed}s`, animationDirection: reverse ? 'reverse' : 'normal' }}
      >
        {group}
        <div aria-hidden="true" className="marquee-group">
          {Array.from({ length: repeat }).map((_, i) => (
            <div className="marquee-item" key={i}>
              {children}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
