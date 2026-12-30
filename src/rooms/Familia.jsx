import Cast from '../components/Cast'
import RoomHead from '../components/RoomHead'
import { SHOUTOUTS } from '../data/familia'
import { SQUAD } from '../data/squad'

export default function Familia() {
  return (
    <section>
      <RoomHead num="09" title="La Familia" es="family & friends">The people who make me, me.</RoomHead>

      <div className="tiles">
        {SHOUTOUTS.map((s) => (
          <article key={s.who} className="neu team">
            <h2 className="disp">{s.who}</h2>
            <p className="es">{s.es}</p>
            <p>{s.note}</p>
          </article>
        ))}
      </div>

      <div className="glass fam">
        <div className="fam-squad">
          {SQUAD.map((h) => <Cast key={h.id} kind={h.id} size={h.id === 'steph' ? 100 : 104} />)}
        </div>
        <p className="es">la familia primero, siempre.</p>
      </div>
    </section>
  )
}
