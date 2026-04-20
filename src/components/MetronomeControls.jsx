import { Volume2 } from 'lucide-react'
import { BpmDisplay } from './BpmDisplay'
import { BeatIndicator } from './BeatIndicator'

const TIME_SIGNATURES = [2, 3, 4, 5, 6, 7, 8]

function PlayIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
      <polygon points="6,3 20,12 6,21" />
    </svg>
  )
}

function StopIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
      <rect x="4" y="4" width="16" height="16" rx="2" />
    </svg>
  )
}

export function MetronomeControls({ metronome }) {
  const {
    bpm, setBpm, isPlaying, toggle,
    currentBeat, beatsPerMeasure, setBeatsPerMeasure,
    volume, setVolume,
  } = metronome

  return (
    <div className="flex flex-col items-center gap-7">
      <BpmDisplay bpm={bpm} onChange={setBpm} isPlaying={isPlaying} />

      <BeatIndicator
        currentBeat={currentBeat}
        beatsPerMeasure={beatsPerMeasure}
        isPlaying={isPlaying}
      />

      {/* Time signature */}
      <div className="flex flex-col items-center gap-3 w-full">
        <p className="text-[10px] tracking-[0.3em] uppercase font-semibold" style={{ color: 'var(--fade)' }}>
          Compasso
        </p>
        <div className="flex gap-2 flex-wrap justify-center">
          {TIME_SIGNATURES.map((n) => (
            <button
              key={n}
              onClick={() => setBeatsPerMeasure(n)}
              className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all ${beatsPerMeasure === n ? 'gold-glow-sm' : ''}`}
              style={{
                background: beatsPerMeasure === n ? 'var(--gold)' : 'var(--surface)',
                border: `1px solid ${beatsPerMeasure === n ? 'var(--gold)' : 'var(--rim)'}`,
                color: beatsPerMeasure === n ? '#0b0a08' : 'var(--fade)',
              }}
            >
              {n}/4
            </button>
          ))}
        </div>
      </div>

      {/* Circular play/stop button */}
      <button
        onClick={toggle}
        className={`w-20 h-20 rounded-full flex items-center justify-center transition-all active:scale-[0.94] ${isPlaying ? '' : 'gold-glow'}`}
        style={isPlaying ? {
          background: 'var(--danger-bg)',
          border: '2px solid var(--danger-rim)',
          color: 'var(--danger)',
        } : {
          background: 'var(--gold)',
          border: '2px solid var(--gold)',
          color: '#0b0a08',
        }}
      >
        {isPlaying ? <StopIcon /> : <PlayIcon />}
      </button>

      {/* Volume */}
      <div className="flex items-center gap-3 w-full max-w-xs">
        <Volume2 size={14} className="shrink-0" style={{ color: 'var(--fade)' }} />
        <input
          type="range"
          min={0} max={1} step={0.01}
          value={volume}
          onChange={(e) => setVolume(parseFloat(e.target.value))}
          className="track-range flex-1"
        />
        <span className="text-xs w-8 text-right tabular-nums" style={{ color: 'var(--fade)', fontFamily: "'Space Mono', monospace" }}>
          {Math.round(volume * 100)}
        </span>
      </div>
    </div>
  )
}
