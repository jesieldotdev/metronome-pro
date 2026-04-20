import { useEffect, useRef } from 'react'

export function BeatIndicator({ currentBeat, beatsPerMeasure, isPlaying }) {
  const dotRefs = useRef([])

  useEffect(() => {
    if (!isPlaying) return
    const el = dotRefs.current[currentBeat]
    if (!el) return
    const cls = currentBeat === 0 ? 'beat-dot-pulse-accent' : 'beat-dot-pulse'
    el.classList.remove('beat-dot-pulse', 'beat-dot-pulse-accent')
    void el.offsetWidth
    el.classList.add(cls)
  }, [currentBeat, isPlaying])

  return (
    <div className="flex gap-3 justify-center items-center h-10">
      {Array.from({ length: beatsPerMeasure }).map((_, i) => {
        const isAccent = i === 0
        return (
          <div
            key={i}
            ref={(el) => (dotRefs.current[i] = el)}
            className="rounded-full"
            style={{
              width: isAccent ? '14px' : '9px',
              height: isAccent ? '14px' : '9px',
              background: isAccent ? 'var(--gold)' : 'var(--fade)',
              opacity: isPlaying ? 1 : 0.2,
              flexShrink: 0,
            }}
          />
        )
      })}
    </div>
  )
}
