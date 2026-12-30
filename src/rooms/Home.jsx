import { ROOMS } from '../data/rooms'

import Intro from '../components/Intro'

export default function Home({ go, startTour, replayIntro }) {
  return (
    <section>
      <Intro go={go} startTour={startTour} />
      <h2 className="disp section-title">
        Pick a room <span className="es">elige un cuarto</span>
      </h2>
      <div className="tiles">
        {ROOMS.map((r, i) => (
          <button key={r.id} className="neu tile" onClick={() => go(r.id)}>
            <span className="lbl">0{i + 1}</span>
            <span className="disp tile-title">{r.title}</span>
            <span className="es tile-es">{r.es}</span>
            <span className="tile-hook">{r.hook} →</span>
          </button>
        ))}
      </div>
      <button className="replay" onClick={replayIntro}>Replay the intro</button>
    </section>
  )
}