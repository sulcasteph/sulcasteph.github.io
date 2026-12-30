import { useState } from 'react'
import Cast from '../components/Cast'
import RoomHead from '../components/RoomHead'
import { ARTISTS } from '../data/artists'
import { STATIONS } from '../music'

export default function Jukebox({ music }) {
  const [artistId, setArtistId] = useState(ARTISTS[0].id)
  const artist = ARTISTS.find((a) => a.id === artistId)
  const station = STATIONS.find((s) => s.id === music.station)

  return (
    <section>
      <RoomHead num="04" title="The Jukebox" es="la rocola">Pick a station and DJ Disco plays it live, right in your browser.</RoomHead>

      <div className="juke">
        <div className="neu juke-box">
          <div className="glass juke-window">
            <div className="vinyl" aria-hidden="true"><span className="disp">{station.label}</span></div>
            <div className="juke-disco"><Cast kind="disco" size={92} /></div>
          </div>
          <p className="juke-lcd"><span>{music.playing ? 'NOW: ' : 'PAUSED: '}{station.title}</span><span>{station.bpm} BPM</span></p>

          <div className="juke-stations" role="group" aria-label="Stations">
            {STATIONS.map((s) => (
              <button key={s.id} className={`${s.id === music.station ? 'neu-in on' : 'btn-neu'} juke-station`} aria-pressed={s.id === music.station} onClick={() => music.pickStation(s.id)}>
                <strong>{s.label}</strong>
                <span className="es">{s.es}</span>
              </button>
            ))}
          </div>
          <button className="btn btn-gold" onClick={music.toggleMusic}>{music.playing ? 'Pause the music' : 'Press play'}</button>
        </div>

        <div>
          <h2 className="disp section-title juke-heading">On rotation <span className="es">en rotación</span></h2>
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
      </div>
    </section>
  )
}
