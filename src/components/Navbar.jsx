import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { groups, pages } from '../data/site'
import { profile } from '../data/profile'
import ExplorePanel from './ExplorePanel'
import Icon from './Icon'

export default function Navbar() {
  const [panel, setPanel] = useState(null)
  const [menu, setMenu] = useState(false)
  const { pathname } = useLocation()
  const active = (keys) => keys.some((k) => pages[k][0].split(/[?#]/)[0] === pathname)
  return (
    <header className="nav">
      <div className="wrap">
        <Link to="/" className="brand" onClick={() => setMenu(false)}><i aria-hidden="true">TSS</i>{profile.name}</Link>
        <nav aria-label="Main" className="desk">
          <NavLink to="/" end>Home</NavLink>
          {Object.entries(groups).map(([id, [title, , keys]]) => (
            <button key={id} className={active(keys.filter((k) => k !== 'contact')) ? 'active' : ''} onClick={() => setPanel(id)} aria-haspopup="dialog">{title}</button>
          ))}
          <NavLink to="/contact">Contact</NavLink>
        </nav>
        <button className="icon-btn burger" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-label="Menu"><Icon name={menu ? 'close' : 'menu'} /></button>
      </div>
      {menu && (
        <nav className="mobile" aria-label="Mobile" onClick={(e) => e.target.closest('a') && setMenu(false)}>
          <NavLink to="/" end>Home</NavLink>
          {Object.entries(groups).map(([id, [title, , keys]]) => (
            <details key={id} open={active(keys)}>
              <summary>{title}</summary>
              {keys.filter((k) => k !== 'contact').map((k) => <Link key={k} to={pages[k][0]}>{pages[k][1]}</Link>)}
            </details>
          ))}
          <NavLink to="/contact">Contact</NavLink>
        </nav>
      )}
      {panel && <ExplorePanel group={panel} onClose={() => setPanel(null)} />}
    </header>
  )
}
