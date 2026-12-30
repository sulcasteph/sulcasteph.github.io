import { STATIONS } from '../music'

export default function BottomBar({ canGoBack, back, go, music }) {
  const station = STATIONS.find((s) => s.id === music.station)

  return (
    <nav className="glass bottombar" aria-label="Quick controls">
      <button className="btn btn-neu" onClick={back} disabled={!canGoBack}>‹ Back</button>
      <button className="now-btn" onClick={music.toggleMusic} aria-label={music.playing ? 'Pause music' : 'Play music'}>
        <span aria-hidden="true">{music.playing ? '❚❚' : '▶'}</span>
        <span className="now-title">{music.playing ? station.title : 'play some music'}</span>
      </button>
      <button className="btn btn-acc" onClick={() => go('home')}>Home</button>
    </nav>
  )
}
