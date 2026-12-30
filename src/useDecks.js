import { useState } from 'react'
import { TRACKS } from './data/tracks'
import * as engine from './music'

const trackOf = (id) => TRACKS.find((t) => t.id === id)
const newDeck = (trackId) => ({ track: trackOf(trackId), bpm: trackOf(trackId).bpm, playing: false, bass: true })

// A custom hook: all the DJ state and buttons in one place.
// React state is what the screen shows, and the engine is what you hear. Each function updates both.
export default function useDecks() {
  const [decks, setDecks] = useState({ 1: newDeck('strain'), 2: newDeck('patio') })
  const [fader, setFader] = useState(0.5)

  const change = (id, changes) => setDecks((d) => ({ ...d, [id]: { ...d[id], ...changes } }))
  const other = (id) => (id === 1 ? 2 : 1)
  const playing = decks[1].playing || decks[2].playing

  // Which deck people mostly hear
  let live = fader <= 0.5 ? 1 : 2
  if (!decks[live].playing && decks[other(live)].playing) live = other(live)

  function play(id, track = decks[id].track, bpm = decks[id].bpm) {
    engine.load(id, track.id, bpm)
    engine.start(id)
    change(id, { track, bpm, playing: true })
  }

  function toggle(id) {
    if (!decks[id].playing) return play(id)
    engine.stop(id)
    change(id, { playing: false })
  }

  // Loading keeps a playing deck playing. If the room is silent, it starts the music.
  function load(id, trackId) {
    const track = trackOf(trackId)
    if (decks[id].playing || !playing) play(id, track, track.bpm)
    else change(id, { track, bpm: track.bpm })
  }

  function setBpm(id, bpm) {
    engine.setBpm(id, bpm)
    change(id, { bpm })
  }

  function sync(id) {
    const target = decks[other(id)].bpm
    // 66 and 122 are far apart, but 61 lines up with 122 perfectly (half speed). Pick the closest.
    const base = decks[id].track.bpm
    const bpm = [target, target / 2, target * 2].reduce((a, b) => (Math.abs(b - base) < Math.abs(a - base) ? b : a))
    setBpm(id, bpm)
    if (decks[1].playing && decks[2].playing) engine.lineUp(id)
  }

  function toggleBass(id) {
    engine.setBass(id, !decks[id].bass)
    change(id, { bass: !decks[id].bass })
  }

  function moveFader(x) {
    engine.crossfade(x)
    setFader(x)
  }

  function toggleAll() {
    if (!playing) return play(live)
    for (const id of [1, 2]) {
      engine.stop(id)
      change(id, { playing: false })
    }
  }

  function skip() {
    const next = TRACKS[(TRACKS.indexOf(decks[live].track) + 1) % TRACKS.length]
    play(live, next, next.bpm)
  }

  return { decks, fader, playing, live, toggle, load, setBpm, sync, toggleBass, moveFader, toggleAll, skip }
}
