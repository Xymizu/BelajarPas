import type { FormEvent } from 'react'
import { Button } from '../ui/Button'
import { ProgressBadge } from '../ui/ProgressBadge'
import { TextField } from '../ui/TextField'
import { WindowCard } from '../ui/WindowCard'
import { Wordmark } from '../ui/Wordmark'
import { QUESTIONS } from '../../data/questions'
import type { FormErrors, FormValues } from '../../types'

interface FormScreenProps {
  form: FormValues
  errors: FormErrors
  onFieldChange: (field: keyof FormValues, value: string) => void
  onSubmit: () => void
}

export function FormScreen({ form, errors, onFieldChange, onSubmit }: FormScreenProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSubmit()
  }

  return (
    <div className="flex w-full flex-1 flex-col items-center gap-4 pb-3">
      <Wordmark variant="small" />
      <ProgressBadge current={QUESTIONS.length} total={QUESTIONS.length} />

      <form onSubmit={handleSubmit} noValidate className="flex w-full flex-col items-center gap-6">
        <WindowCard bodyClassName="flex flex-col gap-4 px-5 py-6 text-left">
          <h1 className="text-center text-[22px] font-bold">Kenalan dulu, yuk</h1>

          <TextField
            id="name"
            name="name"
            label="Nama"
            placeholder="Tulis namamu di sini"
            autoComplete="name"
            value={form.name}
            error={errors.name}
            onChange={(event) => onFieldChange('name', event.target.value)}
          />

          <TextField
            id="email"
            name="email"
            type="email"
            inputMode="email"
            label="Email"
            placeholder="nama@email.com"
            autoComplete="email"
            value={form.email}
            error={errors.email}
            onChange={(event) => onFieldChange('email', event.target.value)}
          />

          <p className="text-center text-sm leading-relaxed">
            Data ini hanya contoh dan tidak disimpan.
          </p>
        </WindowCard>

        <Button type="submit">Lihat hasil</Button>
      </form>
    </div>
  )
}
