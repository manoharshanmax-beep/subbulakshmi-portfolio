import { useState } from 'react'

export function Search({ value, onChange, label }) {
  return <label className="field grow"><span>{label}</span><input type="search" value={value} onChange={(e) => onChange(e.target.value)} placeholder="Type a keyword" /></label>
}

export function Select({ value, onChange, label, options }) {
  return (
    <label className="field"><span>{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">All</option>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </label>
  )
}

export function Paged({ items, size, resetKey, render, noun }) {
  const [state, setState] = useState({ page: 1, resetKey })
  const pages = Math.max(1, Math.ceil(items.length / size))
  const page = state.resetKey === resetKey ? Math.min(state.page, pages) : 1
  const go = (n) => { setState({ page: n, resetKey }); document.getElementById('results').scrollIntoView() }
  return (
    <div id="results">
      <p className="count" role="status">{items.length} {noun}</p>
      {items.length === 0 && <p className="empty">Nothing matches. Clear the search box or choose "All" to see every entry.</p>}
      {items.slice((page - 1) * size, page * size).map(render)}
      {pages > 1 && (
        <nav className="pager" aria-label="Pages">
          <button disabled={page === 1} onClick={() => go(page - 1)}>Previous</button>
          <span>Page {page} of {pages}</span>
          <button disabled={page === pages} onClick={() => go(page + 1)}>Next</button>
        </nav>
      )}
    </div>
  )
}
