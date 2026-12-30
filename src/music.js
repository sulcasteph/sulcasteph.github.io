// A tiny music machine. No audio files: the browser plays every note live.
// Each "step" is a 16th note, and 16 steps make one bar.

export const STATIONS = [
  { id: 'house', label: 'House', es: 'pa’ bailar', bpm: 122, title: 'deep house, late night' },
  { id: 'rnb', label: 'R&B', es: 'suavecito', bpm: 66, title: 'slow jams, 2 a.m.' },
  { id: 'lofi', label: 'Lo-fi', es: 'tranqui', bpm: 78, title: 'lo-fi for debugging' },
]

// Four chords per station, one per bar. The numbers are piano keys (60 = middle C).
const CHORDS = {
  house: [[57, 60, 64, 67], [53, 57, 60, 64], [48, 52, 55, 59], [55, 59, 62, 65]],
  rnb: [[61, 65, 68, 72], [60, 63, 67, 70], [58, 61, 65, 68], [63, 67, 70, 73]],
  lofi: [[53, 57, 60, 64], [52, 55, 59, 62], [50, 53, 57, 60], [48, 52, 55, 59]],
}

let ctx, out, noise, timer
let step = 0
let nextTime = 0

function setup() {
  ctx = new AudioContext()
  out = ctx.createGain()
  out.gain.value = 0.5
  const filter = ctx.createBiquadFilter() // takes the harsh highs off
  filter.type = 'lowpass'
  filter.frequency.value = 2600
  out.connect(filter).connect(ctx.destination)

  // One second of static, used for the snare and hi-hats
  noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate)
  const data = noise.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
}

function note(key, t, length, type, volume) {
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = type
  osc.frequency.value = 440 * 2 ** ((key - 69) / 12) // piano key -> pitch
  gain.gain.setValueAtTime(0.0001, t)
  gain.gain.exponentialRampToValueAtTime(volume, t + Math.min(0.15, length * 0.3))
  gain.gain.exponentialRampToValueAtTime(0.0001, t + length)
  osc.connect(gain).connect(out)
  osc.start(t)
  osc.stop(t + length + 0.05)
}

function kick(t) {
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.frequency.setValueAtTime(115, t)
  osc.frequency.exponentialRampToValueAtTime(42, t + 0.15)
  gain.gain.setValueAtTime(0.65, t)
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.32)
  osc.connect(gain).connect(out)
  osc.start(t)
  osc.stop(t + 0.35)
}

function hit(t, pitch, volume, length) {
  const src = ctx.createBufferSource()
  const filter = ctx.createBiquadFilter()
  const gain = ctx.createGain()
  src.buffer = noise
  filter.type = 'highpass'
  filter.frequency.value = pitch
  gain.gain.setValueAtTime(volume, t)
  gain.gain.exponentialRampToValueAtTime(0.0001, t + length)
  src.connect(filter).connect(gain).connect(out)
  src.start(t, Math.random() * 0.5)
  src.stop(t + length + 0.02)
}

function playStep(station, t, len) {
  const s = step % 16
  const chord = CHORDS[station][Math.floor(step / 16) % 4]
  const bass = chord[0] - 24

  if (station === 'house') {
    if (s % 4 === 0) kick(t)
    if (s === 4 || s === 12) hit(t, 1200, 0.15, 0.13)
    if (s % 4 === 2) {
      hit(t, 8000, 0.06, 0.12)
      note(bass, t, len * 1.6, 'sine', 0.16)
    }
    if (s === 3 || s === 6 || s === 11) chord.forEach((n) => note(n, t, len * 1.4, 'triangle', 0.035))
    return
  }

  // R&B and lo-fi share a slower groove
  const slow = station === 'rnb'
  if (s === 0) {
    chord.forEach((n) => note(n, t, len * 16, 'triangle', 0.028))
    note(bass + 12, t, len * 8, 'sine', 0.13)
  }
  if (s === 0 || s === (slow ? 9 : 7) || (!slow && s === 10)) kick(t)
  if (s === 4 || s === 12) hit(t, slow ? 2600 : 1800, 0.12, slow ? 0.09 : 0.18)
  if (s % 2 === 0) hit(t, 7500, 0.025, 0.05)
  if (s === 6 || s === 14) note(chord[(step + s) % 4] + 12, t, len * 3, 'sine', 0.03)
}

export function play(stationId) {
  if (!ctx) setup()
  ctx.resume()
  clearInterval(timer)
  step = 0
  nextTime = ctx.currentTime + 0.08
  const len = 60 / STATIONS.find((s) => s.id === stationId).bpm / 4

  // Every 60ms, line up any notes due in the next quarter second
  timer = setInterval(() => {
    while (nextTime < ctx.currentTime + 0.25) {
      playStep(stationId, nextTime, len)
      nextTime += len
      step++
    }
  }, 60)
}

export function stop() {
  clearInterval(timer)
}
