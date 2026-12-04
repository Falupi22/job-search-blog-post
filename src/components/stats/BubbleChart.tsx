import { Stack, Typography } from '@mui/material'
import { useMemo } from 'react'
import { Datum } from '../../data/stats'
import { Bubble, packBubbles } from './bubbleLayout'
import ChartCard from './ChartCard'
import { inkOn, useChartTheme } from './useChartTheme'

const fits = (b: Bubble, text: string, size: number) => text.length * size * 0.6 < b.r * 2 - 12

/** Packed bubbles: area shows the count. Good when a few categories dominate and many tie at the bottom. */
const BubbleChart = ({ title, description, data, valueLabel = 'Count', unit = 'company' }: { title: string; description?: string; data: Datum[]; valueLabel?: string; unit?: string }) => {
    const c = useChartTheme()
    const bubbles = useMemo(() => packBubbles(data), [data])
    const pad = 4
    const minX = Math.min(...bubbles.map(b => b.x - b.r)) - pad, maxX = Math.max(...bubbles.map(b => b.x + b.r)) + pad
    const minY = Math.min(...bubbles.map(b => b.y - b.r)) - pad, maxY = Math.max(...bubbles.map(b => b.y + b.r)) + pad
    const singles = bubbles.filter(b => b.value === 1).map(b => b.name)
    const ink = inkOn(c.series)
    const summary = bubbles.map(b => `${b.name} ${b.value}`).join(', ')

    return (
        <ChartCard title={title} description={description} height={340} table={{ columns: ['Category', valueLabel], rows: data.map(d => [d.name, d.value]) }}>
            <Stack sx={{ height: '100%' }} gap={1.5}>
                <svg viewBox={`${minX} ${minY} ${maxX - minX} ${maxY - minY}`} role='img' aria-label={`${title}: ${summary}`} style={{ flex: 1, minHeight: 0, width: '100%' }}>
                    {bubbles.map(b => {
                        const single = b.value === 1
                        const nameSize = Math.min(16, Math.max(12, b.r / 4.5))
                        const showName = !single && fits(b, b.name, nameSize)
                        return (
                            <g key={b.name}>
                                <title>{`${b.name}: ${b.value} ${b.value === 1 ? unit : `${unit === 'company' ? 'companies' : `${unit}s`}`}`}</title>
                                <circle cx={b.x} cy={b.y} r={b.r} fill={c.series} fillOpacity={single ? 0.35 : 1} stroke={c.surface} strokeWidth={2} />
                                {showName && <text x={b.x} y={b.y - 4} textAnchor='middle' fill={ink} fontSize={nameSize} fontWeight={700}>{b.name}</text>}
                                <text x={b.x} y={showName ? b.y + nameSize + 2 : b.y + 6} textAnchor='middle' fill={single ? c.axis : ink} fontSize={showName ? nameSize : 16} fontWeight={showName ? 400 : 700}>{b.value}</text>
                            </g>
                        )
                    })}
                </svg>
                {singles.length > 0 && (
                    <Typography variant='body2' color='text.secondary'>
                        <b>1 {unit} each</b> (the faint bubbles): {singles.join(', ')}.
                    </Typography>
                )}
            </Stack>
        </ChartCard>
    )
}

export default BubbleChart
