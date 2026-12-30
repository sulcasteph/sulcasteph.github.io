import Cast from './Cast'
import { GUIDE } from '../data/guide'
import { ROOMS } from '../data/rooms'

// Flies in when you enter a room, says one thing, and points to the next room
export default function Guide({ screen, go, open, setOpen }) {
  const tip = GUIDE[screen]
  if (!tip) return null // no guide on Home, the squad is already there

  const next = ROOMS[ROOMS.findIndex((r) => r.id === screen) + 1]

  return (
    <div className="guide">
      {open && (
        <div className="bubble guide-bubble">
          <button className="guide-close" onClick={() => setOpen(false)} aria-label="Close the guide">×</button>
          <p>{tip.text}</p>
          <button className="btn btn-gold" onClick={() => go(next ? next.id : 'home')}>
            {next ? `Next: ${next.title}` : 'Back home'}
          </button>
        </div>
      )}
      <button className="guide-char" onClick={() => setOpen(!open)} aria-label={open ? 'Hide the guide' : 'Ask the guide'} aria-expanded={open}>
        <Cast kind={tip.who} size={tip.who === 'steph' ? 66 : 84} />
      </button>
    </div>
  )
}
