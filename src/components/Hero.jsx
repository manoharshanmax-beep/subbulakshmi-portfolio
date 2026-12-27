import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { profile } from '../data/profile'
import Portrait from './Portrait'

const up = (delay) => ({ initial: { opacity: 0, y: 26 }, animate: { opacity: 1, y: 0 }, transition: { delay, duration: 0.8, ease: [0.2, 0.7, 0.2, 1] } })

// A soft lamp that follows the pointer across the ledger.
const light = (e) => {
  const box = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--x', `${e.clientX - box.left}px`)
  e.currentTarget.style.setProperty('--y', `${e.clientY - box.top}px`)
}

export default function Hero() {
  return (
    <section className="hero" onPointerMove={light}>
      <div className="ledger" aria-hidden="true" />
      <div className="wrap">
        <div>
          <h1>
            {['Dr. T. S.', 'Subbulakshmi'].map((line, i) => (
              <span key={line}><motion.span initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ delay: 0.1 + i * 0.14, duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}>{line}</motion.span> </span>
            ))}
          </h1>
          <motion.div className="rule" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.5, duration: 0.9 }} />
          <motion.p className="role" {...up(0.2)}>{profile.role}<br />{profile.college}</motion.p>
          <motion.p className="intro" {...up(0.3)}>A commerce teacher and research guide whose work spans classroom teaching, research on consumers, workplaces and solar energy adoption, and academic mentorship of doctoral scholars.</motion.p>
          <motion.div className="actions" {...up(0.4)}>
            <Link className="btn gold" to="/about">Explore my profile</Link>
            <Link className="btn ghost" to="/publications">View research</Link>
          </motion.div>
        </div>
        <motion.figure {...up(0.25)}>
          <Portrait />
          <svg className="seal" viewBox="0 0 160 160" aria-hidden="true">
            <circle cx="80" cy="80" r="79" />
            <circle cx="80" cy="80" r="50" className="inner" />
            <path id="ring" d="M80 80m-62 0a62 62 0 1 1 124 0a62 62 0 1 1-124 0" fill="none" />
            <text><textPath href="#ring" textLength="386">Commerce · Research · Mentorship · Teaching ·</textPath></text>
          </svg>
          <span className="seal-mark" aria-hidden="true"><b>Ph.D</b>2016</span>
        </motion.figure>
      </div>
    </section>
  )
}
