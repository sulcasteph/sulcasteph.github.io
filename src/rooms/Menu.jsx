import { useState } from 'react'
import RoomHead from '../components/RoomHead'
import { DISHES, GROUPS } from '../data/dishes'

export default function Menu() {
  const [index, setIndex] = useState(0)
  const [spins, setSpins] = useState(0)
  const dish = DISHES[index]

  function serve(i) {
    setIndex(i)
    setSpins(spins + 1)
  }

  return (
    <section>
      <RoomHead num="05" title="The Menu" es="el menú">What I cook, what tastes like home, and what I order.</RoomHead>

      <div className="menu">
        <div className="glass menu-card">
          {GROUPS.map((g) => (
            <div key={g.id} className="menu-group">
              <h2 className="lbl">{g.label} · {g.es}</h2>
              {DISHES.map((d, i) => d.group === g.id && (
                <button key={d.id} className={`menu-dish ${i === index ? 'on' : ''}`} aria-pressed={i === index} onClick={() => serve(i)}>
                  <strong>{d.name}</strong> <span className="es">{d.es}</span>
                </button>
              ))}
            </div>
          ))}
        </div>

        <div className="menu-table">
          <div className="neu plate" style={{ transform: `rotate(${spins * 360}deg)` }}>
            <img src={dish.img} alt={dish.alt} />
          </div>
          <h3 className="disp menu-name">{dish.name}</h3>
          <p className="menu-note">{dish.note}</p>
          {/* % wraps back to 0 after the last dish */}
          <button className="btn btn-gold" onClick={() => serve((index + 1) % DISHES.length)}>Spin the table</button>
        </div>
      </div>
    </section>
  )
}
