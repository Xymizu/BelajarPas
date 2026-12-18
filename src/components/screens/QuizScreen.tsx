import { Button } from '../ui/Button'
import { ProgressBadge } from '../ui/ProgressBadge'
import { WindowCard } from '../ui/WindowCard'
import { Wordmark } from '../ui/Wordmark'
import { QUESTIONS } from '../../data/questions'
import type { LearnType, Option } from '../../types'
import { playSelect } from '../../lib/sfx'

interface QuizScreenProps {
  index: number
  prompt: string
  options: Option[]
  selected: LearnType | null
  onSelect: (type: LearnType) => void
  onNext: () => void
  onPrev: () => void
}

export function QuizScreen({
  index,
  prompt,
  options,
  selected,
  onSelect,
  onNext,
  onPrev,
}: QuizScreenProps) {
  return (
    <div className="flex w-full flex-1 flex-col items-center gap-4">
      <Wordmark variant="small" />
      <ProgressBadge current={index + 1} total={QUESTIONS.length} />

      <div key={index} className="quiz-enter flex w-full flex-col items-center gap-4">
        <WindowCard bodyClassName="px-5 py-5">
          <h1 id="question-text" className="text-[26px] font-bold leading-[1.3]">
            {prompt}
          </h1>
        </WindowCard>

        <div
          role="group"
          aria-labelledby="question-text"
          className="flex w-full flex-col gap-6"
        >
          {options.map((option) => {
            const isSelected = selected === option.type
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => {
                  playSelect()
                  onSelect(option.type)
                }}
                className={`btn-press focus-ring min-h-16 w-full rounded-card border-[3px] border-ink px-4 py-2.5 text-center text-[20px] font-medium leading-snug text-ink shadow-hard ${
                  isSelected ? 'bg-green-light' : 'bg-cream'
                }`}
              >
                {option.label}
              </button>
            )
          })}
        </div>
      </div>

      <div className="quiz-footer sticky bottom-0 z-10 -mx-5 -mb-4 mt-auto grid w-[calc(100%+2.5rem)] grid-cols-2 gap-3 border-t-[3px] border-ink px-5 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3">
        <Button size="small" onClick={onPrev} disabled={index === 0}>
          Kembali
        </Button>
        <Button size="small" tone={selected ? 'light' : 'cream'} onClick={onNext} disabled={!selected}>
          Lanjut
        </Button>
      </div>
    </div>
  )
}
