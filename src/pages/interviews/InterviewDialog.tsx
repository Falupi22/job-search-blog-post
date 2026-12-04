import { Close } from '@mui/icons-material'
import { Box, Chip, Dialog, DialogContent, DialogTitle, IconButton, Stack, Typography, useMediaQuery, useTheme } from '@mui/material'
import SafeHtml from '../../components/common/SafeHtml'
import { formatDate } from '../../data/normalize'
import { IconWithToolTip } from '../../icons/Icons'
import { Interview } from '../../types'
import { getStatusColor } from './StatusColor'

export const InterviewDialog = ({ interview, close }: { interview: Interview | null; close: () => void }) => {
    const fullScreen = useMediaQuery(useTheme().breakpoints.down('sm'))
    if (!interview) return null

    const facts: [string, string][] = [
        ['Date', `${formatDate(interview.date)}${interview.time ? `, ${interview.time}` : ''}`],
        ['Company', interview.companyType],
        ['Field', interview.productType.join(', ')],
        ['Stage', interview.stage],
        ['Method', interview.method],
        ['Location', interview.location],
        ['Duration', interview.duration ? `${interview.duration} min` : '—'],
        ['Interviewer', interview.interviewer],
    ]

    return (
        <Dialog open onClose={close} fullScreen={fullScreen} maxWidth='md' fullWidth aria-labelledby='interview-title'>
            <DialogTitle id='interview-title' sx={{ pr: 7 }}>
                <Stack direction='row' alignItems='center' gap={1.5} flexWrap='wrap'>
                    {interview.position}
                    <Chip label={interview.status} color={getStatusColor(interview.status)} size='small' sx={{ textTransform: 'capitalize' }} />
                    <Box display='flex'>{interview.productType.map(p => <IconWithToolTip key={p} type={p} />)}</Box>
                </Stack>
            </DialogTitle>
            <IconButton aria-label='Close' onClick={close} sx={{ position: 'absolute', right: 12, top: 12 }}>
                <Close />
            </IconButton>
            <DialogContent dividers>
                <Box component='dl' sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 2fr', sm: 'repeat(4, auto)' }, gap: 1, m: 0 }}>
                    {facts.map(([label, value]) => (
                        <Box key={label} sx={{ display: 'contents' }}>
                            <Typography component='dt' variant='body2' color='text.secondary'>{label}</Typography>
                            <Typography component='dd' variant='body2' sx={{ m: 0 }}>{value}</Typography>
                        </Box>
                    ))}
                </Box>
                <Typography variant='h6' component='h3' sx={{ mt: 3 }}>Summary</Typography>
                <SafeHtml html={interview.summary} sx={{ typography: 'body1', lineHeight: 1.7, '& p': { my: 0.5 } }} />
            </DialogContent>
        </Dialog>
    )
}
