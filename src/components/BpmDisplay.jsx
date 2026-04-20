import { useRef, useEffect } from 'react'

const R = 80
const CIRC = 2 * Math.PI * R
const ARC = CIRC * 0.75

const TEMPO_MARKS = [
  { max: 60,  label: 'Largo',      sub: 'muito lento' },
  { max: 66,  label: 'Lento',      sub: 'lento' },
  { max: 76,  label: 'Adagio',     sub: 'pausado' },
  { max: 108, label: 'Andante',    sub: 'moderado' },
  { max: 120, label: 'Moderato',   sub: 'moderado' },
  { max: 156, label: 'Allegretto', sub: 'vivo' },
  { max: 176, label: 'Allegro',    sub: 'rápido' },
  { max: 200, label: 'Vivace',     sub: 'muito vivo' },
  { max: 301, label: 'Presto',     sub: 'veloz' },
]

function tempoFor(bpm) {
  return TEMPO_MARKS.find((t) => bpm < t.max) ?? TEMPO_MARKS.at(-1)
}

const TICK_COUNT = 24

function buildTicks() {
  const ticks = []
  for (let i = 0; i <= TICK_COUNT; i++) {
    const angle = (135 + (i / TICK_COUNT) * 270) * (Math.PI / 180)
    const major = i % 6 === 0
    const r0 = major ? R - 10 : R - 7
    const r1 = R - 2
    ticks.push({
      x1: 100 + r0 * Math.cos(angle),
      y1: 100 + r0 * Math.sin(angle),
      x2: 100 + r1 * Math.cos(angle),
      y2: 100 + r1 * Math.sin(angle),
      major,
    })
  }
  return ticks
}
const TICKS = buildTicks()

export function BpmDisplay({ bpm, onChange }) {
  const pressRef = useRef(null)
  const intervalRef = useRef(null)
  const tapTimes = useRef([])

  const startPress = (dir) => {
    onChange(bpm + dir)
    pressRef.current = setTimeout(() => {
      intervalRef.current = setInterval(
        () => onChange((b) => Math.min(300, Math.max(20, b + dir))),
        80
      )
    }, 400)
  }

  const endPress = () => {
    clearTimeout(pressRef.current)
    clearInterval(intervalRef.current)
  }

  useEffect(() => () => endPress(), [])

  const tap = () => {
    const now = performance.now()
    tapTimes.current.push(now)
    if (tapTimes.current.length > 8) tapTimes.current.shift()
    if (tapTimes.current.length >= 2) {
      const diffs = []
      for (let i = 1; i < tapTimes.current.length; i++)
        diffs.push(tapTimes.current[i] - tapTimes.current[i - 1])
      const avg = diffs.reduce((a, b) => a + b, 0) / diffs.length
      onChange(Math.round(60000 / avg))
    }
    clearTimeout(tapTimes._reset)
    tapTimes._reset = setTimeout(() => { tapTimes.current = [] }, 2000)
  }

  const progress = Math.max(0, Math.min(1, (bpm - 20) / (300 - 20)))
  const tempo = tempoFor(bpm)

  return (
    <div className="flex flex-col items-center gap-5 w-full">
      <div className="relative w-60 h-60">
        <svg viewBox="0 0 200 200" className="w-full h-full">
          {/* Tick marks */}
          {TICKS.map((t, i) => (
            <line
              key={i}
              x1={t.x1} y1={t.y1}
              x2={t.x2} y2={t.y2}
              stroke={t.major ? 'var(--rim-2)' : 'var(--rim)'}
              strokeWidth={t.major ? 1.5 : 1}
              strokeLinecap="round"
            />
          ))}

          {/* Track arc */}
          <circle
            cx="100" cy="100" r={R}
            fill="none"
            stroke="var(--rim)"
            strokeWidth={3}
            strokeLinecap="round"
            strokeDasharray={`${ARC} ${CIRC - ARC}`}
            transform="rotate(135 100 100)"
          />

          {/* Progress arc */}
          <circle
            cx="100" cy="100" r={R}
            fill="none"
            stroke="var(--gold)"
            strokeWidth={3}
            strokeLinecap="round"
            strokeDasharray={`${ARC * progress} ${CIRC}`}
            transform="rotate(135 100 100)"
          />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center gap-0.5">
          <input
            type="number"
            value={bpm}
            onChange={(e) => onChange(e.target.value)}
            min={20} max={300}
            className="text-6xl font-bold text-center bg-transparent w-40 outline-none tabular-nums [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
            style={{
              color: 'var(--ink)',
              letterSpacing: '-0.02em',
              fontFamily: "'Space Mono', monospace",
            }}
          />
          <p
            className="text-[10px] tracking-[0.3em] uppercase font-semibold"
            style={{ color: 'var(--fade)' }}
          >
            BPM
          </p>
          <p
            className="text-[11px] font-semibold mt-1 tracking-wide"
            style={{ color: 'var(--gold)', fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {tempo.label}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 w-full max-w-xs">
        <button
          onPointerDown={() => startPress(-1)}
          onPointerUp={endPress}
          onPointerLeave={endPress}
          className="w-12 h-12 rounded-xl text-2xl font-light flex items-center justify-center touch-none transition-all active:scale-95"
          style={{ background: 'var(--surface)', border: '1px solid var(--rim)', color: 'var(--ink)' }}
        >
          −
        </button>

        <button
          onClick={tap}
          className="flex-1 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all active:scale-95"
          style={{ background: 'var(--surface)', border: '1px solid var(--rim-2)', color: 'var(--ink-2)' }}
        >
          Tap
        </button>

        <button
          onPointerDown={() => startPress(1)}
          onPointerUp={endPress}
          onPointerLeave={endPress}
          className="w-12 h-12 rounded-xl text-2xl font-light flex items-center justify-center touch-none transition-all active:scale-95"
          style={{ background: 'var(--surface)', border: '1px solid var(--rim)', color: 'var(--ink)' }}
        >
          +
        </button>
      </div>

      <input
        type="range"
        min={20} max={300}
        value={bpm}
        onChange={(e) => onChange(e.target.value)}
        className="track-range w-full max-w-xs"
      />
    </div>
  )
}
