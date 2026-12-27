import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, useInView, animate, useReducedMotion } from 'framer-motion'
import { profile } from '../data/profile'
import { pages } from '../data/site'
import Icon from './Icon'

export function useMeta(title, description) {
  useEffect(() => {
    document.title = title ? `${title} | ${profile.name}` : `${profile.name} | ${profile.role}`
    document.querySelector('meta[name=description]').content = description
  }, [title, description])
}

export const Reveal = ({ children, className }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.05 }} transition={{ duration: 0.6 }}>{children}</motion.div>
)

export function Page({ title, intro, children }) {
  useMeta(title, `${title} of ${profile.name}, ${profile.role}, ${profile.college}. ${intro}`)
  const { pathname } = useLocation()
  const icon = Object.values(pages).find(([to]) => to === pathname)?.[3]
  return (
    <>
      <div className="page-head">
        <div className="ledger" aria-hidden="true" />
        <div className="wrap">
          {icon && <div className="emblem" aria-hidden="true"><Icon name={icon} size={150} /></div>}
          <nav aria-label="Breadcrumb" className="crumbs"><Link to="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">{title}</span></nav>
          <h1>{title}</h1>
          <p>{intro}</p>
        </div>
      </div>
      <div className="wrap page-body">{children}</div>
    </>
  )
}

function Count({ to }) {
  const ref = useRef(null)
  const seen = useInView(ref, { once: true })
  const still = useReducedMotion()
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!seen) return
    if (still) return setN(to)
    const a = animate(0, to, { duration: 1.6, ease: 'easeOut', onUpdate: (v) => setN(Math.round(v)) })
    return () => a.stop()
  }, [seen, still, to])
  return <span ref={ref}>{n}</span>
}

export const Stats = ({ items }) => (
  <ul className="stats wrap">
    {items.map(([n, suffix, label, to]) => (
      <li key={label}><Link to={to}><b><Count to={n} />{suffix}</b><span>{label}</span></Link></li>
    ))}
  </ul>
)

// items: [when, title, detail]
export const Timeline = ({ items }) => (
  <ol className="timeline">
    {items.map(([when, title, detail]) => (
      <li key={when + title}>
        <Reveal>
          <details open>
            <summary><span className="when">{when || 'Date not stated'}</span><strong>{title}</strong></summary>
            {detail && <p>{detail}</p>}
          </details>
        </Reveal>
      </li>
    ))}
  </ol>
)

export const AwardCard = ({ award: [when, title, by] }) => (
  <article className="award">
    <span className="medal" aria-hidden="true">{when.slice(-4)}</span>
    <div><h3>{title}</h3><p>{by}</p><time>{when}</time></div>
  </article>
)

export function PublicationCard({ p }) {
  return (
    <article className="row">
      <span className="when">{p.year ?? 'Year not stated'}</span>
      <div>
        <h3>{p.title}</h3>
        {p.venue && <p><em>{p.venue}</em></p>}
        {p.organiser && <p>Organised by {p.organiser}</p>}
        <p className="tags">
          <span>{p.kind}</span>
          {p.ugc && <span>UGC-listed</span>}
          {p.level && <span>{p.level}</span>}
          {p.id && <span>{p.id}</span>}
        </p>
      </div>
    </article>
  )
}
