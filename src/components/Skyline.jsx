// Each building is [x, width, height]. Drawn once here, used in the intro and on Home.
const BUILDINGS = [
  [0, 70, 90], [74, 50, 140], [128, 80, 80], [212, 40, 170], [256, 90, 110], [350, 60, 150], [414, 36, 185],
  [454, 100, 100], [558, 70, 160], [632, 54, 120], [690, 120, 75], [814, 44, 175], [862, 80, 130], [946, 60, 90],
  [1010, 40, 190], [1054, 90, 110], [1148, 70, 155], [1222, 100, 95], [1326, 50, 140], [1380, 60, 100],
]

export default function Skyline() {
  return (
    <svg className="skyline" viewBox="0 0 1440 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <pattern id="windows" width="14" height="18" patternUnits="userSpaceOnUse">
          <rect width="14" height="18" fill="#0F1832" />
          <rect x="4" y="5" width="5" height="6" fill="#F5C451" opacity="0.4" />
        </pattern>
      </defs>
      {BUILDINGS.map(([x, w, h], i) => (
        <rect key={x} className="building" style={{ animationDelay: `${i * 0.05}s` }} x={x} y={200 - h} width={w} height={h} fill="url(#windows)" />
      ))}
    </svg>
  )
}
