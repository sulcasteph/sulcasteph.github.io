import { useState } from 'react'
import Cast from './Cast'
import Skyline from './Skyline'
import { SQUAD } from '../data/squad'
import { ROOMS } from '../data/rooms'

const FLYERS = SQUAD.filter((h) => h.id !== 'steph') // Steph is busy greeting people

export default function Sky({ go }) {
  const [caught, setCaught] = useState(null) // which flyer you clicked
  const [clicks, setClicks] = useState(0)
  const hero = FLYERS.find((h) => h.id === caught)

  function grab(id) {
    setClicks(id === caught ? clicks + 1 : 0)
    setCaught(id)
  }

  return (
    <div className="sky" role="group" aria-label="The squad, flying around">
      <Skyline />
      {FLYERS.map((h) => (
        <button key={h.id} className={`flyer fly-${h.id} ${h.id === caught ? 'caught' : ''}`} onClick={() => grab(h.id)} aria-label={`Catch ${h.name}`}>
          <span className="flap"><Cast kind={h.id} size={96} /></span>
        </button>
      ))}

      <div className="sky-talk" aria-live="polite">
        {hero ? (
          <>
            <p><strong>{hero.name}:</strong> {hero.lines[clicks % hero.lines.length]}</p>
            <button className="sky-go" onClick={() => go(hero.room)}>Follow me to {ROOMS.find((r) => r.id === hero.room).title}</button>
          </>
        ) : (
          <p>Catch one of them. <span className="es">atrápalos</span></p>
        )}
      </div>
    </div>
  )
}
