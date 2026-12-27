import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { profile } from '../data/profile'

const up = (delay) => ({ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { delay, duration: 0.7 } })

export default function Hero() {
  return (
    <section className="hero">
      <div className="ledger" aria-hidden="true" />
      <div className="wrap">
        <div>
          <motion.h1 {...up(0.05)}>{profile.name}</motion.h1>
          <motion.p className="role" {...up(0.15)}>{profile.role}<br />{profile.college}</motion.p>
          <motion.p {...up(0.25)}>A commerce teacher and research guide whose work spans classroom teaching, research on consumers, workplaces and solar energy adoption, and academic mentorship of doctoral scholars.</motion.p>
          <motion.div className="actions" {...up(0.35)}>
            <Link className="btn gold" to="/about">Explore my profile</Link>
            <Link className="btn ghost" to="/publications">View research</Link>
          </motion.div>
        </div>
        <motion.figure {...up(0.2)}><img src="/portrait.jpg" alt={`Portrait of ${profile.name}`} width="242" height="310" /></motion.figure>
      </div>
    </section>
  )
}
