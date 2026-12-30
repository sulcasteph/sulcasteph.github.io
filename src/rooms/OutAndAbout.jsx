import { useState } from 'react'
import RoomHead from '../components/RoomHead'
import { STOPS } from '../data/stops'

export default function OutAndAbout() {
  const [index, setIndex] = useState(0)
  const stop = STOPS[index]
  const progress = (index / (STOPS.length - 1)) * 100

  return (
    <section>
      <RoomHead num="08" title="Out & About" es="por ahí">New York is my backyard. Hop on the S line and ride it stop by stop.</RoomHead>

      <div className="line" role="group" aria-label="Stops">
        <span className="line-track" aria-hidden="true"><span className="line-train" style={{ left: `${progress}%` }}>S</span></span>
        {STOPS.map((s, i) => (
          <button key={s.id} className={`line-stop ${i === index ? 'on' : ''}`} aria-pressed={i === index} onClick={() => setIndex(i)}>{s.name}</button>
        ))}
      </div>

      <div className="stop" key={stop.id}>
        <figure className="polaroid">
          <img src={stop.img} alt={stop.alt} />
          <figcaption className="es">{stop.es}</figcaption>
        </figure>
        <div>
          <p className="lbl">STOP {index + 1} OF {STOPS.length}</p>
          <h2 className="disp tv-title">{stop.name}</h2>
          <p className="tv-note">{stop.note}</p>
          <button className="btn btn-gold" onClick={() => setIndex((index + 1) % STOPS.length)}>Next stop</button>
        </div>
      </div>
    </section>
  )
}
