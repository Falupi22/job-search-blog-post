import { ResponsiveContainer, Tooltip, Treemap } from 'recharts'
import { Datum } from '../../data/stats'
import ChartCard from './ChartCard'
import { inkOn, useChartTheme } from './useChartTheme'


interface Cell { x: number; y: number; width: number; height: number; name: string; value: number; fill: string; surface: string; total: number }

const CellContent = (props: Partial<Cell>) => {
    const { x = 0, y = 0, width = 0, height = 0, name, value = 0, fill = '#000', surface, total = 1 } = props
    if (!name) return null
    const ink = inkOn(fill)
    return (
        <g>
            {/* 2px surface-coloured gap between areas */}
            <rect x={x} y={y} width={width} height={height} rx={4} fill={fill} stroke={surface} strokeWidth={2} />
            {width > 64 && height > 40 && (
                <>
                    <text x={x + 10} y={y + 22} fill={ink} fontSize={14} fontWeight={700}>{name}</text>
                    <text x={x + 10} y={y + 40} fill={ink} fontSize={12}>{value} · {Math.round((value / total) * 100)}%</text>
                </>
            )}
        </g>
    )
}

/** Part of a whole where each item belongs to exactly one category: the area is the share. */
const TreemapChart = ({ title, description, data, valueLabel = 'Count' }: { title: string; description?: string; data: Datum[]; valueLabel?: string }) => {
    const c = useChartTheme()
    const total = data.reduce((sum, d) => sum + d.value, 0) || 1
    // Colour follows the category in fixed slot order; anything past the palette folds into the last slot.
    const cells = data.map((d, i) => ({ ...d, fill: c.slots[Math.min(i, c.slots.length - 1)], surface: c.surface, total }))
    return (
        <ChartCard title={title} description={description} height={260} table={{ columns: ['Category', valueLabel], rows: data.map(d => [d.name, d.value]) }}>
            <ResponsiveContainer width='100%' height='100%'>
                <Treemap data={cells} dataKey='value' nameKey='name' aspectRatio={4 / 3} isAnimationActive={false} content={<CellContent />}>
                    <Tooltip {...c.tooltip} formatter={(value: number) => [`${value} (${Math.round((value / total) * 100)}%)`, valueLabel]} />
                </Treemap>
            </ResponsiveContainer>
        </ChartCard>
    )
}

export default TreemapChart
