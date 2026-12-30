import { useRef, useState } from 'react'
import { scratch } from '../music'

const HINTS = {
  jog: ['Jog wheel', 'The big record. Drag it to scratch.'],
  play: ['Play', 'Starts and stops this song.'],
  sync: ['Sync', 'Matches this song’s speed to the other one, so the beats land together.'],
  bass: ['Bass', 'Cuts the low notes. DJs turn one song’s bass off so two don’t clash.'],
  tempo: ['Tempo', 'Speeds this song up or slows it down.'],
}

export default function Deck({ id, music, setHint }) {
  const deck = music.decks[id]
  const [angle, setAngle] = useState(0)
  const last = useRef(null) // where the finger was a moment ago

  const hint = (name) => ({ onPointerEnter: () => setHint(HINTS[name]), onFocus: () => setHint(HINTS[name]) })

  // Angle from the center of the record to the finger
  function fingerAngle(e) {
    const box = e.currentTarget.getBoundingClientRect()
    return (Math.atan2(e.clientY - box.top - box.height / 2, e.clientX - box.left - box.width / 2) * 180) / Math.PI
  }

  function drag(e) {
    if (last.current === null) return
    const now = fingerAngle(e)
    let moved = now - last.current
    if (moved > 180) moved -= 360 // crossing the left edge jumps from 180 to -180
    if (moved < -180) moved += 360
    if (Math.abs(moved) < 3) return
    last.current = now
    setAngle((a) => a + moved)
    scratch(id, moved)
  }

  return (
    <div className={`deck ${deck.playing ? 'playing' : ''}`} role="group" aria-label={`Deck ${id}`}>
      <p className="deck-lcd"><strong>{deck.track.title}</strong><span>{Math.round(deck.bpm)} BPM</span></p>

      <button
        className="jog"
        aria-label={`Scratch deck ${id}`}
        {...hint('jog')}
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); last.current = fingerAngle(e) }}
        onPointerMove={drag}
        onPointerUp={() => { last.current = null }}
        onPointerCancel={() => { last.current = null }}
        onKeyDown={(e) => { if (e.key === 'Enter') { setAngle((a) => a + 25); scratch(id, 25) } }}
      >
        <span className="jog-turn" style={{ transform: `rotate(${angle}deg)` }}>
          <span className="jog-disc"><span className="jog-label" style={{ background: deck.track.cover }} /><span className="jog-mark" /></span>
        </span>
      </button>

      <div className="deck-btns">
        <button className={`key play ${deck.playing ? 'lit' : ''}`} aria-pressed={deck.playing} onClick={() => music.toggle(id)} {...hint('play')}>{deck.playing ? 'Pause' : 'Play'}</button>
        <button className="key" onClick={() => music.sync(id)} {...hint('sync')}>Sync</button>
        <button className={`key ${deck.bass ? 'lit blue' : ''}`} aria-pressed={deck.bass} onClick={() => music.toggleBass(id)} {...hint('bass')}>Bass</button>
      </div>

      <label className="tempo" {...hint('tempo')}>
        <span>Tempo</span>
        <input type="range" min={deck.track.bpm * 0.75} max={deck.track.bpm * 1.25} step="0.5" value={deck.bpm} onChange={(e) => music.setBpm(id, Number(e.target.value))} />
      </label>
    </div>
  )
}
