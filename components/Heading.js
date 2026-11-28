import Reveal from './Reveal'

// Large uppercase heading whose lines are staggered across the page, with an
// optional script kicker and a section number placed on one of the lines.
//
// lines: [{ text, indent }]  — indent is a % of the row width
// number: { value, line, align }  — rendered on that line, aligned left/right
export default function Heading({ kicker, lines, number, label, tone = '' }) {
  return (
    <div className={`stagger ${tone}`}>
      {kicker && <p className="script stagger-kicker">{kicker}</p>}
      <h2 className="stagger-title">
        {lines.map((line, i) => (
          <Reveal as="span" key={i} className="stagger-line" delay={i * 90}>
            <span style={{ marginLeft: `${line.indent || 0}%` }}>{line.text}</span>
            {number && number.line === i && (
              <span className={`stagger-num stagger-num--${number.align || 'right'}`} aria-hidden="true">
                {number.value}
              </span>
            )}
          </Reveal>
        ))}
      </h2>
      {label && <p className="stagger-label">{label}</p>}
    </div>
  )
}
