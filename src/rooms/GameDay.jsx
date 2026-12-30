import { useEffect, useState } from 'react'
import RoomHead from '../components/RoomHead'
import { TEAMS } from '../data/teams'

export default function GameDay({ go }) {
  const [aim, setAim] = useState(0) // where the marker is, 0 to 100
  const [score, setScore] = useState(0)
  const [shots, setShots] = useState(0)
  const [result, setResult] = useState('')

  // Slide the marker back and forth for as long as this room is open
  useEffect(() => {
    const timer = setInterval(() => {
      setAim(50 + 50 * Math.sin(performance.now() / 380))
    }, 16)
    return () => clearInterval(timer) // clean up when you leave the room
  }, [])

  function shoot() {
    const made = aim > 38 && aim < 62
    setShots(shots + 1)
    if (made) setScore(score + 2)
    setResult(made ? 'in' : 'out')
  }

  return (
    <section>
      <RoomHead num="07" title="Game Day" es="día de juego">Knicks in my heart and a racing line in my head.</RoomHead>

      <div className="glass court">
        <div className="hoop" aria-hidden="true">
          <div className="hoop-board" />
          <div className="hoop-rim" />
          <div key={shots} className={`ball ${result}`} />
        </div>
        <div className="court-side">
          <p className="lbl">FREE THROWS · TIRO LIBRE</p>
          <p className="disp court-score">{score}</p>
          <p aria-live="polite">{result === '' ? 'Shoot when the marker hits the gold.' : result === 'in' ? 'Swish! ¡Adentro!' : 'Off the rim. Casi.'}</p>
          <div className="neu-in meter" aria-hidden="true"><span className="meter-zone" /><span className="meter-mark" style={{ left: `${aim}%` }} /></div>
          <button className="btn btn-gold" onClick={shoot}>Take the shot</button>
        </div>
      </div>

      <div className="garage game-night">
        <img src="/photos/knicks-game.jpg" alt="A Knicks game playing on my iPad" loading="lazy" />
        <div>
          <h2 className="disp">Game night at my desk</h2>
          <p className="es">noche de Knicks</p>
          <p>Homework on the laptop, Knicks on the iPad. Guess which one gets my attention.</p>
          <button className="btn btn-neu" onClick={() => go('lab')}>Try my Knicks app</button>
        </div>
      </div>

      <div className="tiles">
        {TEAMS.map((t) => (
          <article key={t.name} className="neu team">
            <h2 className="disp">{t.name}</h2>
            <p className="es">{t.es}</p>
            <p>{t.note}</p>
          </article>
        ))}
      </div>

      <h2 className="disp section-title">The garage <span className="es">el garaje</span></h2>
      <div className="garage">
        <img src="/photos/civic.jpg" alt="My gray Honda Civic Sport" loading="lazy" />
        <div>
          <h3 className="disp">The Civic</h3>
          <p className="es">mi carro</p>
          <p>A gray ’26 Civic Sport. Takes me everywhere the S line doesn’t.</p>
        </div>
      </div>
      <div className="garage flip">
        <img src="/photos/karting.jpg" alt="An indoor go-kart track at night with a kart coming around a lit corner" loading="lazy" />
        <div>
          <h3 className="disp">Karting nights</h3>
          <p className="es">buscando el ápice</p>
          <p>Indoor track, lights low, chasing a cleaner lap.</p>
          <h3 className="disp">NJIT Formula SAE</h3>
          <p className="es">del código a la pista</p>
          <p>I’m on the electrical and powertrain team, learning race car wiring from the diagrams up.</p>
        </div>
      </div>
    </section>
  )
}
