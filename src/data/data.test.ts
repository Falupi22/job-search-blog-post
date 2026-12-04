import { describe, expect, it } from 'vitest'
import localData from '../../data/data.json'
import { Status } from '../types'
import { formatDate, normalizeData, toIsoDate } from './normalize'
import { calcStats } from './stats'

describe('toIsoDate', () => {
    it.each([
        ['9-8-2024', '2024-09-08'],
        ['01-15-2025', '2025-01-15'],
        ['2024-12-03', '2024-12-03'],
        ['2-30-2024', ''],
        ['garbage', ''],
    ])('%s -> %s', (input, expected) => expect(toIsoDate(input)).toBe(expected))

    it('formats for display', () => expect(formatDate('2024-09-08')).toBe('08/09/2024'))
})

describe('normalizeData', () => {
    it('coerces untrusted values and drops unknown enums', () => {
        const site = normalizeData({
            interviews: [{ id: 1, companyId: '7', status: 'hacked', stage: 'Technical', productType: ['AI', '<script>'], date: '9-8-2024' }],
            blogsPosts: [{ id: '1' }, { id: '2' }],
            general: { offers: 'x' },
        })
        expect(site.interviews[0]).toMatchObject({ id: '1', companyId: 7, status: Status.Pending, productType: ['AI'], date: '2024-09-08' })
        expect(site.blogPosts.map(p => p.id)).toEqual(['2', '1'])
        expect(site.general.offers).toBe(0)
    })

    it('handles an empty database', () => {
        expect(normalizeData(null).interviews).toEqual([])
    })
})

describe('calcStats', () => {
    const site = normalizeData(localData)
    const stats = calcStats(site.interviews, site.general)

    it('counts every interview exactly once per breakdown', () => {
        const sum = (d: { value: number }[]) => d.reduce((s, x) => s + x.value, 0)
        expect(sum(stats.byStage)).toBe(site.interviews.length)
        expect(sum(stats.outcomes)).toBe(site.interviews.length)
        expect(stats.timeline.reduce((s, m) => s + m.passed + m.failed + m.mismatch + m.pending, 0)).toBe(site.interviews.length)
    })

    it('counts recruiter interviews by stage (not by mismatch status)', () => {
        const recruiter = stats.byStage.find(d => d.name === 'Recruiter')?.value
        expect(recruiter).toBe(site.interviews.filter(i => i.stage === 'Recruiter').length)
    })

    it('orders the timeline chronologically and the funnel from widest to narrowest', () => {
        const months = stats.timeline.map(m => m.month)
        expect(months).toEqual([...months].sort())
        expect(stats.funnel.map(f => f.value)).toEqual([...stats.funnel.map(f => f.value)].sort((a, b) => b - a))
    })

    it('counts companies once per category', () => {
        const companies = new Set(site.interviews.map(i => i.companyId)).size
        expect(stats.totals.companies).toBe(companies)
        expect(stats.byCompanyType.reduce((s, d) => s + d.value, 0)).toBeLessThanOrEqual(companies + stats.byCompanyType.length)
    })
})

it('gives every interview a unique id even when the source repeats one', () => {
    const data = normalizeData({ interviews: [{ id: 28 }, { id: 28 }, { id: 29 }] })
    expect(data.interviews.map(i => i.id)).toEqual(['28', '28-2', '29'])
})
