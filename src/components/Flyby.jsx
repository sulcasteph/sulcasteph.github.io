import Cast from './Cast'

// The squad zooms across the screen once, right after the intro
export default function Flyby() {
  return (
    <div className="flyby" aria-hidden="true">
      <span><Cast kind="disco" size={90} /></span>
      <span><Cast kind="byte" size={104} /></span>
      <span><Cast kind="ducky" size={100} /></span>
    </div>
  )
}
