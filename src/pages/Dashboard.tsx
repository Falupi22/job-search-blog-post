import { Box, Grid, Stack, Typography } from '@mui/material'
import { useMemo } from 'react'
import Reveal from '../components/common/Reveal'
import Seo from '../components/common/Seo'
import { SITE_NAME } from '../lib/site'
import DonutChart from '../components/stats/DonutChart'
import KpiTiles from '../components/stats/KpiTiles'
import ColumnChart from '../components/stats/ColumnChart'
import FunnelSteps from '../components/stats/FunnelSteps'
import BubbleChart from '../components/stats/BubbleChart'
import TreemapChart from '../components/stats/TreemapChart'
import WaffleChart from '../components/stats/WaffleChart'
import TimelineChart from '../components/stats/TimelineChart'
import { calcStats } from '../data/stats'
import { chartColors } from '../theme/chartColors'
import { useTheme } from '@mui/material'
import { GeneralStats, Interview } from '../types'

interface DashboardProps {
    interviews: Interview[]
    general: GeneralStats
}

const Section = ({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) => (
    <Box component='section' sx={{ mt: { xs: 6, md: 9 } }}>
        <Reveal>
            <Typography variant='h4' component='h2' fontWeight={700}>{title}</Typography>
            <Typography variant='body1' color='text.secondary' sx={{ mt: 1, mb: 3, maxWidth: 720 }}>{subtitle}</Typography>
            {children}
        </Reveal>
    </Box>
)

export const Dashboard = ({ interviews, general }: DashboardProps) => {
    const stats = useMemo(() => calcStats(interviews, general), [interviews, general])
    const stagesInsight = useMemo(() => {
        // Worked out from the data, so the headline stays true when the numbers change.
        const total = stats.byStage.reduce((sum, d) => sum + d.value, 0) || 1
        const [first, second] = [...stats.byStage].sort((a, b) => b.value - a.value)
        const share = Math.round((((first?.value ?? 0) + (second?.value ?? 0)) / total) * 10)
        const topMethod = [...stats.byMethod].sort((a, b) => b.value - a.value)[0]
        return {
            title: first && second ? `${share} in 10 interviews were a ${first.name.toLowerCase()} or a ${second.name.toLowerCase()} round` : 'How the interviews went',
            subtitle: topMethod
                ? `Prepare for those two above all. The most common format was ${topMethod.name.toLowerCase()}: ${topMethod.value} of ${total} interviews.`
                : 'Every company has its own process, but most share similar stages.',
        }
    }, [stats])
    const theme = useTheme()
    const colors = chartColors(theme.palette.mode)

    return (
        <>
            <Seo
                title={SITE_NAME}
                description={`A data-driven job search: ${stats.totals.applications} applications, ${stats.totals.interviews} interviews and what I learned, with interactive charts.`}
            />
            <Grid container spacing={4} alignItems='center' component='header'>
                <Grid item xs={12} md={6}>
                    <Typography variant='overline' color='primary' fontWeight={700}>My job search, in numbers</Typography>
                    <Typography variant='h3' component='h1' fontWeight={800} sx={{ mt: 1, fontSize: { xs: '2.2rem', md: '3rem' } }}>
                        A long, challenging journey
                    </Typography>
                    <Typography variant='h6' component='p' color='text.secondary' sx={{ mt: 2, fontWeight: 400, lineHeight: 1.6 }}>
                        I started looking for a job while travelling across America. I tracked every application and
                        interview along the way, to help myself, and other candidates, through the process.
                    </Typography>
                </Grid>
                <Grid item xs={12} md={6}>
                    <Box
                        component='img'
                        src={`/images/journey-${theme.palette.mode}.svg`}
                        alt='Illustration: a traveller with a backpack walks a winding road from a "find a job" signpost, past application and interview milestones, toward a job offer on the horizon'
                        width={1200}
                        height={800}
                        sx={{ width: '100%', height: 'auto', aspectRatio: '3 / 2', objectFit: 'cover', borderRadius: 4, display: 'block' }}
                    />
                </Grid>
            </Grid>

            <Box sx={{ mt: { xs: 5, md: 7 } }}>
                <KpiTiles totals={stats.totals} />
            </Box>

            <Typography variant='h5' component='p' textAlign='center' fontWeight={700} sx={{ mt: { xs: 6, md: 9 } }}>
                Good things take time. Don&apos;t give up!
            </Typography>

            <Section title='From application to offer' subtitle='Every stage filters out most candidates. This is how my numbers narrowed down.'>
                <Grid container spacing={3}>
                    <Grid item xs={12}>
                        <FunnelSteps title='The funnel' description='How many made it to each step, and the share kept from the step before. Each company had several interview rounds.'
                            data={stats.funnel} />
                    </Grid>
                    <Grid item xs={12} md={5}>
                        <DonutChart title='Interview outcomes' data={stats.outcomes} centerLabel='interviews'
                            colorFor={name => colors.outcome(name)} />
                    </Grid>
                    <Grid item xs={12} md={7}>
                        <TimelineChart data={stats.timeline} />
                    </Grid>
                </Grid>
            </Section>

            <Section title={stagesInsight.title} subtitle={stagesInsight.subtitle}>
                <Grid container spacing={3}>
                    <Grid item xs={12} md={7}>
                        <ColumnChart title='Interviews per stage' description='Left to right, in the order a typical process runs.' data={stats.byStage} valueLabel='Interviews' />
                    </Grid>
                    <Grid item xs={12} md={5}>
                        <DonutChart title='How interviews happened' data={stats.byMethod} centerLabel='interviews' />
                    </Grid>
                </Grid>
            </Section>

            <Section title='Who is hiring' subtitle='Many companies are interested in hiring, from different fields, but the market has clear trends.'>
                <Stack spacing={3}>
                    <BubbleChart title='Companies by product' description='Bigger bubble, more companies. Some companies match more than one field.' data={stats.byProduct} valueLabel='Companies' />
                    {/* Box: inside a Stack, a Grid container loses the negative margin its spacing relies on */}
                    <Box>
                    <Grid container spacing={3}>
                        <Grid item xs={12} md={6}>
                            <TreemapChart title='Companies by location' description='The area is each city’s share of the companies.' data={stats.byLocation} valueLabel='Companies' />
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <WaffleChart title='Companies by type' description='One square per company that interviewed me.' data={stats.byCompanyType} />
                        </Grid>
                    </Grid>
                    </Box>
                </Stack>
            </Section>
        </>
    )
}

export default Dashboard
