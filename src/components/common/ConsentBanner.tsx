import { Box, Button, Link, Paper, Stack, Typography } from '@mui/material'
import { useState } from 'react'
import { getConsent, measurementId, setConsent } from '../../lib/analytics'

/** Asks before any analytics cookie is set. "Cookie settings" reopens it so consent can be withdrawn. */
const ConsentBanner = () => {
    const [open, setOpen] = useState(() => Boolean(measurementId()) && getConsent() === null)
    if (!measurementId()) return null

    const choose = (consent: 'granted' | 'denied') => {
        setConsent(consent)
        setOpen(false)
    }

    return (
        <>
            <Box textAlign='center' pb={2}>
                <Button size='small' color='inherit' onClick={() => setOpen(true)} sx={{ opacity: 0.8 }}>Cookie settings</Button>
            </Box>
            {open && (
                <Paper role='region' aria-label='Cookie consent' elevation={8}
                    sx={{ position: 'fixed', zIndex: 1400, p: 2, borderRadius: 3, bottom: { xs: 8, sm: 16 }, right: { xs: 8, sm: 16 }, left: { xs: 8, sm: 'auto' }, maxWidth: { sm: 420 } }}>
                    <Typography variant='body2'>
                        May this site use Google Analytics cookies to see which pages are read? No personal details are collected.{' '}
                        <Link href='https://policies.google.com/technologies/partner-sites' target='_blank' rel='noopener noreferrer'>Learn more</Link>
                    </Typography>
                    <Stack direction='row' spacing={1} justifyContent='flex-end' mt={1.5}>
                        <Button size='small' variant='outlined' onClick={() => choose('denied')}>Decline</Button>
                        <Button size='small' variant='contained' onClick={() => choose('granted')}>Accept</Button>
                    </Stack>
                </Paper>
            )}
        </>
    )
}

export default ConsentBanner
