import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { MonthPoint } from '../../data/stats'
import ChartCard from './ChartCard'
import { useChartTheme } from './useChartTheme'

const OUTCOMES = ['passed', 'failed', 'mismatch', 'pending'] as const

const monthLabel = (month: string) => {
    const [year, m] = month.split('-').map(Number)
    return new Date(Date.UTC(year, m - 1, 1)).toLocaleDateString('en-US', { month: 'short', year: '2-digit', timeZone: 'UTC' })
}

/** Interviews per month, stacked by outcome. */
const TimelineChart = ({ data }: { data: MonthPoint[] }) => {
    const c = useChartTheme()
    const series = OUTCOMES.filter(o => data.some(d => d[o] > 0))
    const rows = data.map(d => ({ ...d, label: monthLabel(d.month), total: series.reduce((s, o) => s + d[o], 0) }))
    const busiest = rows.reduce<(typeof rows)[number] | undefined>((best, r) => (!best || r.total > best.total ? r : best), undefined)

    return (
        <ChartCard
            title='Interviews per month'
            description={busiest ? `Busiest month: ${busiest.label} (${busiest.total} interviews).` : undefined}
            table={{
                columns: ['Month', ...series],
                rows: rows.map(r => [r.label, ...series.map(o => r[o])]),
            }}
        >
            <ResponsiveContainer width='100%' height='100%'>
                <BarChart data={rows} margin={{ top: 8, right: 8, left: -16, bottom: 0 }} accessibilityLayer>
                    <CartesianGrid vertical={false} stroke={c.grid} />
                    <XAxis dataKey='label' tick={c.tick} axisLine={false} tickLine={false} />
                    <YAxis allowDecimals={false} tick={c.tick} axisLine={false} tickLine={false} />
                    <Tooltip {...c.tooltip} />
                    <Legend iconType='square' wrapperStyle={{ fontSize: 13, textTransform: 'capitalize' }} />
                    {series.map((o, i) => (
                        <Bar key={o} dataKey={o} name={o} stackId='outcome' fill={c.outcome(o)}
                            stroke={c.surface} strokeWidth={1}
                            radius={i === series.length - 1 ? [4, 4, 0, 0] : 0} maxBarSize={48} isAnimationActive={false} />
                    ))}
                </BarChart>
            </ResponsiveContainer>
        </ChartCard>
    )
}

export default TimelineChart
