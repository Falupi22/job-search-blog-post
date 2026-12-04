import { Box, Stack, Typography } from '@mui/material'
import { Datum } from '../../data/stats'
import ChartCard from './ChartCard'
import { useChartTheme } from './useChartTheme'

/** One square per item (e.g. per company): counts you can literally count, for small totals. */
const WaffleChart = ({ title, description, data, unit = 'company' }: { title: string; description?: string; data: Datum[]; unit?: string }) => {
    const c = useChartTheme()
    const colorOf = (i: number) => c.slots[Math.min(i, c.slots.length - 1)]
    const squares = data.flatMap((d, i) => Array.from({ length: d.value }, () => ({ name: d.name, color: colorOf(i) })))
    return (
        <ChartCard title={title} description={description} height={200} table={{ columns: ['Category', 'Companies'], rows: data.map(d => [d.name, d.value]) }}>
            <Stack gap={2} sx={{ height: '100%' }} justifyContent='center'>
                {/* Decorative for assistive tech: the card's label, the legend and "Show table" carry the numbers. */}
                <Box aria-hidden sx={{ display: 'grid', gridTemplateColumns: 'repeat(10, minmax(0, 28px))', gap: '4px' }}>
                    {squares.map((s, i) => (
                        <Box key={i} title={`${s.name}: 1 ${unit}`} sx={{ aspectRatio: '1', borderRadius: '4px', bgcolor: s.color }} />
                    ))}
                </Box>
                <Stack direction='row' flexWrap='wrap' columnGap={2.5} rowGap={1}>
                    {data.map((d, i) => (
                        <Stack key={d.name} direction='row' alignItems='center' gap={1}>
                            <Box sx={{ width: 12, height: 12, borderRadius: '3px', bgcolor: colorOf(i) }} />
                            <Typography variant='body2'>{d.name} <b>{d.value}</b></Typography>
                        </Stack>
                    ))}
                </Stack>
            </Stack>
        </ChartCard>
    )
}

export default WaffleChart
