import { Link } from 'react-router-dom'
import { pages } from '../data/site'
import { profile } from '../data/profile'

export default function Footer() {
  return (
    <footer>
      <p className="signature wrap" aria-hidden="true">Subbulakshmi</p>
      <div className="wrap">
        <div><h2>{profile.name}</h2><p>{profile.role}<br />{profile.college}</p>
          <p><a href={`mailto:${profile.email}`}>{profile.email}</a><br /><a href={profile.youtube} target="_blank" rel="noreferrer">YouTube: {profile.channel}</a></p></div>
        <ul>{Object.values(pages).filter(([to]) => !/[?#]/.test(to)).map(([to, name]) => <li key={to}><Link to={to}>{name}</Link></li>)}</ul>
      </div>
    </footer>
  )
}
