export type TrackingEvent = 'ViewContent' | 'Lead' | 'CompleteRegistration'

const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign'] as const
type UtmKey = (typeof UTM_KEYS)[number]
export type UtmParams = Partial<Record<UtmKey, string>>

const STORAGE_KEY = 'belajarpas_utm'
const TRACKED_KEY = 'belajarpas_tracked_events'
const PIXEL_ID = '' // isi dengan Meta Pixel ID saat siap dipasang

declare global {
  interface Window {
    fbq?: ((...args: unknown[]) => void) & { queue?: unknown[][] }
  }
}

export function initPixel(): void {
  if (typeof window === 'undefined') return
  if (!window.fbq) {
    const fbq = ((...args: unknown[]) => {
      fbq.queue = fbq.queue || []
      fbq.queue.push(args)
    }) as NonNullable<Window['fbq']>
    fbq.queue = []
    window.fbq = fbq
  }
  if (PIXEL_ID) {
    window.fbq('init', PIXEL_ID)
    window.fbq('track', 'PageView')
  }
}

export function readAndStoreUtm(search: string = window.location.search): UtmParams {
  const params = new URLSearchParams(search)
  const found: UtmParams = {}
  for (const key of UTM_KEYS) {
    const value = params.get(key)?.trim()
    if (value) found[key] = value
  }

  let stored: UtmParams = {}
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    if (raw) stored = JSON.parse(raw) as UtmParams
    const merged = { ...stored, ...found }
    if (Object.keys(found).length > 0) {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(merged))
    }
    return merged
  } catch {
    return { ...stored, ...found }
  }
}

export function getStoredUtm(): UtmParams {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as UtmParams) : {}
  } catch {
    return {}
  }
}

export function buildQuizHref(utm: UtmParams = readAndStoreUtm()): string {
  const params = new URLSearchParams()
  for (const key of UTM_KEYS) {
    const value = utm[key]
    if (value) params.set(key, value)
  }
  const query = params.toString()
  return query ? `/kuis?${query}` : '/kuis'
}

function getTrackedEvents(): string[] {
  try {
    const raw = sessionStorage.getItem(TRACKED_KEY)
    return raw ? (JSON.parse(raw) as string[]) : []
  } catch {
    return []
  }
}

export function trackEvent(event: TrackingEvent, params?: Record<string, unknown>): void {
  if (typeof window === 'undefined') return
  const payload = event === 'Lead' ? { ...params, ...getStoredUtm() } : params
  if (window.fbq) {
    if (payload) window.fbq('track', event, payload)
    else window.fbq('track', event)
  }
}

export function trackEventOnce(
  event: TrackingEvent,
  params?: Record<string, unknown>,
): boolean {
  if (typeof window === 'undefined') return false
  const tracked = getTrackedEvents()
  if (tracked.includes(event)) return false
  try {
    sessionStorage.setItem(TRACKED_KEY, JSON.stringify([...tracked, event]))
  } catch {
    // storage tidak tersedia: tetap kirim event sekali di sesi ini
  }
  trackEvent(event, params)
  return true
}
