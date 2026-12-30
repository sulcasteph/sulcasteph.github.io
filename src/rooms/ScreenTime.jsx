import { useState } from 'react'
import RoomHead from '../components/RoomHead'
import { CHANNELS } from '../data/channels'

export default function ScreenTime() {
  const [index, setIndex] = useState(0)
  const channel = CHANNELS[index]

  return (
    <section>
      <RoomHead num="06" title="Screen Time" es="la pantalla">What’s on my laptop at 1 a.m. Flip the channel.</RoomHead>

      <div className="tv">
        <div className="tv-set">
          <div className="tv-screen">
            {channel.img && <img key={channel.id} src={channel.img} alt={channel.alt} />}
            <span key={`static-${channel.id}`} className="tv-static" aria-hidden="true" />
            <span className="lbl tv-ch">CH 0{index + 1}</span>
          </div>
        </div>

        <div>
          <p className="lbl">{channel.meta}</p>
          <h2 className="disp tv-title">{channel.title}</h2>
          <p className="es">{channel.es}</p>
          <p className="tv-note">{channel.note}</p>
          <div className="tv-remote">
            <button className="btn btn-gold" onClick={() => setIndex((index + 1) % CHANNELS.length)}>Next channel</button>
          </div>
          <div className="scout-tabs" role="group" aria-label="Channels">
            {CHANNELS.map((c, i) => (
              <button key={c.id} className={`tab ${i === index ? 'on' : ''}`} aria-pressed={i === index} onClick={() => setIndex(i)}>{c.title}</button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
