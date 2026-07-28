import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import LoafShape, { DOUGH_TYPES, TOPPINGS } from './LoafShape.jsx'

const SETTLE_MS = 450
const BAKE_TOTAL_MS = 7000
const TICK_MS = 50

const UNDERCOOKED_BELOW = 28
const PERFECT_BELOW = 68
const OVERBAKED_BELOW = 88

const COLOR_STOPS = [
  [0, [234, 217, 189]],
  [28, [242, 193, 78]],
  [58, [200, 134, 42]],
  [85, [139, 66, 37]],
  [100, [42, 24, 14]],
]

function loafColor(progress) {
  for (let i = 0; i < COLOR_STOPS.length - 1; i++) {
    const [p0, c0] = COLOR_STOPS[i]
    const [p1, c1] = COLOR_STOPS[i + 1]
    if (progress >= p0 && progress <= p1) {
      const t = (progress - p0) / (p1 - p0)
      const r = Math.round(c0[0] + (c1[0] - c0[0]) * t)
      const g = Math.round(c0[1] + (c1[1] - c0[1]) * t)
      const b = Math.round(c0[2] + (c1[2] - c0[2]) * t)
      return `rgb(${r}, ${g}, ${b})`
    }
  }
  const last = COLOR_STOPS.at(-1)[1]
  return `rgb(${last[0]}, ${last[1]}, ${last[2]})`
}

function resultFromProgress(progress) {
  if (progress < UNDERCOOKED_BELOW) return 'undercooked'
  if (progress < PERFECT_BELOW) return 'perfect'
  if (progress < OVERBAKED_BELOW) return 'overbaked'
  return 'burnt'
}

const RESULT_COPY = {
  undercooked: { title: 'Pulled a little early', body: 'Still doughy in the middle — give it more time next time.' },
  perfect: { title: 'Perfect bake', body: 'Golden crust, soft crumb. Exactly how we do it every morning.' },
  overbaked: { title: 'A bit past its best', body: 'Crust came out extra dark — still edible, just not ideal.' },
  burnt: { title: 'Burnt to a crisp', body: 'Left it in too long. Ready to try again?' },
}

export default function OvenGame() {
  const [doughType, setDoughType] = useState('boule')
  const [topping, setTopping] = useState('sesame')
  const [phase, setPhase] = useState('idle')
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [hasDragged, setHasDragged] = useState(false)
  const [progress, setProgress] = useState(0)
  const [result, setResult] = useState(null)
  const [bakeKey, setBakeKey] = useState(0)

  const doughRef = useRef(null)
  const ovenRef = useRef(null)
  const startPointer = useRef({ x: 0, y: 0 })
  const intervalRef = useRef(null)
  const progressRef = useRef(0)

  useEffect(() => () => clearInterval(intervalRef.current), [])

  const finishBaking = useCallback((finalProgress) => {
    clearInterval(intervalRef.current)
    setProgress(finalProgress)
    setResult(resultFromProgress(finalProgress))
    setBakeKey((k) => k + 1)
    setPhase('done')
  }, [])

  const startBaking = useCallback(() => {
    setPhase('baking')
    const startedAt = Date.now()
    intervalRef.current = setInterval(() => {
      const elapsed = Date.now() - startedAt
      const pct = Math.min(100, (elapsed / BAKE_TOTAL_MS) * 100)
      progressRef.current = pct
      setProgress(pct)
      if (pct >= 100) finishBaking(100)
    }, TICK_MS)
  }, [finishBaking])

  const handlePointerDown = useCallback((e) => {
    if (phase !== 'idle') return
    e.currentTarget.setPointerCapture(e.pointerId)
    startPointer.current = { x: e.clientX, y: e.clientY }
    setPhase('dragging')
  }, [phase])

  const handlePointerMove = useCallback((e) => {
    if (phase !== 'dragging') return
    setPos({ x: e.clientX - startPointer.current.x, y: e.clientY - startPointer.current.y })
  }, [phase])

  const handlePointerUp = useCallback(() => {
    if (phase !== 'dragging') return
    setHasDragged(true)

    const doughRect = doughRef.current.getBoundingClientRect()
    const ovenRect = ovenRef.current.getBoundingClientRect()
    const doughCenter = { x: doughRect.left + doughRect.width / 2, y: doughRect.top + doughRect.height / 2 }
    const pad = 26
    const hit =
      doughCenter.x > ovenRect.left - pad &&
      doughCenter.x < ovenRect.right + pad &&
      doughCenter.y > ovenRect.top - pad &&
      doughCenter.y < ovenRect.bottom + pad

    if (!hit) {
      setPos({ x: 0, y: 0 })
      setPhase('idle')
      return
    }

    const ovenCenter = { x: ovenRect.left + ovenRect.width / 2, y: ovenRect.top + ovenRect.height / 2 - 4 }
    setPos((prev) => ({
      x: prev.x + (ovenCenter.x - doughCenter.x),
      y: prev.y + (ovenCenter.y - doughCenter.y),
    }))
    setPhase('placing')
    setTimeout(startBaking, SETTLE_MS)
  }, [phase, startBaking])

  const pullOut = () => finishBaking(progressRef.current)

  const reset = () => {
    setPos({ x: 0, y: 0 })
    setProgress(0)
    progressRef.current = 0
    setResult(null)
    setPhase('idle')
  }

  const dragging = phase === 'dragging'
  const isBaking = phase === 'baking'
  const isDone = phase === 'done'
  const isIdle = phase === 'idle'
  const inOven = phase === 'placing' || isBaking || isDone
  const smokeBoost = isBaking ? Math.min(1, progress / 85) : isDone && result === 'burnt' ? 1 : 0
  const activeDough = DOUGH_TYPES.find((d) => d.id === doughType) || DOUGH_TYPES[0]

  return (
    <div className="relative mx-auto flex w-full max-w-md flex-col items-center select-none">
      {/* Dough type + topping picker */}
      <div className="mb-4 flex w-full flex-col items-center gap-2.5">
        <div className="flex flex-wrap justify-center gap-2">
          {DOUGH_TYPES.map((d) => (
            <button
              key={d.id}
              type="button"
              disabled={!isIdle}
              onClick={() => setDoughType(d.id)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                doughType === d.id
                  ? 'border-crust bg-crust text-cream'
                  : 'border-espresso/20 text-espresso hover:border-crust/60'
              } ${!isIdle ? 'opacity-50' : ''}`}
            >
              {d.name}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap justify-center gap-2">
          {TOPPINGS.map((t) => (
            <button
              key={t.id}
              type="button"
              disabled={!isIdle}
              onClick={() => setTopping(t.id)}
              className={`rounded-full px-3 py-1 text-[11px] font-medium uppercase tracking-wide transition-colors ${
                topping === t.id ? 'bg-gold/30 text-espresso' : 'text-espresso/50 hover:text-espresso'
              } ${!isIdle ? 'opacity-50' : ''}`}
            >
              {t.name}
            </button>
          ))}
        </div>
      </div>

      <div className="oven-exterior relative flex h-[400px] w-full flex-col items-center overflow-hidden rounded-t-[170px] rounded-b-2xl sm:h-[450px]">
        {/* Chimney + smoke */}
        <div className="oven-chimney absolute left-1/2 top-0 z-10 h-10 w-9 -translate-x-1/2 rounded-b-md" />
        <span className="oven-smoke oven-smoke-1" style={{ opacity: 0.12 + smokeBoost * 0.45 }} />
        <span className="oven-smoke oven-smoke-2" style={{ opacity: 0.08 + smokeBoost * 0.4 }} />
        <span className="oven-smoke oven-smoke-3" style={{ opacity: 0.06 + smokeBoost * 0.35 }} />

        {isIdle && !hasDragged && (
          <p className="oven-hint absolute top-14 z-30 rounded-full bg-espresso/90 px-4 py-1.5 text-xs font-semibold text-cream">
            Drag the dough into the oven →
          </p>
        )}

        {/* Decorative bread peel, tucked in the back */}
        <div className="oven-peel absolute right-4 top-16 z-0 hidden sm:block" aria-hidden="true">
          <div className="oven-peel-blade" />
          <div className="oven-peel-handle" />
        </div>

        {/* Hearth ledge the dough sits on */}
        <div className="oven-hearth absolute inset-x-0 bottom-0 z-[5] h-16" />

        <div className="relative z-10 mt-auto flex w-full flex-1 items-end justify-center pb-8">
          {/* Oven mouth / drop zone */}
          <div
            ref={ovenRef}
            className="relative h-28 w-44 overflow-hidden rounded-t-full rounded-b-2xl sm:h-32 sm:w-48"
            style={{
              background: 'radial-gradient(ellipse at 50% 90%, #f2c14e 0%, #8b4225 38%, #1e0f08 82%)',
            }}
          >
            {/* ember bed */}
            <div className="oven-ember oven-ember-1" />
            <div className="oven-ember oven-ember-2" />
            <div className="oven-ember oven-ember-3" />

            {/* layered flames */}
            <svg viewBox="0 0 120 90" className={`absolute inset-x-0 bottom-0 h-3/4 w-full transition-opacity duration-500 ${isBaking ? 'opacity-100' : 'opacity-0'}`}>
              <defs>
                <linearGradient id="flameGrad" x1="0" y1="1" x2="0" y2="0">
                  <stop offset="0%" stopColor="#c8862a" />
                  <stop offset="55%" stopColor="#f2c14e" />
                  <stop offset="100%" stopColor="#fff3c4" />
                </linearGradient>
              </defs>
              <path className="oven-flame-path oven-flame-1" d="M50,90 C40,70 44,55 52,44 C50,58 58,62 62,52 C68,64 66,78 56,88 C54,89 52,90 50,90 Z" fill="url(#flameGrad)" />
              <path className="oven-flame-path oven-flame-2" d="M68,90 C60,74 63,62 70,53 C69,64 75,67 78,59 C83,69 81,80 73,88 Z" fill="url(#flameGrad)" opacity="0.9" />
              <path className="oven-flame-path oven-flame-3" d="M35,90 C29,78 31,68 37,60 C36,69 41,71 43,65 C47,73 46,82 39,89 Z" fill="url(#flameGrad)" opacity="0.85" />
            </svg>
          </div>
        </div>

        {/* The dough — starts on the hearth ledge, bakes in place once dropped */}
        <div
          ref={doughRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className={`oven-loaf absolute bottom-8 left-8 z-20 ${activeDough.box} ${
            isIdle ? 'oven-loaf-idle cursor-grab' : ''
          } ${dragging ? 'cursor-grabbing' : ''} ${isDone ? 'oven-loaf-pop' : ''}`}
          style={{
            transform: `translate(${pos.x}px, ${pos.y}px)`,
            transition: dragging ? 'none' : 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
            touchAction: 'none',
          }}
        >
          <LoafShape type={doughType} topping={topping} color={inOven ? loafColor(progress) : 'rgb(234, 217, 189)'} />
        </div>

        {isDone && (
          <span key={bakeKey} className="pointer-events-none absolute left-1/2 top-[46%] z-20">
            <span className="oven-puff oven-puff-1" />
            <span className="oven-puff oven-puff-2" />
            <span className="oven-puff oven-puff-3" />
            <span className="oven-puff oven-puff-4" />
          </span>
        )}
      </div>

      {(isBaking || isDone) && (
        <div className="mt-5 w-56">
          <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-espresso/15">
            <div className="absolute inset-y-0 left-0 rounded-full" style={{ width: `${UNDERCOOKED_BELOW}%`, background: 'var(--color-wheat)' }} />
            <div className="absolute inset-y-0 rounded-full" style={{ left: `${UNDERCOOKED_BELOW}%`, width: `${PERFECT_BELOW - UNDERCOOKED_BELOW}%`, background: 'var(--color-gold)' }} />
            <div className="absolute inset-y-0 rounded-full" style={{ left: `${PERFECT_BELOW}%`, width: `${OVERBAKED_BELOW - PERFECT_BELOW}%`, background: 'var(--color-crust)' }} />
            <div className="absolute inset-y-0 right-0 rounded-full" style={{ width: `${100 - OVERBAKED_BELOW}%`, background: '#241209' }} />
            <div className="absolute top-1/2 h-4 w-1.5 -translate-y-1/2 rounded-full bg-espresso shadow" style={{ left: `calc(${Math.min(progress, 100)}% - 3px)` }} />
          </div>
        </div>
      )}

      {isBaking && (
        <button type="button" onClick={pullOut} className="oven-pull-btn relative z-30 mt-4 rounded-full bg-gold px-6 py-2.5 text-sm font-semibold text-espresso shadow-md transition-transform hover:scale-105 active:scale-95">
          Pull it out now!
        </button>
      )}

      {isDone && (
        <div className="oven-result relative z-30 mt-4 max-w-xs text-center">
          <p className="font-display text-lg font-semibold text-espresso">
            {result === 'perfect'
              ? `Perfect ${topping !== 'plain' ? TOPPINGS.find((t) => t.id === topping)?.name + ' ' : ''}${activeDough.name}!`
              : RESULT_COPY[result].title}
          </p>
          <p className="mt-1 text-sm text-espresso/70">{RESULT_COPY[result].body}</p>
          <div className="mt-4 flex items-center justify-center gap-3">
            {result === 'perfect' && (
              <Link to="/products" className="rounded-full bg-espresso px-5 py-2 text-xs font-semibold uppercase tracking-wide text-cream transition-colors hover:bg-crust">
                Shop the bakery
              </Link>
            )}
            <button type="button" onClick={reset} className="rounded-full border border-espresso/20 px-5 py-2 text-xs font-semibold uppercase tracking-wide text-espresso transition-colors hover:border-crust hover:text-crust">
              Bake another
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
