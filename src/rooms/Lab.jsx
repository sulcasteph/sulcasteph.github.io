import { useState } from 'react'
import Homelab from '../components/Homelab'
import { FILTERS, PROJECTS } from '../data/projects'

export default function Lab() {
  const [filter, setFilter] = useState('all')
  const [selectedId, setSelectedId] = useState(PROJECTS[0].id)

  const shown = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.tag === filter)
  const selected = shown.find((p) => p.id === selectedId) ?? shown[0]

  return (
    <section>
      <p className="lbl">ROOM 01</p>
      <h1 className="disp room-title">
        The Lab <span className="es">el laboratorio</span>
      </h1>
      <p className="lab-sub">Everything in here worked at least once.</p>

      <div className="lab-filters" role="group" aria-label="Filter projects">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            className={`tab ${filter === f.id ? 'on' : ''}`}
            aria-pressed={filter === f.id}
            onClick={() => setFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="lab">
        <div className="neu-in lab-list">
          {shown.map((p) => (
            <button
              key={p.id}
              className={`lab-row ${p.id === selected.id ? 'on' : ''}`}
              aria-pressed={p.id === selected.id}
              onClick={() => setSelectedId(p.id)}
            >
              <span className="led" aria-hidden="true" />
              <span className="disp lab-row-title">{p.title}</span>
              <span className="lbl">{p.status}</span>
            </button>
          ))}
        </div>

        <article className="glass lab-panel" key={selected.id}>
          <div className="lab-copy">
            <p className="lbl">{selected.status}</p>
            <h2 className="disp lab-title">{selected.title}</h2>
            <p className="es">{selected.es}</p>
            <p className="lab-hook">{selected.hook}</p>

            <h3 className="lbl lab-head">WHAT IT IS</h3>
            <p className="lab-body">{selected.what}</p>
            <h3 className="lbl lab-head">HOW I BUILT IT</h3>
            <p className="lab-body">{selected.how}</p>

            {selected.oops && (
              <>
                <h3 className="lbl lab-head">WHAT BROKE</h3>
                <p className="lab-body">{selected.oops}</p>
              </>
            )}

            <ul className="lab-stack">
              {selected.stack.map((s) => <li key={s} className="lbl">{s}</li>)}
            </ul>

            {selected.links.map((l) => (
              <a key={l.url} className="lab-link" href={l.url} target="_blank" rel="noreferrer">
                {l.label} ↗
              </a>
            ))}
          </div>

          {selected.demo && (
            <div className="phone">
              <div className="phone-screen">
                <iframe src={selected.demo} title={`${selected.title} live demo`} loading="lazy" />
              </div>
              <p className="lbl phone-note">TRY IT · PRUÉBALA</p>
            </div>
          )}
        </article>
      </div>

      {selected.id === 'homelab' && <Homelab />}
    </section>
  )
}