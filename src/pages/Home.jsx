import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import { SeeMore } from '../components/ExplorePanel'
import { Stats, Reveal, AwardCard, PublicationCard, useMeta } from '../components/ui'
import { profile, stats, subjects, qualifications, awards } from '../data/profile'
import { publications } from '../data/publications'

const Section = ({ title, lead, group, children, tone = '' }) => (
  <section className={`section ${tone}`}>
    <Reveal className="wrap">
      <div className="split"><h2>{title}</h2><p>{lead}</p></div>
      {children}
      <SeeMore group={group} />
    </Reveal>
  </section>
)

export default function Home() {
  useMeta('', `${profile.name}, ${profile.role} at ${profile.college}: teaching, research, books and academic engagements.`)
  const recent = publications.filter((p) => p.year).sort((a, b) => b.year - a.year).slice(0, 3)
  return (
    <>
      <Hero />
      <Stats items={stats} />
      <Section title="An academic journey" lead={profile.summary} group="about">
        <ul className="chips">{qualifications.map(([d, , y]) => <li key={d}><b>{d}</b> {y}</li>)}</ul>
      </Section>
      <Section title="Research" lead="Journal articles, conference papers and book chapters on consumer behaviour, work life, women entrepreneurs, e-learning and solar energy adoption." group="research" tone="white">
        {recent.map((p) => <PublicationCard key={p.key} p={p} />)}
      </Section>
      <Section title="Teaching" lead="Accounting, management, marketing, banking and company law for commerce students." group="teaching">
        <ul className="chips">{subjects.map((s) => <li key={s}>{s}</li>)}</ul>
      </Section>
      <Section title="Achievements" lead="Recognition for teaching, e-content and work as a resource person." group="achievements" tone="white">
        <div className="grid">{awards.slice(0, 3).map((a) => <AwardCard key={a[1]} award={a} />)}</div>
      </Section>
      <section className="section navy">
        <Reveal className="wrap split">
          <h2>{profile.channel}</h2>
          <div><p>{profile.videos} educational videos in accounting and commerce, freely available to students.</p>
            <div className="actions"><a className="btn gold" href={profile.youtube} target="_blank" rel="noreferrer">Visit YouTube channel</a><Link className="btn ghost" to="/digital-learning">About e-learning</Link></div></div>
        </Reveal>
      </section>
    </>
  )
}
