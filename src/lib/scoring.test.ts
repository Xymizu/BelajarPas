import { describe, expect, it } from 'vitest'
import { computePercents, countScores, getResult } from './scoring'
import type { LearnType } from '../types'

const v: LearnType = 'visual'
const a: LearnType = 'auditori'
const k: LearnType = 'kinestetik'

describe('countScores', () => {
  it('menghitung poin per tipe dan mengabaikan jawaban kosong', () => {
    expect(countScores([v, v, a, null, k, v, a, null])).toEqual({
      visual: 3,
      auditori: 2,
      kinestetik: 1,
    })
  })
})

describe('getResult', () => {
  it('semua jawaban visual menghasilkan Visual 100%', () => {
    const result = getResult([v, v, v, v, v, v, v, v])
    expect(result?.key).toBe('visual')
    expect(result?.percents).toEqual({ visual: 100, auditori: 0, kinestetik: 0 })
  })

  it('4 visual dan 4 auditori menghasilkan gabungan Visual + Auditori', () => {
    const result = getResult([v, a, v, a, v, a, v, a])
    expect(result?.key).toBe('visual+auditori')
    expect(result?.types).toEqual(['visual', 'auditori'])
    expect(result?.percents).toEqual({ visual: 50, auditori: 50, kinestetik: 0 })
  })

  it('menghasilkan pasangan visual+kinestetik dan auditori+kinestetik', () => {
    expect(getResult([v, k, v, k, v, k, v, k])?.key).toBe('visual+kinestetik')
    expect(getResult([a, k, a, k, a, k, a, k])?.key).toBe('auditori+kinestetik')
  })

  it('persentase 6-1-1 dibulatkan menjadi 75-13-12', () => {
    const result = getResult([v, v, v, v, v, v, a, k])
    expect(result?.percents).toEqual({ visual: 75, auditori: 13, kinestetik: 12 })
  })

  it('seri tiga arah memilih tipe dari jawaban terakhir', () => {
    const result = getResult([v, a, k, v, a, k])
    expect(result?.key).toBe('kinestetik')
    expect(result?.types).toEqual(['kinestetik'])
  })

  it('mengikuti jawaban terbaru saat jawaban diubah', () => {
    const before = getResult([v, a, v, a, v, a, v, a])
    const after = getResult([v, a, v, a, v, a, v, k])
    expect(before?.key).toBe('visual+auditori')
    expect(after?.key).toBe('visual')
    expect(after?.percents).toEqual({ visual: 50, auditori: 38, kinestetik: 12 })
  })

  it('mengembalikan null bila belum ada jawaban', () => {
    expect(getResult([null, null, null, null, null, null, null, null])).toBeNull()
  })
})

describe('computePercents', () => {
  it('total persentase selalu 100', () => {
    for (let vi = 0; vi <= 8; vi += 1) {
      for (let ai = 0; ai <= 8 - vi; ai += 1) {
        const ki = 8 - vi - ai
        const scores = { visual: vi, auditori: ai, kinestetik: ki }
        const percents = computePercents(scores, 8)
        const sum = percents.visual + percents.auditori + percents.kinestetik
        expect(sum).toBe(100)
      }
    }
  })
})
