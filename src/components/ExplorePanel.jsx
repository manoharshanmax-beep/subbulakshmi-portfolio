import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { groups, pages } from '../data/site'
import Icon from './Icon'

// Native <dialog> gives focus trapping, Esc to close and focus return.
export default function ExplorePanel({ group, onClose }) {
  const ref = useRef(null)
  const [title, keys] = groups[group]
  useEffect(() => { ref.current.showModal(); return () => ref.current?.close() }, [])
  return (
    <dialog ref={ref} className="panel" aria-label={`Explore ${title}`} onCancel={(e) => { e.preventDefault(); onClose() }} onClick={(e) => e.target === ref.current && onClose()}>
      <motion.div className="panel-body" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.35 }}>
        <header>
          <h2>Explore {title.toLowerCase()}</h2>
          <button className="icon-btn" onClick={onClose} aria-label="Close"><Icon name="close" /></button>
        </header>
        <ul className="dest">
          {keys.map((k, i) => {
            const [to, name, text, icon] = pages[k]
            return (
              <motion.li key={k} initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.08 + i * 0.05 }}>
                <Link to={to} onClick={onClose}>
                  <Icon name={icon} size={28} />
                  <strong>{name}</strong>
                  <span>{text}</span>
                  <i><Icon name="arrow" /></i>
                </Link>
              </motion.li>
            )
          })}
        </ul>
      </motion.div>
    </dialog>
  )
}

export function SeeMore({ group }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="see-more">
      <button className="btn" onClick={() => setOpen(true)} aria-haspopup="dialog">See more {group === 'about' ? 'about her' : `about ${groups[group][0].toLowerCase()}`}</button>
      {open && <ExplorePanel group={group} onClose={() => setOpen(false)} />}
    </div>
  )
}
