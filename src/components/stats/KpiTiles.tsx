import { Card, CardContent, Grid, Typography } from '@mui/material'
import { Stats } from '../../data/stats'

const KpiTiles = ({ totals }: { totals: Stats['totals'] }) => {
    const tiles = [
        { label: 'Applications sent', value: totals.applications, hint: 'CVs sent over the whole search' },
        { label: 'Companies interviewed me', value: totals.companies, hint: `${totals.responseRate}% response rate` },
        { label: 'Interviews', value: totals.interviews, hint: `${totals.passRate}% passed to the next stage` },
        { label: 'Offers', value: totals.offers, hint: `${totals.rejections} rejections along the way` },
        { label: 'Avg. response time', value: `${totals.avgResponseDays}d`, hint: 'From application to first reply' },
    ]
    return (
        <Grid container spacing={2} component='ul' sx={{ listStyle: 'none', p: 0, mb: 0 }} aria-label='Key numbers'>
            {tiles.map(tile => (
                <Grid item xs={6} sm={4} md key={tile.label} component='li'>
                    <Card variant='outlined' sx={{ height: '100%' }}>
                        <CardContent>
                            <Typography variant='body2' color='text.secondary'>{tile.label}</Typography>
                            <Typography variant='h4' component='p' fontWeight={700} sx={{ my: 0.5 }}>
                                {tile.value}
                            </Typography>
                            <Typography variant='caption' color='text.secondary'>{tile.hint}</Typography>
                        </CardContent>
                    </Card>
                </Grid>
            ))}
        </Grid>
    )
}

export default KpiTiles
