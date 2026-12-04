import { BlogPost, Interview, ProductType, SiteData, Stage, Status } from '../types'

/* The source data is hand-written JSON (Firebase or data/data.json), so treat it as untrusted. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Raw = any

const asString = (value: unknown): string => (typeof value === 'string' ? value : value == null ? '' : String(value))
const asNumber = (value: unknown): number => {
    const n = Number(value)
    return Number.isFinite(n) ? n : 0
}
const oneOf = <T extends string>(values: readonly T[], value: unknown, fallback: T): T =>
    values.includes(value as T) ? (value as T) : fallback

/** Source dates are "M-D-YYYY" (e.g. "9-8-2024"); return ISO "YYYY-MM-DD", or '' if unparseable. */
export const toIsoDate = (value: string): string => {
    const iso = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(value)
    const us = /^(\d{1,2})[-/](\d{1,2})[-/](\d{4})$/.exec(value.trim())
    const parts = iso ? [iso[1], iso[2], iso[3]] : us ? [us[3], us[1], us[2]] : null
    if (!parts) return ''
    const [year, month, day] = parts.map(Number)
    const date = new Date(Date.UTC(year, month - 1, day))
    if (date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) return ''
    return date.toISOString().slice(0, 10)
}

export const formatDate = (iso: string): string => {
    if (!iso) return ''
    const [y, m, d] = iso.split('-')
    return `${d}/${m}/${y}`
}

const normalizeInterview = (raw: Raw): Interview => ({
    id: asString(raw?.id),
    companyId: Number.parseInt(asString(raw?.companyId), 10) || 0,
    companyType: asString(raw?.companyType),
    productType: (Array.isArray(raw?.productType) ? raw.productType : [])
        .filter((p: unknown) => Object.values(ProductType).includes(p as ProductType)) as ProductType[],
    position: asString(raw?.position),
    date: toIsoDate(asString(raw?.date)),
    stage: oneOf(Object.values(Stage), raw?.stage, Stage.Recruiter),
    method: asString(raw?.method),
    notes: asString(raw?.notes),
    status: oneOf(Object.values(Status), raw?.status, Status.Pending),
    summary: asString(raw?.summary),
    duration: asNumber(raw?.duration),
    interviewer: asString(raw?.interviewer),
    location: asString(raw?.location),
    time: asString(raw?.time),
})

const normalizeBlogPost = (raw: Raw): BlogPost => ({
    id: asString(raw?.id),
    title: asString(raw?.title),
    content: asString(raw?.content),
    date: toIsoDate(asString(raw?.date)) || asString(raw?.date),
    tags: Array.isArray(raw?.tags) ? raw.tags.map(asString) : [],
    imageSrc: raw?.imageSrc ? asString(raw.imageSrc) : undefined,
    imageAlt: asString(raw?.imageAlt),
    imageDesc: asString(raw?.imageDesc),
})

/** The source data has repeated ids (e.g. two interviews with id 28); suffix repeats so keys and lookups stay unambiguous. */
const uniqueIds = <T extends { id: string }>(items: T[]): T[] => {
    const seen = new Map<string, number>()
    return items.map(item => {
        const count = seen.get(item.id) ?? 0
        seen.set(item.id, count + 1)
        return count ? { ...item, id: `${item.id}-${count + 1}` } : item
    })
}

export const normalizeData = (raw: Raw): SiteData => ({
    interviews: uniqueIds((raw?.interviews ?? []).map(normalizeInterview)),
    // newest post first
    blogPosts: (raw?.blogsPosts ?? raw?.blogPosts ?? []).map(normalizeBlogPost).reverse(),
    projects: (raw?.projects ?? []).map((p: Raw) => ({
        id: asString(p?.id),
        title: asString(p?.title),
        description: asString(p?.description),
        technologies: Array.isArray(p?.technologies) ? p.technologies.map(asString) : [],
        imageUrl: asString(p?.imageUrl),
        githubUrl: asString(p?.githubUrl),
        liveUrl: p?.liveUrl ? asString(p.liveUrl) : undefined,
    })),
    general: {
        totalApplications: asNumber(raw?.general?.totalApplications),
        rejections: asNumber(raw?.general?.rejections),
        offers: asNumber(raw?.general?.offers),
        averageResponseTimeInDays: asNumber(raw?.general?.averageResponseTimeInDays),
    },
    about: {
        name: asString(raw?.about?.name),
        caption: asString(raw?.about?.caption),
        body: asString(raw?.about?.body),
    },
})
