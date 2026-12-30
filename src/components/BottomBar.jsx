export default function BottomBar({ canGoBack, back, go, music }) {
  const track = music.decks[music.live].track

  return (
    <nav className="glass bottombar" aria-label="Quick controls">
      <button className="btn btn-neu" onClick={back} disabled={!canGoBack}>‹ Back</button>
      <button className="now-btn" onClick={music.toggleAll} aria-label={music.playing ? 'Pause music' : 'Play music'}>
        <span aria-hidden="true">{music.playing ? '❚❚' : '▶'}</span>
        <span className="now-title">{music.playing ? track.title : 'play some music'}</span>
      </button>
      {music.playing && <button className="now-skip" onClick={music.skip} aria-label="Next song">▶▎</button>}
      <button className="btn btn-acc" onClick={() => go('home')}>Home</button>
    </nav>
  )
}
