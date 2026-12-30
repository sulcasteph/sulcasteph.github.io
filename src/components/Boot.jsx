import { useEffect, useState } from 'react'
import Cast from './Cast'
import Skyline from './Skyline'

const STEPS = [
  ['Laying the first brick', 'el primer ladrillo'],
  ['Waking up the server', 'despertando el servidor'],
  ['Catching the S train', 'tomando el tren'],
  ['Suiting up', 'poniéndome la capa'],
]

export default function Boot({ onMusic, onDone }) {
  const [pct, setPct] = useState(0)
  const [leaving, setLeaving] = useState(false)
  const ready = pct >= 100
  const [en, es] = ready ? ['Ready when you are', 'cuando quieras'] : STEPS[Math.floor(pct / 25)]

  // Count up to 100, then stop
  useEffect(() => {
    if (ready) return
    const timer = setTimeout(() => setPct(pct + 2), 45)
    return () => clearTimeout(timer)
  }, [pct, ready])

  // Once we start leaving, wait for the slide-up to finish, then tell App we're done
  useEffect(() => {
    if (!leaving) return
    const timer = setTimeout(onDone, 650)
    return () => clearTimeout(timer)
  }, [leaving, onDone])

  function enter(withMusic) {
    if (withMusic) onMusic()
    setLeaving(true)
  }

  return (
    <div className={`boot ${leaving ? 'leaving' : ''}`} role="dialog" aria-label="Steph OS intro">
      <p className="boot-top"><span>STEPH OS</span><span>HACKENSACK, NJ</span></p>

      <div className="boot-mid">
        <div className="boot-squad">
          <span className="drop"><Cast kind="byte" size={84} /></span>
          <span className="drop"><Cast kind="steph" size={140} /></span>
          <span className="drop"><Cast kind="ducky" size={88} /></span>
          <span className="drop"><Cast kind="disco" size={84} /></span>
        </div>
        <div className="boot-words" key={en}>
          <p className="disp">{en}</p>
          <p className="es">{es}</p>
        </div>
        {ready ? (
          <div className="boot-enter">
            <button className="btn btn-gold" onClick={() => enter(true)}>Enter with music</button>
            <button className="boot-quiet" onClick={() => enter(false)}>or come in quietly</button>
          </div>
        ) : (
          <div className="boot-bar"><span style={{ width: `${pct}%` }} /></div>
        )}
      </div>

      <div className="boot-city">
        <Skyline />
        <div className="boot-train" aria-hidden="true"><span>S</span></div>
      </div>
      {!ready && <button className="boot-skip" onClick={() => enter(false)}>Skip intro</button>}
    </div>
  )
}
