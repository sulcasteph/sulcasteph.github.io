const SHAPES = ['♪', '♫', '♩', '♬']

// Music notes that float up while something is playing. The CSS does the moving.
export default function Notes() {
  return (
    <div className="notes" aria-hidden="true">
      {Array.from({ length: 22 }, (_, i) => (
        <span key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${-i * 0.7}s`, animationDuration: `${11 + (i % 5)}s`, fontSize: 24 + ((i * 7) % 26) }}>
          {SHAPES[i % SHAPES.length]}
        </span>
      ))}
    </div>
  )
}
