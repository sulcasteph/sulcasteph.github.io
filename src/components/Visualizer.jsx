import { useEffect, useRef } from 'react'
import { getLevels } from '../music'

// Light bars that follow the real sound. Drawn on a canvas about 60 times a second.
export default function Visualizer() {
  const canvas = useRef(null)

  useEffect(() => {
    const c = canvas.current.getContext('2d')
    const { width, height } = canvas.current
    let frame

    function draw() {
      const levels = getLevels()
      c.clearRect(0, 0, width, height)
      for (let i = 0; i < 40; i++) {
        const h = Math.max(4, (levels[i] / 255) * height)
        c.fillStyle = i < 8 ? '#F5C451' : i < 22 ? '#8FD3FF' : '#6D8BFF'
        c.fillRect(i * (width / 40) + 2, height - h, width / 40 - 4, h)
      }
      frame = requestAnimationFrame(draw)
    }
    draw()
    return () => cancelAnimationFrame(frame)
  }, [])

  return <canvas ref={canvas} className="viz" width="640" height="90" aria-hidden="true" />
}
