import { useState } from 'react'
import RoomHead from '../components/RoomHead'
import { CARD, RESUME_PDF, TABS } from '../data/resume'

export default function Resume() {
  const [tabId, setTabId] = useState('work')
  const tab = TABS.find((t) => t.id === tabId)

  return (
    <section>
      <RoomHead num="02" title="Scouting Report" es="el currículum">The short version, for recruiters and scouts.</RoomHead>

      <div className="scout">
        <aside className="glass card-rookie">
          <p className="lbl">ROOKIE CARD</p>
          <h2 className="disp rookie-name">Steph <span className="gold">Sulca</span></h2>
          <p className="es">resuelve problemas</p>

          <dl className="facts">
            {CARD.map((c) => (
              <div key={c.label} className="fact">
                <dt className="lbl">{c.label}</dt>
                <dd>{c.value}</dd>
              </div>
            ))}
          </dl>

          <div className="rookie-actions">
            {RESUME_PDF && (
              <a className="btn btn-acc" href={RESUME_PDF} download="Stephanie-Sulca-Resume.pdf">Download résumé</a>
            )}
            <a className="btn btn-neu" href="mailto:stephaniesulca1203@gmail.com">Email me</a>
          </div>
        </aside>

        <div>
          <div className="scout-tabs" role="group" aria-label="Résumé sections">
            {TABS.map((t) => (
              <button
                key={t.id}
                className={`tab ${tabId === t.id ? 'on' : ''}`}
                aria-pressed={tabId === t.id}
                onClick={() => setTabId(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="neu-in scout-list" key={tab.id}>
            {tab.items.map((item) => (
              <article key={item.title} className="scout-item">
                <h3 className="disp scout-title">{item.title}</h3>
                <p className="scout-place">{item.place}</p>
                {item.when && <p className="lbl">{item.when}</p>}
                {item.points.length > 0 && (
                  <ul>
                    {item.points.map((pt) => <li key={pt}>{pt}</li>)}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
