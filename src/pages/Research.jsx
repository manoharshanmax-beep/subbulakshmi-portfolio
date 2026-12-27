import { useSearchParams } from 'react-router-dom'
import { useState } from 'react'
import { Page, PublicationCard } from '../components/ui'
import { Search, Select, Paged } from '../components/Filters'
import { YearChart } from '../components/Showcase'
import { publications, categories } from '../data/publications'
import { engagements, formatDate } from '../data/engagements'

const unique = (list) => [...new Set(list)]
const has = (obj, q) => Object.values(obj).join(' ').toLowerCase().includes(q.trim().toLowerCase())

export function Publications() {
  const [params, setParams] = useSearchParams()
  const type = categories.find((c) => c[0] === params.get('type')) || categories[0]
  const [q, setQ] = useState(params.get('q') ?? '')
  const [year, setYear] = useState('')
  const items = publications
    .filter((p) => type[2](p) && has(p, q) && (!year || String(p.year ?? 'Not stated') === year))
    .sort((a, b) => (b.year ?? 0) - (a.year ?? 0))
  const years = unique(publications.map((p) => p.year).filter(Boolean)).sort((a, b) => b - a).map(String)
  return (
    <Page title="Research Publications" intro="Every journal article, proceeding and chapter listed in the CV.">
      <div className="tabs" role="group" aria-label="Category">
        {categories.map(([id, label, test]) => (
          <button key={id} aria-pressed={type[0] === id} onClick={() => setParams(id === 'all' ? {} : { type: id }, { replace: true })}>{label} <small>{publications.filter(test).length}</small></button>
        ))}
      </div>
      <div className="filters">
        <Search label="Search publications" value={q} onChange={setQ} />
        <Select label="Year" value={year} onChange={setYear} options={[...years, 'Not stated']} />
      </div>
      <Paged items={items} size={8} noun="publications" resetKey={type[0] + q + year} render={(p) => <PublicationCard key={p.key} p={p} />} />
    </Page>
  )
}

export function Talks() {
  const [params] = useSearchParams()
  const [q, setQ] = useState(params.get('q') ?? '')
  const [year, setYear] = useState(params.get('year') ?? '')
  const [level, setLevel] = useState('')
  const items = engagements.filter((e) => has(e, q) && (!year || String(e.year) === year) && (!level || e.level.toLowerCase().includes(level.toLowerCase())))
  return (
    <Page title="Resource Person & Guest Lectures" intro="Invited talks, FDP sessions, chairing and judging from 2021 to 2026.">
      <YearChart value={year} onSelect={(y) => setYear(y === year ? '' : y)} />
      <div className="filters">
        <Search label="Search institution or topic" value={q} onChange={setQ} />
        <Select label="Year" value={year} onChange={setYear} options={unique(engagements.map((e) => String(e.year)))} />
        <Select label="Level" value={level} onChange={setLevel} options={['International', 'National', 'State', 'District', 'Taluk', 'College', 'Intradepartmental']} />
      </div>
      <Paged items={items} size={10} noun="engagements" resetKey={q + year + level} render={(e) => (
        <article className="row" key={e.key}>
          <span className="when">{formatDate(e.date)}</span>
          <div><h3>{e.topic}</h3><p>{e.place}</p>{e.level && <p className="tags"><span>{e.level}</span></p>}</div>
        </article>
      )} />
    </Page>
  )
}
