import { useState } from 'react'
import hero from './assets/hero.jpg'
import { profile, stats, services, skills, fallbackProjects, education, softSkills, faq } from './data.js'
import { useScrollProgress, useRotating, useReveal, useGithubRepos } from './hooks.js'

const Chips = ({ items }) => (
  <div className="chips">{items.map((t) => <span key={t}>{t}</span>)}</div>
)

function Nav() {
  const [open, setOpen] = useState(false)
  const links = [['skills', 'Skills'], ['work', 'Projects'], ['about', 'About'], ['contact', 'Contact']]
  return (
    <nav className={open ? 'open' : ''}>
      <a className="logo" href="#top">Muhammad <span>Raheel.</span></a>
      <div className="l">
        {links.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}
      </div>
      <a className="pill" href="#contact">Let’s talk</a>
      <button id="mb" aria-label="Menu" onClick={() => setOpen(!open)}>☰</button>
    </nav>
  )
}

function Hero() {
  const role = useRotating(profile.roles)
  return (
    <header className="hero" id="top">
      <div>
        <div className="eyebrow">— Software engineer &amp; developer</div>
        <div className="role">{role}</div>
        <h1>Ideas into<br />impact.</h1>
        <p className="sub">Clean websites, React apps, Android apps and data-driven tools. Thoughtful code built around you.</p>
        <div className="cta">
          <a className="btn" href="#contact">Start a project ↗</a>
          <a className="btn o" href="#work">Explore my work ↗</a>
        </div>
        <div className="eyebrow">{profile.location} · Open to opportunities</div>
        <div className="soc">
          <a href={profile.github} target="_blank" rel="noopener">GitHub</a>
          <a href={`mailto:${profile.email}`}>Email</a>
          <a href={profile.whatsapp} target="_blank" rel="noopener">WhatsApp</a>
        </div>
      </div>
      <div className="ph"><img alt="Muhammad Raheel at his desk" src={hero} /><div className="sphere" /></div>
    </header>
  )
}

const Stats = () => (
  <div className="stats">{stats.map(([v, l]) => <div key={l}><b>{v}</b><span>{l}</span></div>)}</div>
)

function Services() {
  const [i, setI] = useState(0)
  const s = services[i]
  return (
    <section id="expertise">
      <div className="eyebrow">01 / Explore my services</div>
      <h2>What I build.</h2>
      <div className="tabs">
        {services.map((x, j) => (
          <button key={x.title} className={'tab' + (i === j ? ' on' : '')} onClick={() => setI(j)}>{x.title}</button>
        ))}
      </div>
      <div className="panel">
        <h3>{s.title}</h3>
        <p style={{ color: '#b9c8e6', margin: 0 }}>{s.text}</p>
        <Chips items={s.tags} />
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section id="skills">
      <div className="eyebrow">02 / Skills</div>
      <h2>Tools I work with.</h2>
      <div className="grid">
        {skills.map(([t, items]) => (
          <div className="card rv" key={t}><h3>{t}</h3><Chips items={items} /></div>
        ))}
      </div>
    </section>
  )
}

function Projects() {
  const repos = useGithubRepos()
  const cards = repos
    ? repos.map((r) => ({ key: r.id, name: r.name.replace(/[-_]/g, ' '), desc: r.description || 'Project on GitHub.', lang: r.language, url: r.html_url, demo: r.homepage }))
    : fallbackProjects.map(([name, desc, lang]) => ({ key: name, name, desc, lang, url: profile.github }))
  return (
    <section id="work">
      <div className="eyebrow">03 / Selected work</div>
      <h2>Made to<br />move you.</h2>
      <div className="grid">
        {cards.map((c, n) => (
          <div className="card rv" key={c.key}>
            <div className="n">{String(n + 1).padStart(2, '0')}</div>
            <h3>{c.name}</h3>
            <p>{c.desc}</p>
            {c.lang && <Chips items={[c.lang]} />}
            <a href={c.url} target="_blank" rel="noopener">View code ↗</a>
            {c.demo && <a href={c.demo} target="_blank" rel="noopener">Live demo ↗</a>}
          </div>
        ))}
      </div>
    </section>
  )
}

const About = () => (
  <section id="about">
    <div className="eyebrow">04 / About</div>
    <h2>Learning fast.<br />Building faster.</h2>
    <p className="sub" style={{ maxWidth: 640 }}>{profile.about}</p>
    <div className="edu">
      {education.map(([d, s, m]) => (
        <div key={d}><b>{d}</b> · {s}<small>{m}</small></div>
      ))}
    </div>
    <Chips items={softSkills} />
  </section>
)

const Faq = () => (
  <section>
    <div className="eyebrow">Before we start</div>
    <div className="faq">
      <h2>A few good<br />questions.</h2>
      <div>{faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
    </div>
  </section>
)

function Contact() {
  const [f, setF] = useState({ name: '', email: '', msg: '' })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const submit = (e) => {
    e.preventDefault()
    const body = `${f.msg}\n\n${f.name} (${f.email})`
    location.href = `mailto:${profile.email}?subject=${encodeURIComponent('Portfolio enquiry from ' + f.name)}&body=${encodeURIComponent(body)}`
  }
  return (
    <section id="contact">
      <div className="eyebrow">05 / Let’s work together</div>
      <h2>Your next idea.<br />Let’s make it happen.</h2>
      <form onSubmit={submit}>
        <input placeholder="Your name" required value={f.name} onChange={set('name')} />
        <input type="email" placeholder="Email address" required value={f.email} onChange={set('email')} />
        <textarea rows="4" placeholder="Tell me about your idea" required value={f.msg} onChange={set('msg')} />
        <button className="btn" type="submit">Send message ↗</button>
      </form>
      <p style={{ color: 'var(--mut)', marginTop: 24 }}>
        {profile.email} · {profile.phone} · <a href={profile.github} target="_blank" rel="noopener" style={{ color: 'var(--acc)' }}>GitHub</a>
      </p>
    </section>
  )
}

export default function App() {
  const progress = useScrollProgress()
  useReveal()
  return (
    <>
      <div id="bar" style={{ width: progress + '%' }} />
      <Nav />
      <Hero />
      <Stats />
      <Services />
      <Skills />
      <Projects />
      <About />
      <Faq />
      <Contact />
      <footer>
        <span>© 2026 {profile.name} · {profile.location}</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  )
}
