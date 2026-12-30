import { useState } from 'react'
import Crate from '../components/Crate'
import DJBoard from '../components/DJBoard'
import Notes from '../components/Notes'
import RoomHead from '../components/RoomHead'
import { ARTISTS } from '../data/artists'

export default function Jukebox({ music }) {
  const [artistId, setArtistId] = useState(ARTISTS[0].id)
  const artist = ARTISTS.find((a) => a.id === artistId)

  return (
    <section className="juke-room">
      <Notes />
      <RoomHead num="04" title="The Jukebox" es="la rocola">I just got a DJ board, so I built one you can play too. No experience needed.</RoomHead>

      <DJBoard music={music} />

      <h2 className="disp section-title">Dig through the crate <span className="es">busca tu disco</span></h2>
      <Crate music={music} />

      <h2 className="disp section-title">On rotation <span className="es">en rotación</span></h2>
      <div className="rotation">
        <div className="sleeves">
          {ARTISTS.map((a) => (
            <button key={a.id} className={`sleeve ${a.id === artistId ? 'on' : ''}`} aria-pressed={a.id === artistId} onClick={() => setArtistId(a.id)}>
              <span className="sleeve-disc" aria-hidden="true" />
              <span className="sleeve-cover" style={{ background: a.cover }}><strong>{a.name}</strong></span>
            </button>
          ))}
        </div>
        <div className="glass juke-note" key={artist.id}>
          <p className="lbl">{artist.genre}</p>
          <h3 className="disp">{artist.name}</h3>
          <p>{artist.note}</p>
        </div>
      </div>
    </section>
  )
}
