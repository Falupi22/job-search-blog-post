/**
 * Google Analytics 4 (free), opt-in only:
 *  - disabled unless VITE_MEASUREMENT_ID is set, and never on localhost
 *  - loads only after the visitor accepts the consent banner; declining or withdrawing stops it and clears _ga cookies
 *  - sends page paths without query strings
 */
declare global {
    interface Window {
        dataLayer: unknown[]
        gtag?: (...args: unknown[]) => void
        [key: `ga-disable-${string}`]: boolean
    }
}

const CONSENT_KEY = 'analytics-consent'
const MEASUREMENT_ID_PATTERN = /^G-[A-Z0-9]+$/
export type Consent = 'granted' | 'denied'

export const measurementId = (id = import.meta.env.VITE_MEASUREMENT_ID as string | undefined): string | null => {
    const local = ['localhost', '127.0.0.1'].includes(window.location.hostname)
    return id && MEASUREMENT_ID_PATTERN.test(id) && !local ? id : null
}

export const getConsent = (): Consent | null => {
    const value = localStorage.getItem(CONSENT_KEY)
    return value === 'granted' || value === 'denied' ? value : null
}

const load = (id: string) => {
    window[`ga-disable-${id}`] = false
    if (window.gtag) return
    const script = document.createElement('script')
    script.async = true
    script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`
    document.head.appendChild(script)
    window.dataLayer = window.dataLayer || []
    window.gtag = function gtag() {
        // gtag requires the `arguments` object itself
        // eslint-disable-next-line prefer-rest-params
        window.dataLayer.push(arguments)
    }
    window.gtag('js', new Date())
    // SPA: page views are sent manually on every route change
    window.gtag('config', id, { send_page_view: false, anonymize_ip: true })
}

export const setConsent = (consent: Consent, id = measurementId()) => {
    localStorage.setItem(CONSENT_KEY, consent)
    if (!id) return
    if (consent === 'granted') return load(id)
    window[`ga-disable-${id}`] = true // stops gtag immediately
    for (const cookie of document.cookie.split(';')) {
        const name = cookie.split('=')[0].trim()
        if (name.startsWith('_ga')) document.cookie = `${name}=; Max-Age=0; path=/; domain=${window.location.hostname.replace(/^www\./, '')}`
    }
}

/** Called once at start-up: resumes analytics only for visitors who already opted in. Returns whether GA is loaded. */
export const initAnalytics = (rawId?: string): boolean => {
    const id = measurementId(rawId)
    if (!id || getConsent() !== 'granted') return false
    load(id)
    return true
}

export const trackPageView = (path: string, title: string) => {
    if (!window.gtag || getConsent() !== 'granted') return
    window.gtag('event', 'page_view', { page_path: path, page_title: title, page_location: window.location.origin + path })
}
