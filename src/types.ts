export type LearnType = 'visual' | 'auditori' | 'kinestetik'

export const LEARN_TYPES: LearnType[] = ['visual', 'auditori', 'kinestetik']

export interface Option {
  id: string
  label: string
  type: LearnType
}

export interface Question {
  id: number
  prompt: string
  options: Option[]
}

export type Step = 'intro' | 'quiz' | 'form' | 'result'

export type PairKey =
  | 'visual+auditori'
  | 'visual+kinestetik'
  | 'auditori+kinestetik'

export type ResultKey = LearnType | PairKey

export interface FormValues {
  name: string
  email: string
}

export interface FormErrors {
  name?: string
  email?: string
}

export interface QuizResult {
  key: ResultKey
  types: LearnType[]
  percents: Record<LearnType, number>
}
