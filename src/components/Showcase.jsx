import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { engagements, formatDate } from '../data/engagements'
import { books, qualifications, subjectGroups } from '../data/profile'

// Recent talk topics, scrolling like a market ticker.
export function Ticker() {
  const [paused, setPaused] = useState(false)
  const items = engagements.slice(0, 10)
  return (
    <div className={`ticker${paused ? ' paused' : ''}`}>
      <div className="track">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} aria-label={copy ? undefined : 'Recent talk topics'}>
            {items.map((e) => <li key={e.key}><Link tabIndex={copy ? -1 : 0} to={`/resource-person?q=${encodeURIComponent(e.topic)}`}>{e.topic}</Link></li>)}
          </ul>
        ))}
      </div>
      <button onClick={() => setPaused(!paused)} aria-label={paused ? 'Play ticker' : 'Pause ticker'}>{paused ? '▶' : '❚❚'}</button>
    </div>
  )
}

export function Journey() {
  const year = (q) => Number(q[2].slice(-4))
  const path = [...qualifications].sort((a, b) => year(a) - year(b))
  const [chosen, setChosen] = useState('Ph.D')
  const [degree, place, when, mark] = path.find((q) => q[0] === chosen)
  return (
    <div className="journey">
      <ol>
        {path.map((q) => (
          <li key={q[0]}><button aria-pressed={q[0] === chosen} onClick={() => setChosen(q[0])}><span>{year(q)}</span><b>{q[0]}</b></button></li>
        ))}
      </ol>
      <motion.p key={chosen} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} aria-live="polite">
        <strong>{degree}</strong>, {when}. {place}.{mark && ` Marks: ${mark}.`}
      </motion.p>
    </div>
  )
}

export function Bookshelf() {
  return (
    <ul className="shelf">
      {books.map(([title, co], i) => (
        <li key={title + co}><Link to="/books" className={`spine s${i % 4}`} style={{ '--h': `${[272, 248, 290, 260, 280][i % 5]}px` }} title={co ? `${title}, with ${co}` : title}><span>{title}</span></Link></li>
      ))}
    </ul>
  )
}

const years = [...new Set(engagements.map((e) => e.year))].sort()
const inYear = (y) => engagements.filter((e) => String(e.year) === String(y))
const most = Math.max(...years.map((y) => inYear(y).length))

export function YearChart({ value, onSelect }) {
  return (
    <div className="chart" role="group" aria-label="Academic engagements by year">
      {years.map((y) => (
        <button key={y} aria-pressed={String(y) === value} aria-label={`${y}: ${inYear(y).length} engagements`} onClick={() => onSelect(String(y))}>
          <b>{inYear(y).length}</b>
          <motion.i initial={{ height: 0 }} whileInView={{ height: (inYear(y).length / most) * 150 }} viewport={{ once: true }} transition={{ duration: 0.8 }} />
          <span>{y}</span>
        </button>
      ))}
    </div>
  )
}

export function YearExplorer() {
  const [year, setYear] = useState(String(years.find((y) => inYear(y).length === most)))
  return (
    <div className="explorer">
      <YearChart value={year} onSelect={setYear} />
      <motion.div key={year} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} aria-live="polite">
        <h3>Highlights of {year}</h3>
        <ul>{inYear(year).slice(0, 4).map((e) => <li key={e.key}><strong>{e.topic}</strong><span>{e.place}, {formatDate(e.date)}</span></li>)}</ul>
        <Link className="btn gold" to={`/resource-person?year=${year}`}>See all {inYear(year).length} from {year}</Link>
      </motion.div>
    </div>
  )
}

export const Subjects = () => (
  <div className="subjects">
    {subjectGroups.map(([group, list]) => (
      <section key={group}>
        <h3>{group}</h3>
        <ul>{list.map((s) => <li key={s}>{s}</li>)}</ul>
      </section>
    ))}
  </div>
)

export function Stages({ status }) {
  const steps = ['Registered', 'Submitted', 'Awarded']
  const at = steps.findIndex((s) => status.startsWith(s))
  return (
    <ol className="stages" aria-hidden="true">
      {steps.map((s, i) => <li key={s} className={i <= at ? 'done' : ''}>{s}</li>)}
    </ol>
  )
}
