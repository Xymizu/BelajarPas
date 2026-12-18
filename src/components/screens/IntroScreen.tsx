import { Button } from '../ui/Button'
import { WindowCard } from '../ui/WindowCard'
import { Wordmark } from '../ui/Wordmark'

interface IntroScreenProps {
  onStart: () => void
}

export function IntroScreen({ onStart }: IntroScreenProps) {
  return (
    <div className="flex w-full flex-1 flex-col items-center justify-center gap-8 py-8">
      <Wordmark variant="hero" className="mb-2" />
      <WindowCard bodyClassName="px-5 py-7">
        <p className="text-[17px] font-medium leading-relaxed">
          Kenali gaya belajarmu dan temukan cara belajar yang paling pas.
        </p>
        <p className="mx-auto mt-4 inline-flex rounded-full bg-green-light px-4 py-1.5 text-sm font-medium">
          8 soal · ± 2 menit
        </p>
      </WindowCard>
      <Button onClick={onStart}>Mulai kuis</Button>
    </div>
  )
}
