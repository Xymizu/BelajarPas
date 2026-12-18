import { RESULTS, TYPE_META } from '../data/results'
import { LEARN_TYPES } from '../types'
import type { QuizResult } from '../types'

interface ResultViewProps {
  result: QuizResult
  name: string
}

export function ResultView({ result, name }: ResultViewProps) {
  const content = RESULTS[result.key]
  const isTie = result.types.length > 1

  return (
    <div className="flex flex-col items-center gap-3 text-ink">
      <p className="text-sm font-medium">Hai, {name}!</p>

      <div className="flex flex-wrap items-center justify-center gap-2">
        {content.titleParts.map((part) => (
          <span
            key={part.text}
            style={{ backgroundColor: part.accent }}
            className={`inline-block rounded-xl border-[3px] border-ink font-display uppercase leading-none ${
              isTie ? 'px-2.5 py-1.5 text-[28px]' : 'px-4 py-1.5 text-[44px]'
            }`}
          >
            {part.text}
          </span>
        ))}
      </div>

      <p className="text-sm leading-relaxed">{content.description}</p>

      <p className="text-sm font-bold">Tips buatmu</p>

      <ol className="flex w-full flex-col gap-1.5 text-left">
        {content.tips.map((tip, index) => (
          <li key={tip} className="flex items-start gap-2">
            <span className="mt-0.5 flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full bg-green-light text-xs font-bold">
              {index + 1}
            </span>
            <span className="text-sm leading-relaxed">{tip}</span>
          </li>
        ))}
      </ol>

      <div className="flex w-full flex-col gap-1.5">
        {LEARN_TYPES.map((type) => {
          const percent = result.percents[type]
          return (
            <div key={type} className="flex flex-col gap-1">
              <div className="flex items-center justify-between text-sm font-medium">
                <span>{TYPE_META[type].label}</span>
                <span>{percent}%</span>
              </div>
              <div className="h-5 w-full rounded-full border-[3px] border-ink bg-white p-[3px]">
                <div
                  className="h-full rounded-full"
                  style={{ width: `${percent}%`, backgroundColor: TYPE_META[type].accent }}
                />
              </div>
            </div>
          )
        })}
      </div>

      <p className="text-sm leading-relaxed">Hasil ini hanya gambaran awal, bukan diagnosis.</p>
    </div>
  )
}
