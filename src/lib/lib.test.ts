import { afterEach, describe, expect, it } from 'vitest'
import { initAnalytics, setConsent, trackPageView } from './analytics'
import { excerpt, safeUrl, sanitizeHtml } from './security'

describe('sanitizeHtml', () => {
    it('removes scripts, handlers and dangerous URLs but keeps formatting', () => {
        const dirty = '<p onclick="x()">Hi <b>there</b></p><script>alert(1)</script><img src=x onerror=alert(1)><a href="javascript:alert(1)">x</a><iframe src="//evil"></iframe>'
        const clean = sanitizeHtml(dirty)
        expect(clean).toBe('<p>Hi <b>there</b></p><a>x</a>')
    })

    it('keeps safe links', () => {
        expect(sanitizeHtml('<a href="https://example.com">ok</a>')).toBe('<a href="https://example.com">ok</a>')
    })
})

describe('safeUrl', () => {
    it.each([
        ['https://github.com/x', 'https://github.com/x'],
        ['/images/a.png', '/images/a.png'],
        ['images/a.png', '/images/a.png'],
        ['javascript:alert(1)', undefined],
        ['data:text/html,hi', undefined],
        ['//evil.com/x', undefined],
        [undefined, undefined],
    ])('%s', (input, expected) => expect(safeUrl(input)).toBe(expected))
})

it('excerpt returns plain text', () => {
    expect(excerpt('<p>Hello <b>world</b></p><p>' + 'word '.repeat(100) + '</p>', 30)).toBe('Hello world word word word…')
})

describe('analytics consent', () => {
    afterEach(() => {
        delete window.gtag
        localStorage.clear()
        document.head.querySelectorAll('script').forEach(s => s.remove())
    })
    const gaScripts = () => document.head.querySelectorAll('script[src*="googletagmanager"]').length

    it('stays off without a valid measurement id', () => {
        setConsent('granted', null)
        expect(initAnalytics('')).toBe(false)
        expect(initAnalytics('"><script>')).toBe(false)
        expect(gaScripts()).toBe(0)
    })

    it('loads nothing until the visitor opts in', () => {
        expect(initAnalytics('G-ABC123')).toBe(false)
        trackPageView('/blog', 'Blog')
        expect(gaScripts()).toBe(0)
        expect(window.gtag).toBeUndefined()
    })

    it('loads after consent and stops when consent is withdrawn', () => {
        setConsent('granted', 'G-ABC123')
        expect(document.head.querySelector('script')?.getAttribute('src')).toContain('id=G-ABC123')
        window.dataLayer.length = 0
        trackPageView('/blog', 'Blog')
        expect(window.dataLayer).toHaveLength(1)

        setConsent('denied', 'G-ABC123')
        expect(window['ga-disable-G-ABC123']).toBe(true)
        trackPageView('/blog', 'Blog')
        expect(window.dataLayer).toHaveLength(1)
    })

    it('resumes for returning visitors who opted in', () => {
        localStorage.setItem('analytics-consent', 'granted')
        expect(initAnalytics('G-ABC123')).toBe(true)
    })
})
