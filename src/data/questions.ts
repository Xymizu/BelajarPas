import type { Question } from '../types'

export const QUESTIONS: Question[] = [
  {
    id: 1,
    prompt: 'Saat belajar materi baru, kamu paling terbantu dengan...',
    options: [
      { id: 'q1v', label: 'Melihat diagram, gambar, atau peta konsep', type: 'visual' },
      { id: 'q1a', label: 'Mendengarkan penjelasan guru atau rekaman', type: 'auditori' },
      { id: 'q1k', label: 'Langsung mencoba atau praktik', type: 'kinestetik' },
    ],
  },
  {
    id: 2,
    prompt: 'Saat mengingat sesuatu, biasanya kamu...',
    options: [
      { id: 'q2v', label: 'Membayangkan tampilan catatan atau halaman bukunya', type: 'visual' },
      { id: 'q2a', label: 'Mengulang dengan suara atau mengingat kalimat yang pernah didengar', type: 'auditori' },
      { id: 'q2k', label: 'Mengingat apa yang dulu kamu lakukan saat mempelajarinya', type: 'kinestetik' },
    ],
  },
  {
    id: 3,
    prompt: 'Cara catatan yang paling nyaman buatmu...',
    options: [
      { id: 'q3v', label: 'Berwarna, ada highlight dan gambar', type: 'visual' },
      { id: 'q3a', label: 'Cukup sedikit catatan, lebih suka mendengarkan', type: 'auditori' },
      { id: 'q3k', label: 'Catatan singkat sambil mencoba soal atau contoh', type: 'kinestetik' },
    ],
  },
  {
    id: 4,
    prompt: 'Saat diberi petunjuk merakit atau memakai sesuatu, kamu lebih suka...',
    options: [
      { id: 'q4v', label: 'Membaca gambar atau panduan bergambar', type: 'visual' },
      { id: 'q4a', label: 'Ditunjukkan penjelasannya secara lisan', type: 'auditori' },
      { id: 'q4k', label: 'Langsung coba sambil belajar dari kesalahan', type: 'kinestetik' },
    ],
  },
  {
    id: 5,
    prompt: 'Kalau harus belajar lama, kamu cenderung...',
    options: [
      { id: 'q5v', label: 'Terganggu kalau tempat belajar berantakan atau tampilannya ramai', type: 'visual' },
      { id: 'q5a', label: 'Terganggu kalau ada suara bising', type: 'auditori' },
      { id: 'q5k', label: 'Merasa gelisah kalau terlalu lama duduk diam', type: 'kinestetik' },
    ],
  },
  {
    id: 6,
    prompt: 'Saat belajar bersama teman, kamu paling suka...',
    options: [
      { id: 'q6v', label: 'Membuat ringkasan atau poster bersama', type: 'visual' },
      { id: 'q6a', label: 'Berdiskusi dan saling menjelaskan', type: 'auditori' },
      { id: 'q6k', label: 'Mempraktikkan atau memeragakan materi', type: 'kinestetik' },
    ],
  },
  {
    id: 7,
    prompt: 'Saat menjelaskan sesuatu ke orang lain, kamu biasanya...',
    options: [
      { id: 'q7v', label: 'Menggambar atau menunjukkan lewat layar', type: 'visual' },
      { id: 'q7a', label: 'Bercerita dengan kata-kata', type: 'auditori' },
      { id: 'q7k', label: 'Memberi contoh nyata atau memeragakan', type: 'kinestetik' },
    ],
  },
  {
    id: 8,
    prompt: 'Menurutmu belajar akan lebih menyenangkan kalau...',
    options: [
      { id: 'q8v', label: 'Materinya penuh visual dan warna', type: 'visual' },
      { id: 'q8a', label: 'Ada musik, podcast, atau diskusi', type: 'auditori' },
      { id: 'q8k', label: 'Banyak kegiatan praktik dan eksperimen', type: 'kinestetik' },
    ],
  },
]
