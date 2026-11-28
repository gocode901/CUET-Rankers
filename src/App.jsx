import { useState } from 'react'
import './App.css'
import { domain, examFacts, faqs, features, sections } from './data'
import { useLocal, useReveal } from './hooks'
import Explorer from './Explorer'
import Mock from './Mock'
import Desk from './Desk'

function Head({ eyebrow, title, text }) {
  return (
    <div className="head reveal">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  )
}

function Phone() {
  return (
    <div className="phone-wrap">
      <div className="blob b1" /><div className="blob b2" />
      <div className="phone">
        <div className="notch" />
        <div className="scr">
          <div className="scr-top">
            <div><small>Good morning 👋</small><b>Aarav</b></div>
            <span className="fire">🔥 12</span>
          </div>
          <div className="scr-card hero-c">
            <small>Today’s plan</small>
            <b>Physics · Electrostatics</b>
            <div className="bar"><span style={{ width: '64%' }} /></div>
            <small>3 of 5 tasks done</small>
          </div>
          <div className="scr-row">
            <div className="scr-mini"><span>📝</span><b>Mock #14</b><small>Tomorrow</small></div>
            <div className="scr-mini"><span>📚</span><b>PYQs</b><small>20 left</small></div>
          </div>
          <div className="scr-card">
            <small>Weekly accuracy</small>
            <div className="spark">
              {[40, 55, 48, 66, 72, 69, 84].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}
            </div>
          </div>
          <div className="scr-nav"><span>🏠</span><span>📖</span><span>🎯</span><span>👤</span></div>
        </div>
      </div>
      <div className="float f1">✅ <b>+5</b> Correct!</div>
      <div className="float f2">🏆 Rank up</div>
      <div className="float f3">🔥 12-day streak</div>
    </div>
  )
}

function Waitlist() {
  const [list, setList] = useLocal('cp-waitlist', [])
  const [email, setEmail] = useState('')
  const [err, setErr] = useState('')
  const joined = list.length > 0

  const submit = (e) => {
    e.preventDefault()
    if (!/^\S+@\S+\.\S+$/.test(email)) return setErr('Please enter a valid email.')
    setErr('')
    // Front-end demo only: stored in this browser. Hook up a real endpoint before launch.
    setList([...list, email])
    setEmail('')
  }

  return (
    <form className="wait" onSubmit={submit} noValidate>
      {joined ? (
        <p className="ok-msg">🎉 You’re on the list! We’ll let you know when the app is ready.</p>
      ) : (
        <>
          <input type="email" placeholder="you@email.com" value={email} onChange={(e) => setEmail(e.target.value)} aria-label="Email address" />
          <button className="btn accent" type="submit">Join waitlist</button>
        </>
      )}
      {err && <small className="err">{err}</small>}
    </form>
  )
}

function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <div className="faq">
      {faqs.map((f, i) => (
        <div key={f.q} className={`faq-i ${open === i ? 'open' : ''}`}>
          <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
            {f.q}<span>{open === i ? '−' : '+'}</span>
          </button>
          {open === i && <p>{f.a}</p>}
        </div>
      ))}
    </div>
  )
}

export default function App() {
  const [theme, setTheme] = useLocal('cp-theme', 'light')
  useReveal()

  return (
    <div data-theme={theme}>
      <header className="top">
        <div className="wrap nav">
          <a className="brand" href="#top">
            <span className="logo">📖</span>
            <span>CUET <em>Rankers</em></span>
          </a>
          <nav className="links">
            <a href="#pattern">Exam</a>
            <a href="#subjects">Subjects</a>
            <a href="#mock">Mock</a>
            <a href="#desk">Study desk</a>
            <a href="#app">App</a>
            <a href="#faq">FAQ</a>
          </nav>
          <div className="nav-r">
            <button className="icon-btn" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} aria-label="Toggle theme">
              {theme === 'light' ? '🌙' : '☀️'}
            </button>
            <a className="btn primary" href="#join">Get early access</a>
          </div>
        </div>
      </header>

      <main id="top">
        {/* HERO */}
        <section className="hero">
          <div className="wrap hero-grid">
            <div className="hero-l">
              <span className="eyebrow pulse">● Mobile app coming soon</span>
              <h1>
                Study smart.<br />
                Become a <span className="grad">CUET Ranker</span>.
              </h1>
              <p>
                Subject-wise notes, PYQs, NTA-style mock tests and a daily study plan — built for
                Class 12 students aiming at India’s top universities.
              </p>
              <div className="hero-cta">
                <a className="btn primary lg" href="#join">Join the waitlist →</a>
                <a className="btn ghost lg" href="#mock">Try a mini mock</a>
              </div>
              <div className="stores">
                <span className="store"><b>▶</b> Google Play<small>Coming soon</small></span>
                <span className="store"><b>◆</b> App Store<small>Coming soon</small></span>
              </div>
            </div>
            <Phone />
          </div>
        </section>

        {/* MARQUEE */}
        <div className="marquee" aria-hidden="true">
          <div className="track">
            {[...domain, ...domain].map((s, i) => (
              <span key={i}>{s.icon} {s.name}</span>
            ))}
          </div>
        </div>

        {/* PATTERN */}
        <section id="pattern">
          <div className="wrap">
            <Head
              eyebrow="Know the exam"
              title="CUET UG at a glance"
              text="The Common University Entrance Test is one gateway to central, state and many private universities. Here’s how it’s organised."
            />
            <div className="facts reveal">
              {examFacts.map((f) => (
                <div key={f.label}><b>{f.big}</b><small>{f.label}</small></div>
              ))}
            </div>
            <div className="sec-grid">
              {sections.map((s) => (
                <article key={s.tag} className="sec reveal" style={{ '--c': s.color }}>
                  <div className="sec-ic">{s.icon}</div>
                  <small>{s.tag}</small>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <ul>{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
                </article>
              ))}
            </div>
            <p className="fine center">
              Pattern shown for orientation only — it can change each year. Always verify on the
              official NTA CUET website.
            </p>
          </div>
        </section>

        {/* SUBJECTS */}
        <section id="subjects" className="alt">
          <div className="wrap">
            <Head
              eyebrow="Subject combo builder"
              title="Pick your subjects. See your paper."
              text="Browse every language, domain subject and the General Test — then build your combination of up to 5."
            />
            <div className="reveal"><Explorer /></div>
          </div>
        </section>

        {/* MOCK */}
        <section id="mock">
          <div className="wrap">
            <Head
              eyebrow="Mock arena"
              title="Practice like it’s exam day"
              text="A taste of the in-app test experience: timer, question palette, mark-for-review and negative marking."
            />
            <div className="reveal"><Mock /></div>
          </div>
        </section>

        {/* DESK */}
        <section id="desk" className="alt">
          <div className="wrap">
            <Head
              eyebrow="Study desk"
              title="Small tools. Big consistency."
              text="Everything here saves on your device — set a date, tick your goals, run a focus session."
            />
            <div className="reveal"><Desk /></div>
          </div>
        </section>

        {/* APP FEATURES */}
        <section id="app">
          <div className="wrap">
            <Head
              eyebrow="Inside the app"
              title="Built for the way students actually study"
            />
            <div className="bento">
              {features.map((f) => (
                <div key={f.title} className={`bento-i reveal ${f.size}`}>
                  <span className="b-ic">{f.icon}</span>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="alt">
          <div className="wrap narrow">
            <Head eyebrow="Questions" title="Good to know" />
            <div className="reveal"><Faq /></div>
          </div>
        </section>

        {/* JOIN */}
        <section id="join" className="join-s">
          <div className="wrap">
            <div className="join reveal">
              <h2>Be the first to download CUET Rankers</h2>
              <p>Early members get free access to premium mocks at launch.</p>
              <Waitlist />
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap foot">
          <span className="brand"><span className="logo sm">📖</span> CUET <em>Rankers</em></span>
          <span>© 2026 CUET Rankers · Made for focused exam preparation</span>
          <small>Not affiliated with NTA. Always refer to official notifications.</small>
        </div>
      </footer>
    </div>
  )
}
