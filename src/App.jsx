import { useState } from 'react'
import Blobs from './components/Blobs'
import TopBar from './components/TopBar'
import BottomBar from './components/BottomBar'
import Boot from './components/Boot'
import Flyby from './components/Flyby'
import Guide from './components/Guide'
import Home from './rooms/Home'
import Lab from './rooms/Lab'
import Resume from './rooms/Resume'
import HeroHQ from './rooms/HeroHQ'
import Jukebox from './rooms/Jukebox'
import Menu from './rooms/Menu'
import ScreenTime from './rooms/ScreenTime'
import GameDay from './rooms/GameDay'
import OutAndAbout from './rooms/OutAndAbout'
import Familia from './rooms/Familia'
import { play, stop } from './music'

// Room id -> component. To add a room: import it, then add it here and in data/rooms.js.
const SCREENS = {
  home: Home,
  lab: Lab,
  resume: Resume,
  squad: HeroHQ,
  jukebox: Jukebox,
  menu: Menu,
  screen: ScreenTime,
  gameday: GameDay,
  nyc: OutAndAbout,
  familia: Familia,
}

// Remember for this browser tab that the intro already played
function sawIntro() {
  try { return sessionStorage.getItem('saw-intro') === 'yes' } catch { return false }
}

export default function App() {
  const [booting, setBooting] = useState(!sawIntro())
  const [flyby, setFlyby] = useState(false)
  const [guideOpen, setGuideOpen] = useState(window.innerWidth > 1100) // starts closed on small screens
  const [theme, setTheme] = useState('night')
  const [screen, setScreen] = useState('home')
  const [history, setHistory] = useState([])
  const [station, setStation] = useState('house')
  const [playing, setPlaying] = useState(false)

  function go(id) {
    if (id === screen) return
    setHistory([...history, screen])
    setScreen(id)
    setFlyby(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function back() {
    if (history.length === 0) return
    setScreen(history[history.length - 1])
    setHistory(history.slice(0, -1))
  }

  function toggleTheme() {
    setTheme(theme === 'night' ? 'day' : 'night')
  }

  function toggleMusic() {
    if (playing) stop()
    else play(station)
    setPlaying(!playing)
  }

  function pickStation(id) {
    setStation(id)
    play(id)
    setPlaying(true)
  }

  function startTour() {
    setGuideOpen(true)
    go('lab')
  }

  function finishIntro() {
    try { sessionStorage.setItem('saw-intro', 'yes') } catch { /* private mode, no problem */ }
    setBooting(false)
    setFlyby(true)
  }

  // The music lives up here, not in the Jukebox, so it keeps playing when you change rooms
  const music = { station, playing, toggleMusic, pickStation }
  const Screen = SCREENS[screen]

  return (
    <div className={`app ${theme} ${playing ? 'grooving' : ''}`}>
      {booting && <Boot onMusic={() => pickStation(station)} onDone={finishIntro} />}
      {/* inert = can't be clicked or tabbed to while the intro covers it */}
      <div inert={booting}>
        <Blobs />
        {flyby && <Flyby />}
        <TopBar screen={screen} go={go} theme={theme} toggleTheme={toggleTheme} />

        <main className="page" key={screen}>
          <Screen go={go} music={music} startTour={startTour} replayIntro={() => setBooting(true)} />
        </main>

        <Guide key={`guide-${screen}`} screen={screen} go={go} open={guideOpen} setOpen={setGuideOpen} />
        <BottomBar canGoBack={history.length > 0} back={back} go={go} music={music} />
      </div>
    </div>
  )
}
