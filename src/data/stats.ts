import { GeneralStats, Interview, Stage, Status } from '../types'

export interface Datum {
    name: string
    value: number
}

export interface MonthPoint {
    month: string // YYYY-MM
    passed: number
    failed: number
    mismatch: number
    pending: number
}

const countBy = <T>(items: T[], key: (item: T) => string | string[]): Datum[] => {
    const counts = new Map<string, number>()
    for (const item of items) {
        for (const name of ([] as string[]).concat(key(item))) {
            if (name) counts.set(name, (counts.get(name) ?? 0) + 1)
        }
    }
    return [...counts].map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value)
}

/** Distinct companies per category, so a company with 3 interviews counts once. */
const companiesBy = (interviews: Interview[], key: (i: Interview) => string | string[]): Datum[] => {
    const seen = new Set<string>()
    const unique = interviews.filter(i => {
        const id = `${i.companyId}|${([] as string[]).concat(key(i)).join(',')}`
        if (seen.has(id)) return false
        seen.add(id)
        return true
    })
    return countBy(unique, key)
}

export const calcStats = (interviews: Interview[], general: GeneralStats) => {
    const companies = new Set(interviews.map(i => i.companyId)).size
    const stageOrder = Object.values(Stage) as string[]

    const timeline = new Map<string, MonthPoint>()
    for (const interview of interviews) {
        const month = interview.date.slice(0, 7)
        if (!month) continue
        const point = timeline.get(month) ?? { month, passed: 0, failed: 0, mismatch: 0, pending: 0 }
        point[interview.status] += 1
        timeline.set(month, point)
    }

    const pct = (part: number, whole: number) => (whole ? Math.round((part / whole) * 100) : 0)

    return {
        totals: {
            applications: general.totalApplications,
            companies,
            interviews: interviews.length,
            offers: general.offers,
            rejections: general.rejections,
            avgResponseDays: general.averageResponseTimeInDays,
            responseRate: pct(companies, general.totalApplications),
            passRate: pct(interviews.filter(i => i.status === Status.Passed).length, interviews.length),
        },
        funnel: [
            { name: 'Applications sent', value: general.totalApplications },
            { name: 'Companies that interviewed me', value: companies },
            { name: 'Offers', value: general.offers },
        ],
        timeline: [...timeline.values()].sort((a, b) => a.month.localeCompare(b.month)),
        outcomes: countBy(interviews, i => i.status),
        byStage: countBy(interviews, i => i.stage).sort((a, b) => stageOrder.indexOf(a.name) - stageOrder.indexOf(b.name)),
        byMethod: countBy(interviews, i => i.method),
        byProduct: companiesBy(interviews, i => i.productType),
        byLocation: companiesBy(interviews, i => i.location),
        byCompanyType: companiesBy(interviews, i => i.companyType),
    }
}

export type Stats = ReturnType<typeof calcStats>
