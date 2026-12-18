import { useEffect, useRef } from 'react'
import { LandingPage } from './components/landing/LandingPage'
import { FormScreen } from './components/screens/FormScreen'
import { IntroScreen } from './components/screens/IntroScreen'
import { QuizScreen } from './components/screens/QuizScreen'
import { ResultScreen } from './components/screens/ResultScreen'
import { SoundToggle } from './components/ui/SoundToggle'
import { useQuiz } from './hooks/useQuiz'
import { initPixel, readAndStoreUtm, trackEvent } from './lib/tracking'

function isQuizPath(pathname: string): boolean {
  const normalized = pathname.replace(/\/+$/, '') || '/'
  return normalized === '/kuis' || normalized.startsWith('/kuis/')
}

export default function App() {
  useEffect(() => {
    initPixel()
  }, [])

  return isQuizPath(window.location.pathname) ? <QuizApp /> : <LandingPage />
}

function QuizApp() {
  const quiz = useQuiz()
  const startedFromLanding = useRef(false)
  const { startQuiz } = quiz

  useEffect(() => {
    readAndStoreUtm()
    document.title = 'Kuis Gaya Belajar — BelajarPas'
  }, [])

  useEffect(() => {
    if (startedFromLanding.current) return
    if (new URLSearchParams(window.location.search).get('start') !== '1') return
    startedFromLanding.current = true
    startQuiz()
  }, [startQuiz])

  useEffect(() => {
    if (quiz.step === 'result') trackEvent('CompleteRegistration')
  }, [quiz.step])

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-[480px] flex-col items-center px-5 pb-4 pt-10">
      <SoundToggle />
      {quiz.step === 'intro' ? <IntroScreen onStart={quiz.startQuiz} /> : null}

      {quiz.step === 'quiz' ? (
        <QuizScreen
          index={quiz.index}
          prompt={quiz.currentQuestion.prompt}
          options={quiz.currentOptions}
          selected={quiz.currentAnswer}
          onSelect={quiz.selectAnswer}
          onNext={quiz.next}
          onPrev={quiz.prev}
        />
      ) : null}

      {quiz.step === 'form' ? (
        <FormScreen
          form={quiz.form}
          errors={quiz.errors}
          onFieldChange={quiz.setField}
          onSubmit={quiz.submitForm}
        />
      ) : null}

      {quiz.step === 'result' && quiz.result ? (
        <ResultScreen result={quiz.result} name={quiz.form.name} onReset={quiz.reset} />
      ) : null}
    </main>
  )
}
