import { profile } from '../data/profile'

// Cut-out photo inside a lit arch; the backdrop is CSS, so it can be recoloured.
export default function Portrait() {
  return (
    <div className="portrait">
      <img src="/portrait.webp" alt={`Portrait of ${profile.name}`} width="484" height="620" />
    </div>
  )
}
