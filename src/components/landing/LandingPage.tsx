import { useEffect, useRef, useState, type ReactNode } from 'react'
import { TYPE_META } from '../../data/results'
import { playClick } from '../../lib/sfx'
import { buildQuizHref, readAndStoreUtm, trackEventOnce } from '../../lib/tracking'
import type { LearnType } from '../../types'
import { WindowCard } from '../ui/WindowCard'
import { Wordmark } from '../ui/Wordmark'

const MASALAH = [
  'Sudah baca berulang kali, tapi materinya **cepat lupa**.',
  'Cara belajar teman terlihat berhasil, tapi kalau kamu tiru malah **tidak cocok**.',
  'Waktu habis untuk mencoba **cara yang salah**.',
]

const MANFAAT = [
  'Belajar lebih terarah karena kamu tahu **cara yang paling cocok**.',
  'Dapat tips yang **spesifik**, bukan saran umum.',
  'Hemat waktu, cukup **2 menit** untuk mulai.',
]

const LANGKAH = [
  'Jawab **8 pertanyaan** tentang kebiasaan belajarmu.',
  'Isi **nama dan email**.',
  'Lihat hasilmu: **visual, auditori, atau kinestetik**, lengkap dengan tips.',
]

const PRATINJAU: { type: LearnType; text: string }[] = [
  { type: 'visual', text: 'Kamu belajar paling baik lewat **apa yang bisa dilihat**.' },
  { type: 'auditori', text: 'Kamu belajar paling baik lewat **suara dan percakapan**.' },
  { type: 'kinestetik', text: 'Kamu belajar paling baik lewat **gerakan dan praktik langsung**.' },
]

function RichText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g)
  return (
    <>
      {parts.map((part, index) =>
        part.startsWith('**') && part.endsWith('**') ? (
          <strong key={index} className="font-bold">
            {part.slice(2, -2)}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  )
}

interface LandingCtaProps {
  href: string
  onClick: () => void
  children: ReactNode
  className?: string
}

function LandingCta({ href, onClick, children, className = '' }: LandingCtaProps) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`btn-press focus-ring inline-flex min-h-16 w-full max-w-[300px] items-center justify-center rounded-card border-[3px] border-ink bg-cream px-4 py-2 text-center text-[20px] font-bold leading-tight text-ink shadow-hard md:min-h-[68px] md:max-w-[320px] ${className}`}
    >
      {children}
    </a>
  )
}

function Plus({ className = '' }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none select-none font-display text-[28px] leading-none text-white md:text-[36px] ${className}`}
    >
      +
    </span>
  )
}

export function LandingPage() {
  const [quizHref] = useState(() => buildQuizHref(readAndStoreUtm()))
  const caraKerjaRef = useRef<HTMLElement>(null)
  const pageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = caraKerjaRef.current
    if (!section || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          trackEventOnce('ViewContent', { content_name: 'BelajarPas Landing' })
          observer.disconnect()
        }
      },
      { threshold: 0.35 },
    )
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const root = pageRef.current
    if (!root) return

    const nodes = Array.from(root.querySelectorAll<HTMLElement>('.reveal'))
    if (!nodes.length) return

    if (typeof IntersectionObserver === 'undefined') {
      nodes.forEach((node) => node.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    )
    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  const handleCtaClick = () => {
    playClick()
    trackEventOnce('Lead', { content_name: 'BelajarPas Landing' })
  }

  return (
    <div ref={pageRef} className="min-h-dvh bg-cream font-body text-ink">
      <main>
        <section
          aria-labelledby="hero-title"
          className="bg-dots flex min-h-[640px] flex-col items-center justify-center gap-[14px] px-5 py-6 md:min-h-[760px] md:gap-4 md:px-12 md:py-12"
        >
          <div className="flex w-full max-w-[320px] items-center justify-start md:max-w-[1100px]">
            <Plus className="float-plus" />
          </div>

          <Wordmark variant="hero" as="p" className="lp-lockup lp-lockup-hero float-lockup" />

          <h1
            id="hero-title"
            className="lp-hero-title max-w-[320px] text-center md:max-w-[1100px]"
          >
            <span className="md:hidden">
              Cara
              <br />
              belajarmu
              <br />
              cocok yang
              <br />
              mana?
            </span>
            <span className="hidden md:inline">
              Cara belajarmu
              <br />
              cocok yang mana?
            </span>
          </h1>

          <p className="max-w-[300px] text-center text-base font-medium leading-[1.55] md:max-w-[620px] md:text-lg">
            <span className="box-decoration-clone bg-green px-2.5 py-1 [box-decoration-break:clone]">
              Jawab 8 pertanyaan singkat, <strong className="font-bold">kenali gaya belajarmu</strong>,
              dan dapatkan tips yang langsung bisa dicoba.
            </span>
          </p>

          <p className="inline-flex items-center justify-center rounded-full bg-green-light px-3.5 py-1.5 text-[13px] font-medium leading-none text-ink md:px-4 md:py-[7px] md:text-sm">
            Gratis, sekitar <strong className="font-bold">2 menit</strong>.
          </p>

          <LandingCta href={quizHref} onClick={handleCtaClick}>
            Mulai kuis
          </LandingCta>

          <div className="flex w-full max-w-[320px] items-center justify-end md:max-w-[1100px]">
            <Plus className="float-plus float-plus-delay" />
          </div>
        </section>

        <section
          id="masalah"
          aria-labelledby="masalah-title"
          className="bg-cream-deep px-5 py-9 md:px-12 md:py-[72px]"
        >
          <div className="mx-auto flex w-full max-w-[760px] flex-col items-center gap-5 md:gap-7">
            <h2
              id="masalah-title"
              className="reveal max-w-[760px] text-center font-display text-[30px] uppercase leading-[1.05] text-ink md:text-[40px]"
            >
              Belajar lama tapi hasilnya begitu-begitu saja?
            </h2>

            <div className="grid w-full gap-5 md:grid-cols-3 md:gap-5">
              {MASALAH.map((text, index) => (
                <div
                  key={text}
                  className="reveal"
                  style={{ transitionDelay: `${index * 90}ms` }}
                >
                  <WindowCard
                    className="flex flex-col md:h-[196px]"
                    bodyClassName="flex flex-1 items-center justify-center px-5 py-5"
                  >
                    <p className="text-center text-[15px] font-medium leading-[1.6]">
                      <RichText text={text} />
                    </p>
                  </WindowCard>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="manfaat"
          aria-labelledby="manfaat-title"
          className="bg-green-light px-5 py-9 md:px-12 md:py-[72px]"
        >
          <div className="mx-auto flex w-full max-w-[760px] flex-col items-center gap-[18px] md:gap-[26px]">
            <h2
              id="manfaat-title"
              className="reveal max-w-[760px] text-center font-display text-[30px] uppercase leading-[1.05] text-ink md:text-[40px]"
            >
              Kenapa perlu tahu gaya belajarmu?
            </h2>

            <div className="grid w-full gap-5 md:grid-cols-3 md:gap-5">
              {MANFAAT.map((text, index) => (
                <div
                  key={text}
                  className="reveal flex w-full items-center gap-3.5 rounded-card border-[3px] border-ink bg-cream p-4 text-left shadow-hard md:min-h-[176px] md:gap-3"
                  style={{ transitionDelay: `${index * 90}ms` }}
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-[3px] border-ink bg-accent-visual font-display text-[20px] leading-none">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <p className="text-[15px] font-medium leading-[1.6] md:text-sm">
                    <RichText text={text} />
                  </p>
                </div>
              ))}
            </div>

            <p className="reveal text-center text-[13px] font-medium leading-relaxed">
              Hasil kuis hanya <strong className="font-bold">gambaran awal</strong>, bukan diagnosis.
            </p>
          </div>
        </section>

        <section
          id="cara-kerja"
          ref={caraKerjaRef}
          aria-labelledby="cara-kerja-title"
          className="bg-cream-deep px-5 py-9 md:px-12 md:py-[72px]"
        >
          <div className="mx-auto flex w-full max-w-[760px] flex-col items-center gap-[18px] md:gap-6">
            <h2
              id="cara-kerja-title"
              className="reveal max-w-[760px] text-center font-display text-[32px] uppercase leading-[1.05] text-ink md:text-[40px]"
            >
              Cara kerjanya gampang
            </h2>

            <ol className="flex w-full max-w-[680px] flex-col gap-[18px] md:gap-4">
              {LANGKAH.map((text, index) => (
                <li
                  key={text}
                  className="reveal flex w-full items-center gap-3.5 rounded-card border-[3px] border-ink bg-cream p-3.5 text-left shadow-hard md:px-5 md:py-4"
                  style={{ transitionDelay: `${index * 90}ms` }}
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-[3px] border-ink bg-green-light font-display text-[22px] leading-none">
                    {index + 1}
                  </span>
                  <p className="text-[15px] font-medium leading-[1.6]">
                    <RichText text={text} />
                  </p>
                </li>
              ))}
            </ol>

            <div className="reveal flex w-full justify-center">
              <LandingCta href={quizHref} onClick={handleCtaClick}>
                Mulai kuis
              </LandingCta>
            </div>
          </div>
        </section>

        <section
          id="pratinjau"
          aria-labelledby="pratinjau-title"
          className="bg-dots px-5 py-9 md:px-12 md:py-[72px]"
        >
          <div className="mx-auto flex w-full max-w-[760px] flex-col items-center gap-[18px] md:gap-7">
            <h2
              id="pratinjau-title"
              className="reveal max-w-[760px] text-center font-display text-[36px] uppercase leading-[1.05] text-ink md:text-[44px]"
            >
              Kamu yang mana?
            </h2>

            <div className="grid w-full gap-[18px] md:grid-cols-3 md:gap-5">
              {PRATINJAU.map((item, index) => (
                <div
                  key={item.type}
                  className="reveal flex flex-col overflow-hidden rounded-card border-[3px] border-ink bg-cream text-center shadow-hard md:min-h-[208px]"
                  style={{ transitionDelay: `${index * 90}ms` }}
                >
                  <div
                    className="flex h-14 items-center justify-center border-b-[3px] border-ink"
                    style={{ backgroundColor: TYPE_META[item.type].accent }}
                  >
                    <span className="font-display text-[30px] uppercase leading-[1.05]">
                      {TYPE_META[item.type].label}
                    </span>
                  </div>
                  <div className="flex flex-1 items-center justify-center px-5 py-4 md:px-[18px]">
                    <p className="text-[15px] font-medium leading-[1.6]">
                      <RichText text={item.text} />
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="penutup"
          aria-labelledby="penutup-title"
          className="bg-green-deep px-5 pb-9 pt-11 md:px-12 md:pb-16 md:pt-20"
        >
          <div className="mx-auto flex w-full max-w-[760px] flex-col items-center gap-[22px] md:gap-7">
            <h2
              id="penutup-title"
              className="reveal max-w-[760px] text-center font-display text-[34px] uppercase leading-[1.06] text-cream md:text-[46px]"
            >
              Siap tahu cara belajar yang paling cocok?
            </h2>

            <div className="reveal flex w-full justify-center">
              <LandingCta href={quizHref} onClick={handleCtaClick}>
                Mulai kuis
              </LandingCta>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

const QUICK_LINKS = [
  { label: 'Masalah', href: '#masalah' },
  { label: 'Manfaat', href: '#manfaat' },
  { label: 'Cara kerja', href: '#cara-kerja' },
  { label: 'Hasil', href: '#pratinjau' },
]

const SOCIALS: { key: string; handle: string; icon: ReactNode }[] = [
  { key: 'Instagram', handle: '@belajarpas', icon: <InstagramIcon /> },
  { key: 'TikTok', handle: '@belajarpas', icon: <TikTokIcon /> },
  { key: 'YouTube', handle: 'BelajarPas', icon: <YouTubeIcon /> },
]

function QuickLinks({ className = '' }: { className?: string }) {
  return (
    <div className={`flex flex-col items-center gap-1.5 md:items-start ${className}`}>
      <p className="text-xs font-medium uppercase tracking-wide text-cream">Jelajahi</p>
      <nav
        aria-label="Tautan halaman"
        className="flex flex-wrap items-center justify-center gap-x-3 gap-y-0 md:flex-nowrap md:justify-start md:gap-x-5"
      >
        {QUICK_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="focus-ring group inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap text-xs font-bold text-cream transition-colors hover:text-accent-visual md:text-[13px]"
          >
            {link.label}
            <span className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <ArrowUpRightIcon />
            </span>
          </a>
        ))}
      </nav>
    </div>
  )
}

function Footer() {
  return (
    <footer className="border-t-[3px] border-cream bg-ink px-5 pb-7 pt-8 md:px-12 md:pb-9 md:pt-12">
      <div className="mx-auto flex w-full max-w-[760px] flex-col items-center gap-[22px] md:gap-7">
        <div className="flex w-full flex-col items-center gap-[22px] md:flex-row md:items-start md:justify-between md:gap-4">
          <div className="flex flex-col items-center gap-2 md:items-start md:gap-2.5">
            <Wordmark variant="small" as="p" className="lp-lockup lp-lockup-footer" />
            <p className="text-center text-xs font-medium text-cream md:text-left md:text-[13px]">
              Kenali caramu, belajar lebih terarah.
            </p>
          </div>

          <div className="flex w-full flex-col items-center gap-2.5 md:w-auto md:items-end">
            <p className="text-xs font-medium uppercase text-cream">Ikuti kami</p>
            <div className="flex w-full flex-col gap-2.5 md:w-auto md:flex-row md:gap-2.5">
              {SOCIALS.map((social) => (
                <a
                  key={social.key}
                  href="#"
                  aria-label={`${social.key} BelajarPas`}
                  className="focus-ring inline-flex h-[52px] w-full items-center gap-2.5 rounded-card border-[3px] border-ink bg-cream px-3.5 text-ink md:h-11 md:w-auto md:min-w-[132px] md:gap-2 md:rounded-full"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center md:h-[18px] md:w-[18px]">
                    {social.icon}
                  </span>
                  <span className="text-[13px] font-medium md:hidden">{social.key}</span>
                  <span className="text-xs font-medium">{social.handle}</span>
                  <span className="ml-auto flex h-5 w-5 shrink-0 items-center justify-center md:hidden">
                    <ArrowUpRightIcon />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <QuickLinks className="w-full" />

        <div className="h-[3px] w-full bg-cream" />

        <div className="flex flex-col items-center gap-1 text-center text-xs font-medium leading-relaxed text-cream md:flex-row md:justify-between md:gap-5 md:text-left">
          <p>
            <span className="md:hidden">© 2026 BelajarPas · Produk contoh untuk tes praktik.</span>
            <span className="hidden md:inline">© 2026 BelajarPas. Produk contoh untuk tes praktik.</span>
          </p>
          <p>Hasil kuis hanya gambaran awal, bukan diagnosis.</p>
        </div>
      </div>
    </footer>
  )
}

function InstagramIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-full w-full"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.5 6.5h.01" />
    </svg>
  )
}

function TikTokIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-full w-full"
    >
      <path d="M14 4v9.5a3.5 3.5 0 1 1-3-3.47" />
      <path d="M14 4c.4 2.4 2 4 4.5 4.2" />
    </svg>
  )
}

function YouTubeIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-full w-full"
    >
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
      <path d="m10 9.5 5 2.5-5 2.5v-5Z" />
    </svg>
  )
}

function ArrowUpRightIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-full w-full"
    >
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  )
}
