import { ResultView } from '../ResultView'
import { Button } from '../ui/Button'
import { WindowCard } from '../ui/WindowCard'
import { Wordmark } from '../ui/Wordmark'
import type { QuizResult } from '../../types'

interface ResultScreenProps {
  result: QuizResult
  name: string
  onReset: () => void
}

export function ResultScreen({ result, name, onReset }: ResultScreenProps) {
  return (
    <div className="flex w-full flex-1 flex-col items-center gap-4 pb-3">
      <Wordmark variant="small" />

      <WindowCard bodyClassName="px-4 py-4">
        <ResultView result={result} name={name} />
      </WindowCard>

      <Button onClick={onReset}>Ulangi kuis</Button>
    </div>
  )
}
