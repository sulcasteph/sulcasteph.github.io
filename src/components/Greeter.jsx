import Cast from './Cast'

function greeting() {
  const hour = new Date().getHours()
  if (hour < 5) return 'Up late too?'
  if (hour < 12) return 'Good morning!'
  if (hour < 18) return 'Good afternoon!'
  return 'Good evening!'
}

export default function Greeter({ startTour }) {
  return (
    <div className="greeter">
      <div className="greeter-steph"><Cast kind="steph" size={112} /></div>
      <div className="bubble">
        <p>{greeting()} I’m mini Steph. Want the tour?</p>
        <button className="btn btn-gold" onClick={startTour}>Show me around</button>
      </div>
    </div>
  )
}
