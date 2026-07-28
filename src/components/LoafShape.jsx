// Hand-drawn SVG silhouettes for each dough type, built from reliable
// primitives (ellipses via twin arcs, pill rects, thick single arcs)
// rather than free-hand bezier blobs, so shapes stay crisp and readable
// at small sizes. Shared 0 0 200 130 viewBox so shapes swap in one slot.

function darken(rgbStr, factor) {
  const m = rgbStr.match(/\d+/g)
  if (!m) return rgbStr
  const [r, g, b] = m.map(Number)
  return `rgb(${Math.round(r * factor)}, ${Math.round(g * factor)}, ${Math.round(b * factor)})`
}

function lighten(rgbStr, amount) {
  const m = rgbStr.match(/\d+/g)
  if (!m) return rgbStr
  const [r, g, b] = m.map(Number)
  const l = (v) => Math.min(255, v + amount)
  return `rgb(${l(r)}, ${l(g)}, ${l(b)})`
}

const SPECKS = {
  boule: [
    [72, 42], [88, 36], [104, 34], [120, 38], [134, 46],
    [64, 58], [140, 60], [78, 70], [122, 72], [100, 76],
  ],
  bagel: [
    [58, 40], [72, 30], [90, 26], [110, 26], [128, 30], [142, 40],
    [148, 55], [52, 55], [64, 68], [136, 68],
  ],
  baguette: [
    [35, 62], [55, 60], [75, 63], [95, 60], [115, 63], [135, 60], [155, 63], [170, 62],
  ],
  croissant: [
    [72, 40], [88, 30], [104, 26], [120, 32], [110, 55], [90, 58],
  ],
}

function Specks({ shape, topping, baseColor }) {
  if (topping === 'plain') return null
  const points = SPECKS[shape] || []
  const seedColor = '#e8d9a8'
  const saltColor = '#f5f0e6'
  const poppyColor = '#2a1f14'

  return (
    <g>
      {points.map(([x, y], i) => {
        if (topping === 'sesame') {
          return (
            <ellipse
              key={i} cx={x} cy={y} rx="3.2" ry="1.8" fill={seedColor}
              stroke={darken(baseColor, 0.7)} strokeWidth="0.4"
              transform={`rotate(${(i * 37) % 180} ${x} ${y})`}
            />
          )
        }
        const kind = i % 3
        if (kind === 0) {
          return (
            <ellipse key={i} cx={x} cy={y} rx="3.2" ry="1.8" fill={seedColor}
              transform={`rotate(${(i * 41) % 180} ${x} ${y})`} />
          )
        }
        if (kind === 1) return <circle key={i} cx={x} cy={y} r="1.6" fill={poppyColor} />
        return (
          <polygon key={i}
            points={`${x - 2.4},${y} ${x},${y - 2.4} ${x + 2.4},${y} ${x},${y + 2.4}`}
            fill={saltColor}
          />
        )
      })}
    </g>
  )
}

function Boule({ color, topping }) {
  const slash = darken(color, 0.5)
  const shade = darken(color, 0.82)
  const shine = lighten(color, 30)
  return (
    <g>
      <ellipse cx="100" cy="112" rx="62" ry="7" fill="rgba(20,10,5,0.18)" />
      <ellipse cx="100" cy="72" rx="62" ry="46" fill={color} />
      <path d="M40,80 A62,46 0 0 0 160,80 A62,58 0 0 1 40,80 Z" fill={shade} opacity="0.4" />
      <ellipse cx="82" cy="46" rx="30" ry="16" fill={shine} opacity="0.35" />
      <g fill="none" stroke={slash} strokeWidth="3.2" strokeLinecap="round">
        <path d="M70,42 L100,86" />
        <path d="M100,38 L112,88" />
        <path d="M130,42 L100,86" />
      </g>
      <Specks shape="boule" topping={topping} baseColor={color} />
    </g>
  )
}

function Bagel({ color, topping }) {
  const shade = darken(color, 0.82)
  const shine = lighten(color, 26)
  return (
    <g>
      <ellipse cx="100" cy="106" rx="58" ry="6" fill="rgba(20,10,5,0.18)" />
      <path
        fillRule="evenodd"
        fill={color}
        d="M38,70 A62,42 0 1 0 162,70 A62,42 0 1 0 38,70 Z
           M124,70 A24,16 0 1 0 76,70 A24,16 0 1 0 124,70 Z"
      />
      <path d="M40,70 A60,40 0 0 0 100,108" fill="none" stroke={shade} strokeWidth="7" strokeLinecap="round" opacity="0.35" />
      <ellipse cx="76" cy="42" rx="22" ry="10" fill={shine} opacity="0.35" />
      <Specks shape="bagel" topping={topping} baseColor={color} />
    </g>
  )
}

function Baguette({ color, topping }) {
  const slash = darken(color, 0.48)
  const shade = darken(color, 0.82)
  const shine = lighten(color, 26)
  return (
    <g>
      <ellipse cx="100" cy="96" rx="88" ry="6" fill="rgba(20,10,5,0.18)" />
      <rect x="16" y="52" width="168" height="42" rx="21" fill={color} />
      <path d="M16,73 A21,21 0 0 0 37,94 L163,94 A21,21 0 0 0 184,73 A21,13 0 0 1 163,86 L37,86 A21,13 0 0 1 16,73 Z" fill={shade} opacity="0.4" />
      <ellipse cx="70" cy="60" rx="42" ry="7" fill={shine} opacity="0.3" />
      <g stroke={slash} strokeWidth="3" strokeLinecap="round">
        <path d="M40,58 L48,88" />
        <path d="M70,58 L78,88" />
        <path d="M100,58 L108,88" />
        <path d="M130,58 L138,88" />
        <path d="M160,58 L168,88" />
      </g>
      <Specks shape="baguette" topping={topping} baseColor={color} />
    </g>
  )
}

const SHAPES = { boule: Boule, bagel: Bagel, baguette: Baguette }

export const DOUGH_TYPES = [
  { id: 'boule', name: 'Country Boule', productId: 'sourdough-classic', box: 'h-20 w-20' },
  { id: 'baguette', name: 'Baguette', productId: 'baguette', box: 'h-14 w-32' },
  { id: 'bagel', name: 'Sesame Bagel', productId: null, box: 'h-20 w-20' },
]

export const TOPPINGS = [
  { id: 'plain', name: 'Plain' },
  { id: 'sesame', name: 'Sesame' },
  { id: 'everything', name: 'Everything' },
]

export default function LoafShape({ type, topping, color }) {
  const Shape = SHAPES[type] || Boule
  return (
    <svg viewBox="0 0 200 130" className="h-full w-full overflow-visible">
      <Shape color={color} topping={topping} />
    </svg>
  )
}
