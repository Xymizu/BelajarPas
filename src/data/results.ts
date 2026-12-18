import type { LearnType, ResultKey } from '../types'

export const TYPE_META: Record<LearnType, { label: string; accent: string }> = {
  visual: { label: 'Visual', accent: '#FFD84D' },
  auditori: { label: 'Auditori', accent: '#FF9BC2' },
  kinestetik: { label: 'Kinestetik', accent: '#7CC4FF' },
}

export interface ResultContent {
  titleParts: { text: string; accent: string }[]
  description: string
  tips: string[]
}

export const RESULTS: Record<ResultKey, ResultContent> = {
  visual: {
    titleParts: [{ text: 'Visual', accent: TYPE_META.visual.accent }],
    description:
      'Kamu belajar paling baik lewat apa yang bisa dilihat. Gambar, warna, dan bentuk membantu otakmu menyimpan informasi.',
    tips: [
      'Ubah catatan menjadi mind map atau diagram berwarna.',
      'Gunakan highlighter dengan satu warna untuk satu jenis informasi.',
      'Tonton video penjelasan atau buat flashcard bergambar.',
    ],
  },
  auditori: {
    titleParts: [{ text: 'Auditori', accent: TYPE_META.auditori.accent }],
    description:
      'Kamu belajar paling baik lewat suara dan percakapan. Mendengar dan menjelaskan dengan lisan membuat materi lebih melekat.',
    tips: [
      'Rekam ringkasanmu sendiri lalu dengarkan ulang.',
      'Jelaskan materi ke teman seolah-olah kamu gurunya.',
      'Dengarkan podcast atau ikut kelompok diskusi.',
    ],
  },
  kinestetik: {
    titleParts: [{ text: 'Kinestetik', accent: TYPE_META.kinestetik.accent }],
    description:
      'Kamu belajar paling baik lewat gerakan dan praktik langsung. Mengalami sendiri membuat materi lebih mudah dipahami.',
    tips: [
      'Kerjakan banyak latihan soal, bukan hanya membaca.',
      'Belajar sambil berdiri atau berjalan, dan sering ambil jeda singkat.',
      'Peragakan konsep dengan benda atau eksperimen kecil.',
    ],
  },
  'visual+auditori': {
    titleParts: [
      { text: 'Visual', accent: TYPE_META.visual.accent },
      { text: '+ Auditori', accent: TYPE_META.auditori.accent },
    ],
    description:
      'Kamu belajar paling baik lewat gambar dan suara. Kombinasi melihat dan mendengar membuat materimu lebih melekat.',
    tips: [
      'Ubah catatan menjadi mind map berwarna, lalu rekam ringkasannya untuk didengar ulang.',
      'Tonton video penjelasan sambil menjelaskan ulang ke teman.',
      'Gunakan highlighter satu warna untuk satu jenis informasi.',
    ],
  },
  'visual+kinestetik': {
    titleParts: [
      { text: 'Visual', accent: TYPE_META.visual.accent },
      { text: '+ Kinestetik', accent: TYPE_META.kinestetik.accent },
    ],
    description:
      'Kamu belajar paling baik lewat gambar dan praktik langsung. Melihat contoh lalu mencobanya sendiri membuat materi lebih mudah melekat.',
    tips: [
      'Gambar langkah-langkahnya jadi mind map, lalu langsung kerjakan latihannya.',
      'Tonton video penjelasan sambil mencatat langkah yang bisa langsung kamu coba.',
      'Ubah catatanmu jadi poster berwarna lalu tempel di meja belajar.',
    ],
  },
  'auditori+kinestetik': {
    titleParts: [
      { text: 'Auditori', accent: TYPE_META.auditori.accent },
      { text: '+ Kinestetik', accent: TYPE_META.kinestetik.accent },
    ],
    description:
      'Kamu belajar paling baik lewat suara dan praktik langsung. Mendengar penjelasan lalu mencobanya sendiri membuat materi lebih melekat.',
    tips: [
      'Rekam ringkasanmu sendiri, lalu dengarkan sambil mencoba contohnya.',
      'Jelaskan materi ke teman sambil memeragakan langkahnya.',
      'Bentuk kelompok diskusi kecil yang lanjut dengan latihan bersama.',
    ],
  },
}
