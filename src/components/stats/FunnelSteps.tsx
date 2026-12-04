import { Box, Stack, Typography } from '@mui/material'
import { Fragment } from 'react'
import { Datum } from '../../data/stats'
import ChartCard from './ChartCard'
import { useChartTheme } from './useChartTheme'

/**
 * The funnel as big numbers with the conversion between steps. The values are so skewed (hundreds -> a few)
 * that bars would make the later steps invisible; numbers and "kept" percentages read instantly.
 */
const FunnelSteps = ({ title, description, data }: { title: string; description?: string; data: Datum[] }) => {
    const c = useChartTheme()
    const kept = (i: number) => (i === 0 ? null : Math.round((data[i].value / (data[i - 1].value || 1)) * 100))
    return (
        <ChartCard
            title={title}
            description={description}
            height={150}
            table={{ columns: ['Step', 'Count', 'Kept from previous step'], rows: data.map((d, i) => [d.name, d.value, kept(i) === null ? '—' : `${kept(i)}%`]) }}
        >
            <Stack direction={{ xs: 'column', sm: 'row' }} alignItems='stretch' justifyContent='center' gap={1} sx={{ height: '100%' }}>
                {data.map((d, i) => (
                    <Fragment key={d.name}>
                        {i > 0 && (
                            <Stack alignItems='center' justifyContent='center' sx={{ minWidth: 72, py: { xs: 0.5, sm: 0 } }} aria-hidden>
                                <Typography variant='caption' fontWeight={700} color='text.secondary'>{kept(i)}% kept</Typography>
                                <Typography sx={{ color: c.axis, fontSize: 22, lineHeight: 1, transform: { xs: 'rotate(90deg)', sm: 'none' } }}>→</Typography>
                            </Stack>
                        )}
                        <Box
                            sx={{
                                flex: 1,
                                borderRadius: 3,
                                p: 2,
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'center',
                                // Each step a little "narrower" in colour: the series hue, fading as the funnel narrows.
                                background: `color-mix(in srgb, ${c.series} ${Math.max(10, 28 - i * 8)}%, transparent)`,
                                borderLeft: `4px solid ${c.series}`,
                            }}
                        >
                            <Typography fontWeight={800} sx={{ fontSize: { xs: '2rem', md: '2.6rem' }, lineHeight: 1.1 }}>{d.value}</Typography>
                            <Typography variant='body2' color='text.secondary'>{d.name}</Typography>
                        </Box>
                    </Fragment>
                ))}
            </Stack>
        </ChartCard>
    )
}

export default FunnelSteps
