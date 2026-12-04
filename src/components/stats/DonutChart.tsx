import { Box, Stack, Typography } from '@mui/material'
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { Datum } from '../../data/stats'
import ChartCard from './ChartCard'
import { useChartTheme } from './useChartTheme'

interface DonutChartProps {
    title: string
    description?: string
    data: Datum[]
    centerLabel: string
    colorFor?: (name: string, index: number) => string
}

const MAX_SLICES = 3 // the validated palette is safe for 3 hues side by side; the rest fold into "Other"

/** Part-to-whole for a handful of categories. The legend doubles as direct labels (name, count, share). */
const DonutChart = ({ title, description, data: raw, centerLabel, colorFor }: DonutChartProps) => {
    const c = useChartTheme()
    const rest = raw.slice(MAX_SLICES).reduce((sum, d) => sum + d.value, 0)
    const data = raw.length > MAX_SLICES + 1 ? [...raw.slice(0, MAX_SLICES), { name: 'Other', value: rest }] : raw
    const total = data.reduce((sum, d) => sum + d.value, 0)
    const color = (d: Datum, i: number) => (d.name === 'Other' ? c.axis : colorFor ? colorFor(d.name, i) : c.slots[i])
    const share = (value: number) => `${Math.round((value / (total || 1)) * 100)}%`

    return (
        <ChartCard
            title={title}
            description={description}
            height={300}
            table={{ columns: ['Category', 'Count', 'Share'], rows: data.map(d => [d.name, d.value, share(d.value)]) }}
        >
            <Stack direction={{ xs: 'column', sm: 'row' }} alignItems='center' height='100%' gap={2}>
                <Box sx={{ position: 'relative', width: { xs: '100%', sm: '55%' }, height: { xs: 190, sm: '100%' } }}>
                    <ResponsiveContainer width='100%' height='100%'>
                        <PieChart accessibilityLayer>
                            <Pie data={data} dataKey='value' nameKey='name' innerRadius='62%' outerRadius='92%'
                                stroke={c.surface} strokeWidth={2} paddingAngle={1} isAnimationActive={false}>
                                {data.map((d, i) => <Cell key={d.name} fill={color(d, i)} />)}
                            </Pie>
                            <Tooltip {...c.tooltip} formatter={(value: number, name: string) => [`${value} (${share(value)})`, name]} />
                        </PieChart>
                    </ResponsiveContainer>
                    <Box sx={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', pointerEvents: 'none' }}>
                        <Box textAlign='center'>
                            <Typography variant='h4' component='p' fontWeight={700}>{total}</Typography>
                            <Typography variant='caption' color='text.secondary'>{centerLabel}</Typography>
                        </Box>
                    </Box>
                </Box>
                <Box component='ul' sx={{ listStyle: 'none', p: 0, m: 0, flex: 1, width: '100%' }}>
                    {data.map((d, i) => (
                        <Stack component='li' key={d.name} direction='row' alignItems='center' gap={1} py={0.5}>
                            <Box sx={{ width: 12, height: 12, borderRadius: '3px', bgcolor: color(d, i), flexShrink: 0 }} />
                            <Typography variant='body2' sx={{ flex: 1, textTransform: 'capitalize' }}>{d.name}</Typography>
                            <Typography variant='body2' fontWeight={600}>{d.value}</Typography>
                            <Typography variant='body2' color='text.secondary' width={40} textAlign='right'>{share(d.value)}</Typography>
                        </Stack>
                    ))}
                </Box>
            </Stack>
        </ChartCard>
    )
}

export default DonutChart
