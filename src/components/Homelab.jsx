import { useEffect, useState } from 'react'
import { BROKE, CHOICES, FLOWS, NEXT, NODES } from '../data/homelab'

const COLUMNS = [
  { id: 'home', label: 'DEVICES' },
  { id: 'door', label: 'THE PRIVATE DOOR' },
  { id: 'server', label: 'STEPH-HOMELAB · DOCKER' },
  { id: 'out', label: 'OUTSIDE' },
]

export default function Homelab() {
  const [flow, setFlow] = useState(FLOWS[0])
  const [step, setStep] = useState(0)
  const [picked, setPicked] = useState(null) // a box someone tapped, or null while a flow is showing

  // Move to the next stop every 2.6 seconds, and rest on the last one
  useEffect(() => {
    if (picked || step >= flow.steps.length - 1) return
    const timer = setTimeout(() => setStep(step + 1), 2600)
    return () => clearTimeout(timer)
  }, [flow, step, picked])

  function run(f) {
    setPicked(null)
    setFlow(f)
    setStep(0)
  }

  // Which stop a box is on this flow (-1 means it isn't part of it)
  const stopOf = (id) => (picked ? -1 : flow.steps.findIndex(([node]) => node === id))

  return (
    <div className="hl">
      <h2 className="disp section-title">How it all connects <span className="es">cómo se conecta</span></h2>
      <p className="lab-sub">Pick a question and follow it through the house. Tap any box to see what it does.</p>

      <div className="hl-flows" role="group" aria-label="Follow a request">
        {FLOWS.map((f) => (
          <button key={f.id} className={`tab ${!picked && f.id === flow.id ? 'on' : ''}`} aria-pressed={!picked && f.id === flow.id} onClick={() => run(f)}>{f.label}</button>
        ))}
      </div>

      <div className="hl-map">
        {COLUMNS.map((c) => (
          <div key={c.id} className={`hl-col ${c.id}`}>
            <p className="lbl">{c.label}</p>
            <div className="hl-nodes">
              {NODES.filter((n) => n.where === c.id).map((n) => {
                const stop = stopOf(n.id)
                const lit = picked ? picked.id === n.id : stop === step
                return (
                  <button key={n.id} className={`hl-node ${lit ? 'lit' : ''} ${stop >= 0 && stop < step ? 'done' : ''}`} aria-pressed={lit} onClick={() => setPicked(n)}>
                    {n.name}
                    {stop >= 0 && stop <= step && <span className="hl-num">{stop + 1}</span>}
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="hl-says" aria-live="polite">
        {picked
          ? <p><strong>{picked.name}</strong> {picked.what}</p>
          : <p><strong>{step + 1} of {flow.steps.length}</strong> {flow.steps[step][1]}</p>}
      </div>

      <h2 className="disp section-title">What broke <span className="es">lo que se rompió</span></h2>
      <div className="hl-broke">
        {BROKE.map((b) => (
          <article key={b.title} className="glass">
            <h3 className="disp">{b.title}</h3>
            <dl>
              <dt>What I saw</dt><dd>{b.saw}</dd>
              <dt>What it was</dt><dd>{b.found}</dd>
              <dt>{b.end}</dt><dd>{b.fixed}</dd>
            </dl>
          </article>
        ))}
      </div>

      <div className="hl-end">
        <div>
          <h2 className="disp section-title">Why it’s built this way <span className="es">por qué así</span></h2>
          {CHOICES.map(([title, why]) => <p key={title}><strong>{title}.</strong> {why}</p>)}
        </div>
        <div>
          <h2 className="disp section-title">Up next <span className="es">lo que viene</span></h2>
          <ul>{NEXT.map((n) => <li key={n}>{n}</li>)}</ul>
        </div>
      </div>
    </div>
  )
}
