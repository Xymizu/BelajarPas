import { LEARN_TYPES } from '../types'
import type { LearnType, QuizResult, ResultKey } from '../types'

export type ScoreMap = Record<LearnType, number>

export function countScores(answers: (LearnType | null)[]): ScoreMap {
  const scores: ScoreMap = { visual: 0, auditori: 0, kinestetik: 0 }
  for (const answer of answers) {
    if (answer) scores[answer] += 1
  }
  return scores
}

export function computePercents(scores: ScoreMap, total: number): ScoreMap {
  if (total <= 0) return { visual: 0, auditori: 0, kinestetik: 0 }

  const exact = LEARN_TYPES.map((type) => {
    const value = (scores[type] / total) * 100
    return { type, floor: Math.floor(value), remainder: value - Math.floor(value) }
  })

  let remaining = 100 - exact.reduce((sum, item) => sum + item.floor, 0)
  const ordered = [...exact].sort((a, b) => b.remainder - a.remainder)

  const percents: ScoreMap = { visual: 0, auditori: 0, kinestetik: 0 }
  for (const item of exact) percents[item.type] = item.floor
  for (const item of ordered) {
    if (remaining <= 0) break
    if (item.remainder > 0) {
      percents[item.type] += 1
      remaining -= 1
    }
  }
  return percents
}

export function getResult(answers: (LearnType | null)[]): QuizResult | null {
  const scores = countScores(answers)
  const total = LEARN_TYPES.reduce((sum, type) => sum + scores[type], 0)
  if (total === 0) return null

  const max = Math.max(...LEARN_TYPES.map((type) => scores[type]))
  const top = LEARN_TYPES.filter((type) => scores[type] === max)

  let winners: LearnType[]
  if (top.length <= 2) {
    winners = top
  } else {
    const lastAnswered = [...answers].reverse().find((answer): answer is LearnType => answer !== null)
    winners = lastAnswered ? [lastAnswered] : [top[0]]
  }

  winners = LEARN_TYPES.filter((type) => winners.includes(type))

  return {
    key: winners.join('+') as ResultKey,
    types: winners,
    percents: computePercents(scores, total),
  }
}
