import { useState } from 'react'
import { profile } from '../data/profile'

// shortcut: no backend, so this opens the visitor's email app; use a form service if messages must send from the page.
export default function ContactForm() {
  const [sent, setSent] = useState(false)
  const submit = (e) => {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.target))
    location.href = `mailto:${profile.email}?subject=${encodeURIComponent(f.subject)}&body=${encodeURIComponent(`${f.message}\n\n${f.name}\n${f.email}`)}`
    setSent(true)
  }
  return (
    <form className="card form" onSubmit={submit}>
      <label className="field"><span>Your name</span><input name="name" required autoComplete="name" /></label>
      <label className="field"><span>Your email</span><input name="email" type="email" required autoComplete="email" /></label>
      <label className="field"><span>Subject</span><input name="subject" required /></label>
      <label className="field"><span>Message</span><textarea name="message" rows="6" required /></label>
      <button className="btn">Open in email app</button>
      {sent && <p role="status">Your email app should open with the message ready. Press send there. If nothing opened, write to {profile.email}.</p>}
    </form>
  )
}
