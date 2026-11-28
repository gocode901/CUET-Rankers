import { useMemo, useState } from 'react'
import { tabs } from './data'
import { useLocal } from './hooks'

const MAX = 5

export default function Explorer() {
  const [tab, setTab] = useState('domain')
  const [cat, setCat] = useState('All')
  const [query, setQuery] = useState('')
  const [picked, setPicked] = useLocal('cp-combo', [])

  const current = tabs.find((t) => t.id === tab)
  const cats = ['All', ...new Set(current.list.map((s) => s.cat))]

  const shown = useMemo(
    () =>
      current.list.filter(
        (s) =>
          (cat === 'All' || s.cat === cat) &&
          s.name.toLowerCase().includes(query.trim().toLowerCase()),
      ),
    [current, cat, query],
  )

  const toggle = (s) =>
    setPicked((p) =>
      p.some((x) => x.name === s.name)
        ? p.filter((x) => x.name !== s.name)
        : p.length >= MAX
          ? p
          : [...p, s],
    )

  const isPicked = (s) => picked.some((x) => x.name === s.name)
  const full = picked.length >= MAX

  return (
    <div className="explorer">
      <div className="ex-main">
        <div className="seg">
          {tabs.map((t) => (
            <button
              key={t.id}
              className={t.id === tab ? 'on' : ''}
              onClick={() => {
                setTab(t.id)
                setCat('All')
              }}
            >
              <b>{t.label}</b>
              <small>{t.sub} · {t.list.length}</small>
            </button>
          ))}
        </div>

        <div className="ex-tools">
          <input
            className="search"
            placeholder={`Search ${current.label.toLowerCase()}…`}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search subjects"
          />
          {cats.length > 2 && (
            <div className="chips">
              {cats.map((c) => (
                <button key={c} className={`chip ${c === cat ? 'on' : ''}`} onClick={() => setCat(c)}>
                  {c}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="sub-grid">
          {shown.map((s) => {
            const on = isPicked(s)
            return (
              <button
                key={s.name}
                className={`sub ${on ? 'on' : ''}`}
                onClick={() => toggle(s)}
                disabled={!on && full}
                aria-pressed={on}
              >
                <span className="sub-ic">{s.icon}</span>
                <span className="sub-tx">
                  <strong>{s.name}</strong>
                  <small>{s.cat}</small>
                </span>
                <span className="tick">{on ? '✓' : '+'}</span>
              </button>
            )
          })}
          {shown.length === 0 && <p className="empty">No subject found. Try another search.</p>}
        </div>
      </div>

      <aside className="combo">
        <div className="combo-head">
          <h3>My CUET combo</h3>
          <span className="count">{picked.length}/{MAX}</span>
        </div>
        <div className="slots">
          {Array.from({ length: MAX }).map((_, i) => {
            const s = picked[i]
            return (
              <div key={i} className={`slot ${s ? 'filled' : ''}`}>
                {s ? (
                  <>
                    <span>{s.icon}</span>
                    <strong>{s.name}</strong>
                    <button onClick={() => toggle(s)} aria-label={`Remove ${s.name}`}>×</button>
                  </>
                ) : (
                  <em>Slot {i + 1}</em>
                )}
              </div>
            )
          })}
        </div>
        <div className="combo-stats">
          <div><b>{picked.length}</b><small>papers</small></div>
          <div><b>{picked.length * 50}</b><small>questions*</small></div>
          <div><b>{picked.length * 250}</b><small>max marks*</small></div>
        </div>
        <p className="fine">
          *Assuming 50 questions per paper at +5 each. Check the latest NTA bulletin and your target
          university’s eligibility before finalising subjects.
        </p>
        {picked.length > 0 && (
          <button className="btn ghost" onClick={() => setPicked([])}>Clear all</button>
        )}
      </aside>
    </div>
  )
}
