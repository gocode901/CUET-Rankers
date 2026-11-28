import { useState } from 'react'
import { useInterval, useLocal } from './hooks'

const today = () => new Date().toISOString().slice(0, 10)
const yesterday = () => new Date(Date.now() - 864e5).toISOString().slice(0, 10)

/* ---------- Exam countdown ---------- */
function Countdown() {
  const [date, setDate] = useLocal('cp-exam-date', '')
  const days = date ? Math.ceil((new Date(date) - new Date(today())) / 864e5) : null
  return (
    <div className="tile countdown">
      <h4>⏳ Exam countdown</h4>
      {days === null ? (
        <p className="muted">Set your CUET date to start the countdown.</p>
      ) : days >= 0 ? (
        <div className="big-num"><b>{days}</b><span>days to go · {Math.floor(days / 7)} weeks</span></div>
      ) : (
        <p className="muted">That date has passed. Pick a new one.</p>
      )}
      <label className="field">
        Exam date
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      </label>
      <small className="muted">Check the official NTA schedule for the confirmed date.</small>
    </div>
  )
}

/* ---------- Daily goals + streak ---------- */
const GOALS = ['Revise one NCERT chapter', 'Solve 20 PYQs', 'Learn 10 new vocab words', 'Take a sectional quiz', 'Review yesterday’s mistakes']

function Goals() {
  const [s, setS] = useLocal('cp-goals', { date: today(), done: [], streak: 0, lastFull: '' })
  // New day → reset ticks; break streak if a full day was missed.
  const state =
    s.date === today()
      ? s
      : { ...s, date: today(), done: [], streak: s.lastFull === yesterday() ? s.streak : 0 }

  const toggle = (i) => {
    const done = state.done.includes(i) ? state.done.filter((x) => x !== i) : [...state.done, i]
    const full = done.length === GOALS.length
    setS({
      ...state,
      done,
      streak: full && state.lastFull !== today() ? state.streak + 1 : state.streak,
      lastFull: full ? today() : state.lastFull,
    })
  }
  const pct = Math.round((state.done.length / GOALS.length) * 100)

  return (
    <div className="tile goals">
      <div className="goals-top">
        <h4>✅ Today’s goals</h4>
        <span className="streak">🔥 {state.streak}</span>
      </div>
      <div className="bar"><span style={{ width: `${pct}%` }} /></div>
      <ul>
        {GOALS.map((g, i) => (
          <li key={g}>
            <label className={state.done.includes(i) ? 'done' : ''}>
              <input type="checkbox" checked={state.done.includes(i)} onChange={() => toggle(i)} />
              {g}
            </label>
          </li>
        ))}
      </ul>
      <small className="muted">{pct === 100 ? 'All done — streak extended! 🎉' : `${pct}% complete`}</small>
    </div>
  )
}

/* ---------- Focus timer (Pomodoro) ---------- */
const MODES = { focus: 25 * 60, rest: 5 * 60 }

function Focus() {
  const [mode, setMode] = useState('focus')
  const [left, setLeft] = useState(MODES.focus)
  const [run, setRun] = useState(false)
  const [sessions, setSessions] = useLocal('cp-sessions', 0)

  useInterval(() => {
    if (left <= 1) {
      setRun(false)
      if (mode === 'focus') setSessions((n) => n + 1)
      const next = mode === 'focus' ? 'rest' : 'focus'
      setMode(next)
      setLeft(MODES[next])
    } else setLeft(left - 1)
  }, run ? 1000 : null)

  const pick = (m) => { setMode(m); setLeft(MODES[m]); setRun(false) }
  const p = Math.round(((MODES[mode] - left) / MODES[mode]) * 100)
  const mm = String(Math.floor(left / 60)).padStart(2, '0')
  const ss = String(left % 60).padStart(2, '0')

  return (
    <div className="tile focus">
      <h4>🎧 Focus timer</h4>
      <div className="seg small">
        <button className={mode === 'focus' ? 'on' : ''} onClick={() => pick('focus')}>Focus 25</button>
        <button className={mode === 'rest' ? 'on' : ''} onClick={() => pick('rest')}>Break 5</button>
      </div>
      <div className="ring big" style={{ '--p': p }}><b>{mm}:{ss}</b></div>
      <div className="row">
        <button className="btn primary" onClick={() => setRun(!run)}>{run ? 'Pause' : 'Start'}</button>
        <button className="btn ghost" onClick={() => pick(mode)}>Reset</button>
      </div>
      <small className="muted">{sessions} focus session{sessions === 1 ? '' : 's'} completed</small>
    </div>
  )
}

/* ---------- Score calculator ---------- */
function Calc() {
  const [c, setC] = useState(32)
  const [w, setW] = useState(8)
  const wMax = 50 - c
  const wrong = Math.min(w, wMax)
  const score = c * 5 - wrong
  return (
    <div className="tile calc">
      <h4>🧮 Score calculator</h4>
      <p className="muted">One 50-question paper</p>
      <label className="slider">Correct <b>{c}</b>
        <input type="range" min="0" max="50" value={c} onChange={(e) => setC(+e.target.value)} />
      </label>
      <label className="slider">Wrong <b>{wrong}</b>
        <input type="range" min="0" max={wMax} value={wrong} onChange={(e) => setW(+e.target.value)} />
      </label>
      <div className="big-num"><b>{score}</b><span>/ 250 · skipped {50 - c - wrong}</span></div>
      <small className="muted">Tip: guessing blindly costs −1. Skip when unsure.</small>
    </div>
  )
}

export default function Desk() {
  return (
    <div className="desk">
      <Countdown />
      <Goals />
      <Focus />
      <Calc />
    </div>
  )
}
