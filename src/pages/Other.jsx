import { Link } from 'react-router-dom'
import { Page, Timeline, AwardCard, Reveal } from '../components/ui'
import ContactForm from '../components/ContactForm'
import * as d from '../data/profile'

const { profile } = d
const Youtube = () => <a className="btn gold" href={profile.youtube} target="_blank" rel="noreferrer">Subscribe on YouTube</a>

export const About = () => (
  <Page title="About Me" intro={`${profile.role}, ${profile.college}.`}>
    <div className="about">
      <img src="/portrait.jpg" alt={`Portrait of ${profile.name}`} width="242" height="310" />
      <div className="prose">
        <h2>Biography</h2>
        <p>{profile.name} is an {profile.role} at {profile.college}. She holds a Ph.D from Manonmaniam Sundaranar University and has qualified SET. She has taught commerce for 14 years, guides doctoral research, has written textbooks and runs the e-learning channel {profile.channel}.</p>
        <h2>Teaching philosophy</h2>
        <p>{profile.summary}</p>
        <h2>Professional interests</h2>
        <p>Commerce education, research methodology and thesis writing, consumer behaviour, human resource practices, entrepreneurship, the stock market and e-content development.</p>
        <p><Link to="/qualifications">View academic qualifications</Link></p>
      </div>
    </div>
    <h2>Career journey</h2>
    <Timeline items={d.experience} />
  </Page>
)

export const Qualifications = () => (
  <Page title="Academic Qualifications" intro="From B.Com to doctorate.">
    <Timeline items={d.qualifications.map(([deg, where, year, mark]) => [year, deg, where + (mark ? `. Marks: ${mark}` : '')])} />
  </Page>
)

export const Experience = () => (
  <Page title="Teaching Experience" intro="14 years of experience, as recorded in the CV.">
    <Timeline items={d.experience} />
    <p><Link to="/subjects">See subjects handled</Link></p>
  </Page>
)

export const Subjects = () => (
  <Page title="Subjects Handled" intro="Courses taught to commerce students.">
    <ul className="grid">{d.subjects.map((s) => <li className="card subject" key={s}><h3>{s}</h3></li>)}</ul>
  </Page>
)

export const Guidance = () => (
  <Page title="Research Guidance" intro="Doctoral scholars and their research.">
    <h2 id="scholars">PhD scholars</h2>
    {d.scholars.map(([name, title, start, status, mode, note]) => (
      <Reveal key={name}><article className="row">
        <span className="when">Began {start}</span>
        <div><h3>{name}</h3><p>{title}</p><p className="tags"><span className="status">{status}</span><span>{mode}</span>{note && <span>{note}</span>}</p></div>
      </article></Reveal>
    ))}
    <p><Link to="/responsibilities">Doctoral committee memberships</Link></p>
  </Page>
)

export const Books = () => (
  <Page title="Books" intro="Published with Charulatha Publications.">
    <ul className="grid books">
      {d.books.map(([title, co, isbn]) => (
        <li key={title + co}><div className="cover"><h3>{title}</h3><span>{profile.name}</span></div>
          {co && <p>{co.startsWith('Written') ? co : `Co-author: ${co}`}</p>}{isbn && <p>ISBN {isbn}</p>}</li>
      ))}
    </ul>
  </Page>
)

export const Awards = () => (
  <Page title="Awards & Recognitions" intro="Honours received in 2022 and 2024.">
    <ol className="timeline">{d.awards.map((a) => <li key={a[1]}><Reveal><AwardCard award={a} /></Reveal></li>)}</ol>
  </Page>
)

export const Development = () => (
  <Page title="Faculty Development Programmes" intro="Programmes attended, oldest first.">
    <Timeline items={d.fdps} />
  </Page>
)

export const Responsibilities = () => (
  <Page title="Academic Responsibilities" intro="Committees, editorial work and memberships.">
    {Object.entries(d.responsibilities).map(([title, list]) => (
      <details className="card group" key={title} open id={title.startsWith('Editorial') ? 'editorial' : undefined}>
        <summary><h2>{title}</h2></summary>
        <ul>{list.map((x) => <li key={x}>{x}</li>)}</ul>
      </details>
    ))}
  </Page>
)

export const Programmes = () => (
  <Page title="Organised Programmes" intro="Seminars, webinars, quizzes and workshops organised or co-organised.">
    <Timeline items={d.programmes} />
    <h2>Roles outside the college</h2>
    {d.outside.map((o) => (
      <article className="row" key={o.work}><span className="when">{o.role}</span>
        <div><h3>{o.org}</h3><p>{o.work}</p>{o.link && <a href={o.link} target="_blank" rel="noreferrer">Watch the programme</a>}</div></article>
    ))}
  </Page>
)

export const Digital = () => (
  <Page title="Digital Teaching & E-Learning" intro="Video lessons and online classrooms since April 2020.">
    <div className="channel"><b>{profile.videos}</b><div><h2>{profile.channel}</h2><p>Educational videos with accounting and commerce tutorials on YouTube.</p><Youtube /></div></div>
    <h2 id="methodology">Teaching methodology</h2>
    <div className="grid">
      <article className="card"><h3>E-tutorial videos</h3><p>Tutorials on accounting and other subjects, made to help students understand better. April 2020 to date.</p></article>
      <article className="card"><h3>Google Classroom</h3><p>Five Google Classrooms used for online class communication. April 2020 to date.</p></article>
      <article className="card"><h3>E-content training</h3><p>Sessions for other faculty on e-content development and ICT tools.</p><Link to="/resource-person">See the sessions</Link></article>
    </div>
  </Page>
)

export const Contact = () => (
  <Page title="Contact" intro="For academic invitations, research enquiries and students.">
    <div className="contact">
      <div>
        <h2>{profile.name}</h2>
        <address>{profile.address}</address>
        <p>Email: {profile.email}<br />Phone: {profile.phone}</p>
        <div className="actions"><a className="btn" href={`mailto:${profile.email}`}>Send email</a><a className="btn outline" href={`tel:+91${profile.phone}`}>Call</a></div>
        <p><a href={profile.youtube} target="_blank" rel="noreferrer">YouTube: {profile.channel}</a></p>
      </div>
      <ContactForm />
    </div>
    <iframe title="Map of the address" loading="lazy" src={`https://www.google.com/maps?q=${encodeURIComponent(profile.address)}&output=embed`} />
  </Page>
)

export const NotFound = () => (
  <Page title="Page not found" intro="This address does not exist."><Link className="btn" to="/">Go to the home page</Link></Page>
)
