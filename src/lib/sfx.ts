type SfxTone = {
  freq: number
  endFreq?: number
  start: number
  duration: number
  peak: number
  type: OscillatorType
}

const STORAGE_KEY = 'belajarpas:sound'

let enabled: boolean | null = null
let context: AudioContext | null = null

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

function readEnabled(): boolean {
  if (enabled !== null) return enabled
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === 'on') enabled = true
    else if (stored === 'off') enabled = false
    else enabled = !prefersReducedMotion()
  } catch {
    enabled = !prefersReducedMotion()
  }
  return enabled
}

export function isSoundEnabled(): boolean {
  return readEnabled()
}

export function setSoundEnabled(value: boolean): void {
  enabled = value
  try {
    window.localStorage.setItem(STORAGE_KEY, value ? 'on' : 'off')
  } catch {
    // storage can be unavailable in private mode; keep in-memory preference
  }
}

function getContext(): AudioContext | null {
  if (typeof window === 'undefined') return null
  const Ctor =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  if (!Ctor) return null
  if (!context) {
    try {
      context = new Ctor()
    } catch {
      return null
    }
  }
  if (context.state === 'suspended') {
    void context.resume().catch(() => {})
  }
  return context
}

function playTones(tones: SfxTone[]): void {
  const audio = getContext()
  if (!audio) return
  const now = audio.currentTime

  for (const tone of tones) {
    const start = now + tone.start
    const end = start + tone.duration
    const osc = audio.createOscillator()
    const gain = audio.createGain()

    osc.type = tone.type
    osc.frequency.setValueAtTime(tone.freq, start)
    if (tone.endFreq) {
      osc.frequency.exponentialRampToValueAtTime(tone.endFreq, end)
    }

    gain.gain.setValueAtTime(0.0001, start)
    gain.gain.exponentialRampToValueAtTime(tone.peak, start + 0.012)
    gain.gain.exponentialRampToValueAtTime(0.0001, end)

    osc.connect(gain)
    gain.connect(audio.destination)
    osc.start(start)
    osc.stop(end + 0.02)
  }
}

export function playClick(): void {
  if (!readEnabled()) return
  playTones([{ freq: 600, endFreq: 420, start: 0, duration: 0.07, peak: 0.035, type: 'triangle' }])
}

export function playSelect(): void {
  if (!readEnabled()) return
  playTones([
    { freq: 520, endFreq: 700, start: 0, duration: 0.07, peak: 0.045, type: 'sine' },
    { freq: 780, endFreq: 920, start: 0.05, duration: 0.09, peak: 0.035, type: 'sine' },
  ])
}
