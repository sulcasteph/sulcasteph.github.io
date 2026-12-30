import { useState } from 'react'
import { TRACKS } from '../data/tracks'

// Flip through records like a crate at a record store
export default function Crate({ music }) {
  const [index, setIndex] = useState(0)
  const track = TRACKS[index]
  const flip = (by) => setIndex((index + by + TRACKS.length) % TRACKS.length)

  return (
    <div className="crate" onKeyDown={(e) => { if (e.key === 'ArrowRight') flip(1); if (e.key === 'ArrowLeft') flip(-1) }}>
      <div className="crate-row">
        {TRACKS.map((t, i) => {
          // 0 is the one in front, negative is to the left. The math makes the crate loop around.
          const away = ((i - index + 4 + TRACKS.length) % TRACKS.length) - 4
          return (
            <button
              key={t.id}
              className={`record ${away === 0 ? 'front' : ''} ${away === -4 ? 'hidden' : ''}`}
              tabIndex={away === -4 ? -1 : 0}
              style={{ '--away': away, '--far': Math.abs(away), '--side': Math.sign(away), background: t.cover }}
              onClick={() => setIndex(i)}
              aria-label={t.title}
              aria-pressed={away === 0}
            />
          )
        })}
      </div>

      <div className="crate-info">
        <button className="btn-neu crate-flip" onClick={() => flip(-1)} aria-label="Previous record">‹</button>
        <div aria-live="polite">
          <h3 className="disp">{track.title}</h3>
          <p>{track.genre} · {track.bpm} BPM</p>
        </div>
        <button className="btn-neu crate-flip" onClick={() => flip(1)} aria-label="Next record">›</button>
      </div>
      <div className="crate-load">
        <button className="btn btn-gold" onClick={() => music.load(1, track.id)}>Load on deck 1</button>
        <button className="btn btn-gold" onClick={() => music.load(2, track.id)}>Load on deck 2</button>
      </div>
    </div>
  )
}
