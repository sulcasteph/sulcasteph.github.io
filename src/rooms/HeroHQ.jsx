import { useState } from 'react'
import Cast from '../components/Cast'
import RoomHead from '../components/RoomHead'
import { SQUAD } from '../data/squad'

export default function HeroHQ() {
  const [heroId, setHeroId] = useState('steph')
  const [pokes, setPokes] = useState(0)
  const hero = SQUAD.find((h) => h.id === heroId)
  const line = hero.lines[pokes % hero.lines.length]

  function pick(id) {
    setHeroId(id)
    setPokes(0)
  }

  return (
    <section>
      <RoomHead num="03" title="The Stack Squad" es="el escuadrón">Every builder needs a team. Pick a hero, then poke them.</RoomHead>

      <div className="glass hq">
        <div className="hq-stage" key={hero.id}>
          <p className="hq-says" aria-live="polite">{line}</p>
          <button className="hq-land" onClick={() => setPokes(pokes + 1)} aria-label={`Poke ${hero.name}`}>
            <span key={pokes} className={pokes > 0 ? 'boing' : ''}><Cast kind={hero.id} size={hero.size} /></span>
          </button>
        </div>

        <div className="hq-info">
          <p className="lbl">{hero.alias}</p>
          <h2 className="disp hq-name">{hero.name}</h2>
          <p className="es">{hero.es}</p>
          <p><strong>Power:</strong> {hero.power}</p>
          <p><strong>Origin:</strong> {hero.origin}</p>

          {hero.stats.map(([label, value]) => (
            <div key={label} className="stat">
              <span>{label}</span>
              <span className="lbl">{value}%</span>
              <div className="neu-in stat-track"><div className="stat-fill" style={{ width: `${value}%` }} /></div>
            </div>
          ))}
        </div>
      </div>

      <div className="hq-roster" role="group" aria-label="Choose a hero">
        {SQUAD.map((h) => (
          <button key={h.id} className={`${h.id === heroId ? 'neu-in' : 'neu'} hq-pick`} aria-pressed={h.id === heroId} onClick={() => pick(h.id)}>
            <Cast kind={h.id} size={44} />
            <span>
              <strong>{h.name}</strong>
              <span className="lbl">{h.alias}</span>
            </span>
          </button>
        ))}
      </div>
    </section>
  )
}
