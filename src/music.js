// The music engine. No audio files: the browser plays every note live (Web Audio API).
//
// The path the sound takes:
//   deck 1 -> bass knob -> fader side 1 -+
//   deck 2 -> bass knob -> fader side 2 -+-> master -> speakers
//   pads   ------------------------------+

import { TRACKS } from './data/tracks'

// One bar is 16 boxes. x = hit the drum, dot = silence.
const BEATS = {
  house:   { kick: 'x...x...x...x...', snare: '....x.......x...', hat: '..x...x...x...x.', bass: '..x...x...x...x.', stab: '...x..x....x....' },
  dembow:  { kick: 'x...x...x...x...', snare: '...x..x....x..x.', hat: 'x.x.x.x.x.x.x.x.', bass: 'x..x..x.x..x..x.', stab: '..x...x...x...x.' },
  boombap: { kick: 'x......x..x.....', snare: '....x.......x...', hat: 'x.x.x.x.x.x.x.x.', bass: 'x.......x.......', stab: '' },
  slow:    { kick: 'x........x......', snare: '....x.......x...', hat: 'x.x.x.x.x.x.x.xx', bass: 'x.........x.....', stab: '' },
}

let ctx, master, noise, analyser
const decks = {} // 1 and 2

function setup() {
  if (ctx) return
  ctx = new AudioContext()
  master = ctx.createGain()
  master.gain.value = 0.6
  analyser = ctx.createAnalyser() // lets the light bars see the sound
  analyser.fftSize = 128
  const limiter = ctx.createDynamicsCompressor() // stops two loud songs from crackling
  master.connect(limiter).connect(analyser).connect(ctx.destination)

  // One second of static, used for snares, hi-hats, and scratches
  noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate)
  const data = noise.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1

  for (const id of [1, 2]) {
    const input = ctx.createGain()
    const bass = ctx.createBiquadFilter()
    bass.type = 'lowshelf'
    bass.frequency.value = 220
    const side = ctx.createGain()
    input.connect(bass).connect(side).connect(master)
    decks[id] = { input, bass, side, track: null, bpm: 120, step: 0, next: 0, timer: null }
  }
  crossfade(0.5)
}

/* ---------- INSTRUMENTS ---------- */
function note(out, key, t, length, type, volume) {
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = type
  osc.frequency.value = 440 * 2 ** ((key - 69) / 12) // piano key -> pitch
  gain.gain.setValueAtTime(0.0001, t)
  gain.gain.exponentialRampToValueAtTime(volume, t + Math.min(0.12, length * 0.3))
  gain.gain.exponentialRampToValueAtTime(0.0001, t + length)
  osc.connect(gain).connect(out)
  osc.start(t)
  osc.stop(t + length + 0.05)
}

function slide(out, from, to, t, length, type, volume) {
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(from, t)
  osc.frequency.exponentialRampToValueAtTime(to, t + length * 0.6)
  gain.gain.setValueAtTime(volume, t)
  gain.gain.exponentialRampToValueAtTime(0.0001, t + length)
  osc.connect(gain).connect(out)
  osc.start(t)
  osc.stop(t + length + 0.05)
}

function hit(out, t, pitch, volume, length, type = 'highpass') {
  const src = ctx.createBufferSource()
  const filter = ctx.createBiquadFilter()
  const gain = ctx.createGain()
  src.buffer = noise
  filter.type = type
  filter.frequency.value = pitch
  gain.gain.setValueAtTime(volume, t)
  gain.gain.exponentialRampToValueAtTime(0.0001, t + length)
  src.connect(filter).connect(gain).connect(out)
  src.start(t, Math.random() * 0.5)
  src.stop(t + length + 0.02)
}

/* ---------- PLAYING A TRACK ---------- */
const stepLength = (deck) => 60 / deck.bpm / 4

function playStep(deck, t) {
  const { track, input } = deck
  const len = stepLength(deck)
  const s = deck.step % 16
  const chord = track.chords[Math.floor(deck.step / 16) % 4]
  const beat = BEATS[track.beat]

  if (beat.kick[s] === 'x') slide(input, 120, 42, t, 0.32, 'sine', 0.7)
  if (beat.snare[s] === 'x') hit(input, t, 1500, 0.16, 0.14)
  if (beat.hat[s] === 'x') hit(input, t, 7500, 0.035, 0.06)
  if (beat.bass[s] === 'x') note(input, chord[0] - 24 + (chord[0] < 52 ? 12 : 0), t, len * 1.8, 'sine', 0.2)
  if (beat.stab[s] === 'x') chord.forEach((k) => note(input, k, t, len * 1.4, 'triangle', 0.04))
  if (!beat.stab && s === 0) chord.forEach((k) => note(input, k, t, len * 16, 'triangle', 0.035)) // slow songs hold the chord
  if (track.lead[s] !== '.') note(input, chord[track.lead[s]] + 12, t, len * 2.5, 'sine', 0.05)
}

export function load(id, trackId, bpm) {
  setup()
  decks[id].track = TRACKS.find((t) => t.id === trackId)
  decks[id].bpm = bpm
  decks[id].step = 0
}

export function start(id) {
  setup()
  ctx.resume()
  const deck = decks[id]
  clearInterval(deck.timer)
  deck.step = 0
  deck.next = ctx.currentTime + 0.08
  // Every 60ms, line up the notes due in the next quarter second
  deck.timer = setInterval(() => {
    if (deck.next < ctx.currentTime - 0.5) deck.next = ctx.currentTime + 0.05 // tab was asleep, skip ahead
    while (deck.next < ctx.currentTime + 0.25) {
      playStep(deck, deck.next)
      deck.next += stepLength(deck)
      deck.step++
    }
  }, 60)
}

export function stop(id) {
  if (decks[id]) clearInterval(decks[id].timer)
}

/* ---------- THE CONTROLS ---------- */
export function setBpm(id, bpm) {
  if (decks[id]) decks[id].bpm = bpm
}

// Restart this deck exactly when the other one starts its next bar, so the beats land together
export function lineUp(id) {
  const deck = decks[id]
  const other = decks[id === 1 ? 2 : 1]
  const stepsLeft = (16 - (other.step % 16)) % 16
  deck.step = 0
  deck.next = other.next + stepsLeft * stepLength(other)
}

export function setBass(id, on) {
  setup()
  decks[id].bass.gain.setTargetAtTime(on ? 0 : -30, ctx.currentTime, 0.03)
}

// 0 = only deck 1, 1 = only deck 2. The curve keeps the volume steady in the middle.
export function crossfade(x) {
  setup()
  decks[1].side.gain.setTargetAtTime(Math.cos((x * Math.PI) / 2), ctx.currentTime, 0.02)
  decks[2].side.gain.setTargetAtTime(Math.sin((x * Math.PI) / 2), ctx.currentTime, 0.02)
}

export function scratch(id, speed) {
  setup()
  ctx.resume()
  const t = ctx.currentTime
  hit(master, t, 500 + Math.min(Math.abs(speed), 40) * 70, 0.35, 0.09, 'bandpass')
  // Duck the song for a moment, like a hand on the record
  const g = decks[id].input.gain
  g.cancelScheduledValues(t)
  g.setTargetAtTime(0.12, t, 0.01)
  g.setTargetAtTime(1, t + 0.12, 0.05)
}

export const PADS = [
  { label: 'Kick', key: '1', play: (t) => slide(master, 150, 40, t, 0.4, 'sine', 0.9) },
  { label: 'Snare', key: '2', play: (t) => hit(master, t, 1300, 0.4, 0.2) },
  { label: 'Clap', key: '3', play: (t) => [0, 0.02, 0.04].forEach((d) => hit(master, t + d, 1100, 0.3, 0.12, 'bandpass')) },
  { label: 'Hat', key: '4', play: (t) => hit(master, t, 8000, 0.2, 0.08) },
  { label: 'Horn', key: '5', play: (t) => [0, 0.16, 0.32].forEach((d) => [440, 554, 659].forEach((f) => slide(master, f, f * 0.97, t + d, d === 0.32 ? 0.6 : 0.13, 'sawtooth', 0.07))) },
  { label: 'Laser', key: '6', play: (t) => slide(master, 1800, 120, t, 0.35, 'square', 0.1) },
  { label: 'Riser', key: '7', play: (t) => slide(master, 180, 1500, t, 1.6, 'sawtooth', 0.09) },
  { label: 'Drop', key: '8', play: (t) => slide(master, 220, 32, t, 1.4, 'sine', 0.8) },
]

export function hitPad(i) {
  setup()
  ctx.resume()
  PADS[i].play(ctx.currentTime + 0.01)
}

// How loud each slice of the sound is right now, low notes first (0 to 255)
export function getLevels() {
  const levels = new Uint8Array(64)
  if (analyser) analyser.getByteFrequencyData(levels)
  return levels
}
