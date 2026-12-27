import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import { SeeMore } from '../components/ExplorePanel'
import { Stats, Reveal, AwardCard, useMeta } from '../components/ui'
import { Ticker, Journey, Bookshelf, YearExplorer, Subjects } from '../components/Showcase'
import { profile, stats, awards } from '../data/profile'
import { publications } from '../data/publications'

const Section = ({ title, lead, group, children, tone = '' }) => (
  <section className={`section ${tone}`}>
    <Reveal className="wrap">
      <div className="head"><h2>{title}</h2><p>{lead}</p></div>
      {children}
      {group && <SeeMore group={group} />}
    </Reveal>
  </section>
)

const themes = ['Solar', 'Consumer', 'Bank', 'Stress', 'Women']
const count = (word) => publications.filter((p) => p.title.toLowerCase().includes(word.toLowerCase())).length

export default function Home() {
  useMeta('', `${profile.name}, ${profile.role} at ${profile.college}: teaching, research, books and academic engagements.`)
  const [first, ...rest] = publications.filter((p) => p.year).sort((a, b) => b.year - a.year).slice(0, 4)
  return (
    <>
      <Hero />
      <Ticker />
      <Stats items={stats} />
      <Section title="An academic journey" lead={profile.summary} group="about">
        <Journey />
      </Section>
      <Section title="Research" lead="Journal articles, conference papers and book chapters on consumer behaviour, work life, women entrepreneurs, e-learning and solar energy adoption." group="research" tone="white">
        <div className="feature">
          <article>
            <span className="big-year">{first.year}</span>
            <h3>{first.title}</h3>
            <p><em>{first.venue}</em></p>
            <p>{first.id}</p>
          </article>
          <ol>{rest.map((p) => <li key={p.key}><span>{p.year}</span><h3>{p.title}</h3><p><em>{p.venue}</em></p></li>)}</ol>
        </div>
        <div className="themes">
          <p>Browse by theme</p>
          {themes.map((t) => <Link key={t} to={`/publications?q=${t}`}>{t} <small>{count(t)}</small></Link>)}
        </div>
      </Section>
      <Section title="From her bookshelf" lead="Textbooks for commerce and management students, published with Charulatha Publications.">
        <Bookshelf />
        <div className="see-more"><Link className="btn outline" to="/books">View all books</Link></div>
      </Section>
      <Section title="Teaching" lead="Twelve subjects across accounting, management and law." group="teaching" tone="white">
        <Subjects />
      </Section>
      <Section title="Invited to speak" lead="Guest lectures, FDP sessions and chairing, year by year. Choose a year." tone="navy">
        <YearExplorer />
      </Section>
      <Section title="Achievements" lead="Recognition for teaching, e-content and work as a resource person." group="achievements">
        <div className="award-grid">{awards.slice(0, 4).map((a) => <AwardCard key={a[1]} award={a} />)}</div>
      </Section>
      <section className="section navy channel-band">
        <Reveal className="wrap">
          <b>{profile.videos}</b>
          <div>
            <h2>{profile.channel}</h2>
            <p>Educational videos in accounting and commerce for students.</p>
            <div className="actions"><a className="btn gold" href={profile.youtube} target="_blank" rel="noreferrer">Visit YouTube channel</a><Link className="btn ghost" to="/digital-learning">About e-learning</Link></div>
          </div>
        </Reveal>
      </section>
    </>
  )
}
