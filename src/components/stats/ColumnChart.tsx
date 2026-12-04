import { Bar, BarChart, CartesianGrid, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { Datum } from '../../data/stats'
import ChartCard from './ChartCard'
import { useChartTheme } from './useChartTheme'

/** Splits long category names over two lines under the column. */
const WrappedTick = ({ x, y, payload, fill }: { x?: number; y?: number; payload?: { value: string }; fill: string }) => {
    const words = String(payload?.value ?? '').split(' ')
    const lines = words.length > 1 ? [words.slice(0, Math.ceil(words.length / 2)).join(' '), words.slice(Math.ceil(words.length / 2)).join(' ')] : words
    return (
        <text x={x} y={(y ?? 0) + 12} textAnchor='middle' fill={fill} fontSize={12}>
            {lines.map((line, i) => <tspan key={i} x={x} dy={i ? 14 : 0}>{line}</tspan>)}
        </text>
    )
}

/** Vertical columns in a meaningful order (e.g. the steps of an interview process), left to right. */
const ColumnChart = ({ title, description, data, valueLabel = 'Count' }: { title: string; description?: string; data: Datum[]; valueLabel?: string }) => {
    const c = useChartTheme()
    return (
        <ChartCard title={title} description={description} table={{ columns: ['Category', valueLabel], rows: data.map(d => [d.name, d.value]) }}>
            <ResponsiveContainer width='100%' height='100%'>
                <BarChart data={data} margin={{ top: 24, right: 8, left: -16, bottom: 18 }} barCategoryGap='22%' accessibilityLayer>
                    <CartesianGrid vertical={false} stroke={c.grid} />
                    <XAxis dataKey='name' interval={0} tick={<WrappedTick fill={c.axis} />} axisLine={false} tickLine={false} height={42} />
                    <YAxis allowDecimals={false} tick={c.tick} axisLine={false} tickLine={false} />
                    <Tooltip {...c.tooltip} formatter={(value: number) => [value, valueLabel]} />
                    <Bar dataKey='value' name={valueLabel} fill={c.series} radius={[4, 4, 0, 0]} maxBarSize={48} isAnimationActive={false}>
                        <LabelList dataKey='value' position='top' style={{ fill: c.axis, fontSize: 12, fontWeight: 600 }} />
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </ChartCard>
    )
}

export default ColumnChart
