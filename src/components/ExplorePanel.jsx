import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { groups, pages } from '../data/site'
import Icon from './Icon'

// Native <dialog> gives focus trapping, Esc to close and focus return.
export default function ExplorePanel({ group, onClose }) {
  const ref = useRef(null)
  const [title, line, keys] = groups[group]
  useEffect(() => { ref.current.showModal(); return () => ref.current?.close() }, [])
  return (
    <dialog ref={ref} className="panel" aria-label={`Explore ${title}`} onCancel={(e) => { e.preventDefault(); onClose() }} onClick={(e) => e.target === ref.current && onClose()}>
      <motion.div className="panel-body" initial={{ y: 60, opacity: 0, scale: 0.97 }} animate={{ y: 0, opacity: 1, scale: 1 }} transition={{ duration: 0.4, ease: [0.2, 0.7, 0.2, 1] }}>
        <header>
          <h2>{title}</h2>
          <p>{line}</p>
          <button className="icon-btn" onClick={onClose} aria-label="Close" autoFocus><Icon name="close" /></button>
        </header>
        <ul className="dest">
          {keys.map((k, i) => {
            const [to, name, text, icon] = pages[k]
            return (
              <motion.li key={k} initial={{ x: 24, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.1 + i * 0.06 }}>
                <Link to={to} onClick={onClose}>
                  <Icon name={icon} size={26} />
                  <strong>{name}</strong>
                  <span>{text}</span>
                  <i><Icon name="arrow" size={18} /></i>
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
      <button className="btn more" onClick={() => setOpen(true)} aria-haspopup="dialog">
        See more {group === 'about' ? 'about her' : `about ${groups[group][0].toLowerCase()}`}
        <span aria-hidden="true">+</span>
      </button>
      {open && <ExplorePanel group={group} onClose={() => setOpen(false)} />}
    </div>
  )
}
