import DOMPurify from 'dompurify'

/** Only basic formatting survives: no scripts, event handlers, iframes, forms or styles. */
export const sanitizeHtml = (html: string): string =>
    DOMPurify.sanitize(html, {
        ALLOWED_TAGS: ['p', 'br', 'b', 'strong', 'i', 'em', 'u', 'ul', 'ol', 'li', 'a', 'h2', 'h3', 'h4', 'blockquote', 'code', 'pre', 'span'],
        ALLOWED_ATTR: ['href', 'title'],
        ALLOWED_URI_REGEXP: /^(?:https?:|mailto:|\/(?!\/))/i,
    })

/** Returns the URL only when it is http(s) or site-relative; blocks javascript:, data:, etc. */
export const safeUrl = (url: string | undefined): string | undefined => {
    if (!url) return undefined
    if (url.startsWith('/') && !url.startsWith('//')) return url
    if (/^[\w.-]+(\/[\w./-]*)?$/.test(url) && !url.includes(':')) return `/${url}` // e.g. "images/x.png"
    try {
        const parsed = new URL(url)
        return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? parsed.href : undefined
    } catch {
        return undefined
    }
}

/** Plain-text excerpt of (possibly HTML) content. */
export const excerpt = (html: string, maxLength = 180): string => {
    const spaced = sanitizeHtml(html).replace(/<\/(p|li|h\d|blockquote)>|<br\s*\/?>/gi, ' $&')
    const text = new DOMParser().parseFromString(spaced, 'text/html').body.textContent ?? ''
    const clean = text.replace(/\s+/g, ' ').trim()
    return clean.length > maxLength ? `${clean.slice(0, maxLength).replace(/\s\S*$/, '')}…` : clean
}
