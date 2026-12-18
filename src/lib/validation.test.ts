import { describe, expect, it } from 'vitest'
import { validateEmail, validateForm, validateName } from './validation'

describe('validateName', () => {
  it('menolak nama kosong atau hanya spasi', () => {
    expect(validateName('')).toBeTruthy()
    expect(validateName('   ')).toBeTruthy()
  })

  it('menerima nama yang diisi', () => {
    expect(validateName('Rani')).toBeUndefined()
  })
})

describe('validateEmail', () => {
  it('menolak email kosong', () => {
    expect(validateEmail('')).toBeTruthy()
  })

  it('menolak email tanpa format valid', () => {
    expect(validateEmail('abc')).toBeTruthy()
    expect(validateEmail('abc@')).toBeTruthy()
    expect(validateEmail('abc@email')).toBeTruthy()
    expect(validateEmail('a b@email.com')).toBeTruthy()
  })

  it('menerima email valid', () => {
    expect(validateEmail('nama@email.com')).toBeUndefined()
    expect(validateEmail('rani.siswa+tes@sekolah.id')).toBeUndefined()
  })
})

describe('validateForm', () => {
  it('menolak form kosong dengan dua error', () => {
    const errors = validateForm({ name: '', email: '' })
    expect(errors.name).toBeTruthy()
    expect(errors.email).toBeTruthy()
  })

  it('lolos saat nama dan email valid', () => {
    expect(validateForm({ name: 'Rani', email: 'rani@email.com' })).toEqual({})
  })
})
