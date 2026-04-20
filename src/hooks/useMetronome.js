import { useRef, useState, useCallback, useEffect } from 'react'

const SCHEDULE_AHEAD = 0.1   // seconds
const LOOKAHEAD = 25          // ms

function createAudioContext() {
  const AC = window.AudioContext || window.webkitAudioContext
  return new AC()
}

function scheduleClick(ctx, time, isAccent, volume) {
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()

  osc.connect(gain)
  gain.connect(ctx.destination)

  if (isAccent) {
    osc.frequency.setValueAtTime(1200, time)
    gain.gain.setValueAtTime(volume, time)
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.08)
    osc.start(time)
    osc.stop(time + 0.08)
  } else {
    osc.frequency.setValueAtTime(800, time)
    gain.gain.setValueAtTime(volume * 0.7, time)
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.05)
    osc.start(time)
    osc.stop(time + 0.05)
  }
}

export function useMetronome() {
  const [bpm, setBpmState] = useState(120)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentBeat, setCurrentBeat] = useState(0)
  const [beatsPerMeasure, setBeatsPerMeasure] = useState(4)
  const [volume, setVolume] = useState(0.8)

  const ctxRef = useRef(null)
  const nextNoteTimeRef = useRef(0)
  const beatCountRef = useRef(0)
  const timerRef = useRef(null)
  const bpmRef = useRef(bpm)
  const beatsRef = useRef(beatsPerMeasure)
  const volumeRef = useRef(volume)
  const isPlayingRef = useRef(false)

  bpmRef.current = bpm
  beatsRef.current = beatsPerMeasure
  volumeRef.current = volume

  const scheduler = useCallback(() => {
    if (!ctxRef.current) return
    const ctx = ctxRef.current
    while (nextNoteTimeRef.current < ctx.currentTime + SCHEDULE_AHEAD) {
      const beat = beatCountRef.current % beatsRef.current
      scheduleClick(ctx, nextNoteTimeRef.current, beat === 0, volumeRef.current)
      setCurrentBeat(beat)
      nextNoteTimeRef.current += 60 / bpmRef.current
      beatCountRef.current++
    }
    if (isPlayingRef.current) {
      timerRef.current = setTimeout(scheduler, LOOKAHEAD)
    }
  }, [])

  const start = useCallback(async () => {
    if (!ctxRef.current) {
      ctxRef.current = createAudioContext()
    }
    if (ctxRef.current.state === 'suspended') {
      await ctxRef.current.resume()
    }
    beatCountRef.current = 0
    nextNoteTimeRef.current = ctxRef.current.currentTime + 0.05
    isPlayingRef.current = true
    setIsPlaying(true)
    scheduler()
  }, [scheduler])

  const stop = useCallback(() => {
    isPlayingRef.current = false
    setIsPlaying(false)
    setCurrentBeat(0)
    if (timerRef.current) clearTimeout(timerRef.current)
  }, [])

  const toggle = useCallback(() => {
    if (isPlayingRef.current) stop()
    else start()
  }, [start, stop])

  const setBpm = useCallback((val) => {
    const clamped = Math.min(300, Math.max(20, Number(val)))
    setBpmState(clamped)
  }, [])

  useEffect(() => () => stop(), [stop])

  return {
    bpm, setBpm,
    isPlaying, toggle, start, stop,
    currentBeat,
    beatsPerMeasure, setBeatsPerMeasure,
    volume, setVolume,
  }
}
