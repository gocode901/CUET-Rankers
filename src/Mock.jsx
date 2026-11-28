import { useState } from 'react'
import { questions } from './data'
import { useInterval } from './hooks'

const DURATION = 8 * 60 // seconds
const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`

export default function Mock() {
  const [phase, setPhase] = useState('intro') // intro | running | done
  const [i, setI] = useState(0)
  const [ans, setAns] = useState({})
  const [marked, setMarked] = useState({})
  const [seen, setSeen] = useState({ 0: true })
  const [left, setLeft] = useState(DURATION)

  useInterval(() => {
    if (left <= 1) setPhase('done')
    setLeft(left - 1)
  }, phase === 'running' ? 1000 : null)

  const start = () => {
    setAns({}); setMarked({}); setSeen({ 0: true }); setI(0); setLeft(DURATION); setPhase('running')
  }
  const go = (n) => {
    setI(n)
    setSeen((s) => ({ ...s, [n]: true }))
  }

  const correct = questions.filter((q) => ans[q.id] === q.answer).length
  const wrong = questions.filter((q) => ans[q.id] !== undefined && ans[q.id] !== q.answer).length
  const score = correct * 5 - wrong
  const max = questions.length * 5

  if (phase === 'intro')
    return (
      <div className="mock intro">
        <div>
          <span className="eyebrow">Mock arena</span>
          <h3>Feel the real exam interface</h3>
          <p>
            {questions.length} mixed questions · {DURATION / 60} minutes · <b>+5</b> for correct,{' '}
            <b>−1</b> for wrong, <b>0</b> if unattempted — just like the real thing.
          </p>
          <button className="btn primary" onClick={start}>Start mini mock →</button>
        </div>
        <div className="legend">
          <span><i className="dot ans" /> Answered</span>
          <span><i className="dot no" /> Not answered</span>
          <span><i className="dot mk" /> Marked for review</span>
          <span><i className="dot un" /> Not visited</span>
        </div>
      </div>
    )

  if (phase === 'done') {
    const pct = Math.max(0, Math.round((score / max) * 100))
    const note = pct >= 80 ? 'Outstanding! 🔥' : pct >= 50 ? 'Good going — review the misses.' : 'Keep practising — you will get there.'
    return (
      <div className="mock result">
        <div className="res-top">
          <div className="ring" style={{ '--p': pct }}>
            <b>{score}</b><small>/ {max}</small>
          </div>
          <div>
            <h3>{note}</h3>
            <div className="res-stats">
              <span className="ok">✔ {correct} correct (+{correct * 5})</span>
              <span className="bad">✖ {wrong} wrong (−{wrong})</span>
              <span>○ {questions.length - correct - wrong} skipped</span>
            </div>
            <button className="btn primary" onClick={start}>Retry</button>{' '}
            <button className="btn ghost" onClick={() => setPhase('intro')}>Back</button>
          </div>
        </div>
        <ul className="review">
          {questions.map((q) => {
            const a = ans[q.id]
            const st = a === undefined ? 'skip' : a === q.answer ? 'ok' : 'bad'
            return (
              <li key={q.id} className={st}>
                <small>{q.subject}</small>
                <p>{q.q}</p>
                <p className="why">
                  <b>Answer:</b> {q.options[q.answer]}
                  {st === 'bad' && <> · You chose: {q.options[a]}</>} — {q.why}
                </p>
              </li>
            )
          })}
        </ul>
      </div>
    )
  }

  const q = questions[i]
  const status = (n) => {
    const id = questions[n].id
    if (marked[id]) return 'mk'
    if (ans[id] !== undefined) return 'ans'
    return seen[n] ? 'no' : 'un'
  }

  return (
    <div className="mock run">
      <div className="run-bar">
        <span className="subj">{q.subject}</span>
        <span className={`timer ${left < 60 ? 'low' : ''}`}>⏱ {fmt(Math.max(left, 0))}</span>
      </div>
      <div className="run-body">
        <div className="qcard">
          <small>Question {i + 1} of {questions.length}</small>
          <h4>{q.q}</h4>
          {q.options.map((o, n) => (
            <label key={n} className={ans[q.id] === n ? 'sel' : ''}>
              <input type="radio" name={`q${q.id}`} checked={ans[q.id] === n} onChange={() => setAns({ ...ans, [q.id]: n })} />
              <span className="key">{String.fromCharCode(65 + n)}</span>
              {o}
            </label>
          ))}
          <div className="run-actions">
            <button className="btn ghost" disabled={i === 0} onClick={() => go(i - 1)}>← Prev</button>
            <button className="btn ghost" onClick={() => { const a = { ...ans }; delete a[q.id]; setAns(a) }}>Clear</button>
            <button className="btn ghost" onClick={() => setMarked({ ...marked, [q.id]: !marked[q.id] })}>
              {marked[q.id] ? 'Unmark' : '🚩 Mark'}
            </button>
            {i < questions.length - 1 ? (
              <button className="btn primary" onClick={() => go(i + 1)}>Save & Next →</button>
            ) : (
              <button className="btn primary" onClick={() => setPhase('done')}>Submit ✓</button>
            )}
          </div>
        </div>
        <div className="palette">
          <b>Question palette</b>
          <div className="pal-grid">
            {questions.map((_, n) => (
              <button key={n} className={`pal ${status(n)} ${n === i ? 'cur' : ''}`} onClick={() => go(n)}>
                {n + 1}
              </button>
            ))}
          </div>
          <button className="btn danger" onClick={() => setPhase('done')}>Submit test</button>
        </div>
      </div>
    </div>
  )
}
