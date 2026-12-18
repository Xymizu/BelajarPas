import type { FormErrors, FormValues } from '../types'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateName(name: string): string | undefined {
  if (!name.trim()) return 'Nama belum diisi. Tulis namamu dulu ya.'
  return undefined
}

export function validateEmail(email: string): string | undefined {
  const value = email.trim()
  if (!value) return 'Email belum diisi. Contoh: nama@email.com'
  if (!EMAIL_PATTERN.test(value)) {
    return 'Email belum lengkap atau formatnya salah. Contoh: nama@email.com'
  }
  return undefined
}

export function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {}
  const nameError = validateName(values.name)
  const emailError = validateEmail(values.email)
  if (nameError) errors.name = nameError
  if (emailError) errors.email = emailError
  return errors
}
