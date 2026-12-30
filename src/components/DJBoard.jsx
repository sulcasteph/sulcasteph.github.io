import { useEffect, useState } from 'react'
import Deck from './Deck'
import Visualizer from './Visualizer'
import { hitPad, PADS } from '../music'

const START = ['First time?', 'Press Play on both decks, hit Sync on one, then move the crossfader.']

export default function DJBoard({ music }) {
  const [hint, setHint] = useState(START)
  const [hot, setHot] = useState(null) // the pad that was just hit

  function tap(i) {
    hitPad(i)
    setHot(i)
  }

  // Keys 1 to 8 play the pads
  useEffect(() => {
    function onKey(e) {
      const i = PADS.findIndex((p) => p.key === e.key)
      if (i >= 0 && !e.repeat && !e.metaKey && !e.ctrlKey) { hitPad(i); setHot(i) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // Turn the pad's light off again
  useEffect(() => {
    if (hot === null) return
    const timer = setTimeout(() => setHot(null), 160)
    return () => clearTimeout(timer)
  }, [hot])

  return (
    <div className="board">
      <div className="board-screen">
        <Visualizer />
        <p className="board-hint" aria-live="polite"><strong>{hint[0]}</strong> {hint[1]}</p>
      </div>

      <div className="board-main">
        <Deck id={1} music={music} setHint={setHint} />

        <div className="mixer">
          <div className="pads" role="group" aria-label="Sound pads" onPointerEnter={() => setHint(['Pads', 'Sound effects. Tap them or press 1 to 8 on your keyboard.'])}>
            {PADS.map((p, i) => (
              <button key={p.label} className={`pad ${hot === i ? 'hot' : ''}`} onPointerDown={() => tap(i)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') tap(i) }}>
                {p.label}<small>{p.key}</small>
              </button>
            ))}
          </div>

          <label className="fader" onPointerEnter={() => setHint(['Crossfader', 'Slides between the songs. Left is deck 1, right is deck 2.'])}>
            <span>1</span>
            <input type="range" min="0" max="1" step="0.01" value={music.fader} aria-label="Crossfader" onChange={(e) => music.moveFader(Number(e.target.value))} />
            <span>2</span>
          </label>
        </div>

        <Deck id={2} music={music} setHint={setHint} />
      </div>
    </div>
  )
}
