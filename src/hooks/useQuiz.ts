import { useCallback, useMemo, useState } from 'react'
import { QUESTIONS } from '../data/questions'
import { getResult } from '../lib/scoring'
import { trackEventOnce } from '../lib/tracking'
import { validateForm } from '../lib/validation'
import type {
  FormErrors,
  FormValues,
  LearnType,
  QuizResult,
  Step,
} from '../types'

function shuffleOrders(): number[][] {
  return QUESTIONS.map((question) => {
    const order = question.options.map((_, index) => index)
    for (let i = order.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[order[i], order[j]] = [order[j], order[i]]
    }
    return order
  })
}

interface QuizState {
  step: Step
  index: number
  answers: (LearnType | null)[]
  orders: number[][]
  form: FormValues
  errors: FormErrors
  result: QuizResult | null
}

function initialState(): QuizState {
  return {
    step: 'intro',
    index: 0,
    answers: Array<LearnType | null>(QUESTIONS.length).fill(null),
    orders: QUESTIONS.map((question) => question.options.map((_, index) => index)),
    form: { name: '', email: '' },
    errors: {},
    result: null,
  }
}

export function useQuiz() {
  const [state, setState] = useState<QuizState>(initialState)

  const startQuiz = useCallback(() => {
    trackEventOnce('ViewContent')
    setState((prev) => ({
      ...prev,
      step: 'quiz',
      index: 0,
      orders: shuffleOrders(),
    }))
  }, [])

  const selectAnswer = useCallback((type: LearnType) => {
    setState((prev) => {
      const answers = [...prev.answers]
      answers[prev.index] = type
      return { ...prev, answers }
    })
  }, [])

  const next = useCallback(() => {
    setState((prev) => {
      if (!prev.answers[prev.index]) return prev
      if (prev.index < QUESTIONS.length - 1) {
        return { ...prev, index: prev.index + 1 }
      }
      return { ...prev, step: 'form' }
    })
  }, [])

  const prev = useCallback(() => {
    setState((state) => {
      if (state.index <= 0) return state
      return { ...state, index: state.index - 1 }
    })
  }, [])

  const setField = useCallback((field: keyof FormValues, value: string) => {
    setState((prev) => ({
      ...prev,
      form: { ...prev.form, [field]: value },
      errors: { ...prev.errors, [field]: undefined },
    }))
  }, [])

  const submitForm = useCallback(() => {
    const errors = validateForm(state.form)
    if (Object.keys(errors).length > 0) {
      setState((prev) => ({ ...prev, errors }))
      return
    }
    const result = getResult(state.answers)
    if (!result) return
    const form = { name: state.form.name.trim(), email: state.form.email.trim() }
    setState((prev) => ({ ...prev, form, errors: {}, result, step: 'result' }))
    trackEventOnce('Lead', { content_name: 'BelajarPas Quiz' })
  }, [state.form, state.answers])

  const reset = useCallback(() => {
    setState(initialState())
  }, [])

  const currentQuestion = QUESTIONS[state.index]
  const currentAnswer = state.answers[state.index]
  const currentOptions = useMemo(() => {
    const order = state.orders[state.index] ?? currentQuestion.options.map((_, i) => i)
    return order.map((optionIndex) => currentQuestion.options[optionIndex])
  }, [currentQuestion, state.orders, state.index])

  return {
    ...state,
    currentQuestion,
    currentAnswer,
    currentOptions,
    startQuiz,
    selectAnswer,
    next,
    prev,
    setField,
    submitForm,
    reset,
  }
}
