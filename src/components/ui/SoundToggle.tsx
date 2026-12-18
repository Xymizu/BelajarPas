import { useState } from 'react'
import { isSoundEnabled, playClick, setSoundEnabled } from '../../lib/sfx'

export function SoundToggle() {
  const [on, setOn] = useState(isSoundEnabled)

  const handleToggle = () => {
    const next = !on
    setSoundEnabled(next)
    setOn(next)
    if (next) playClick()
  }

  const label = on ? 'Matikan suara' : 'Nyalakan suara'

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-pressed={on}
      aria-label={label}
      title={label}
      className="focus-ring fixed right-3 top-3 z-50 flex h-10 w-10 items-center justify-center rounded-full border-[3px] border-ink bg-cream text-ink shadow-[3px_3px_0_var(--color-ink)] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
    >
      {on ? <SpeakerIcon /> : <MutedIcon />}
    </button>
  )
}

function SpeakerIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M11 5 6 9H3v6h3l5 4V5Z" />
      <path d="M15.5 8.5a5 5 0 0 1 0 7" />
      <path d="M18.5 5.5a9 9 0 0 1 0 13" />
    </svg>
  )
}

function MutedIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M11 5 6 9H3v6h3l5 4V5Z" />
      <path d="m16 9 5 5" />
      <path d="m21 9-5 5" />
    </svg>
  )
}
