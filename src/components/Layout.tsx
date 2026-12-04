import { Alert, Box, Container, CssBaseline, ThemeProvider } from '@mui/material'
import { Suspense, useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { useThemeContext } from '../context/ThemeContext'
import { trackPageView } from '../lib/analytics'
import ConsentBanner from './common/ConsentBanner'
import Navigation from './Navigation'
import ContactLinks from './navigation/ContactLinks'

const Layout = () => {
    const { theme } = useThemeContext()
    const { pathname } = useLocation()
    const mainRef = useRef<HTMLElement>(null)

    // SPA navigation: report the page view and move focus to the new content for screen-reader users.
    useEffect(() => {
        window.scrollTo(0, 0)
        const timer = window.setTimeout(() => trackPageView(pathname, document.title), 0)
        mainRef.current?.focus({ preventScroll: true })
        return () => window.clearTimeout(timer)
    }, [pathname])

    return (
        <ThemeProvider theme={theme}>
            <CssBaseline enableColorScheme />
            <Box
                component='a'
                href='#main'
                sx={{
                    position: 'absolute', left: 8, top: -48, zIndex: 2000, px: 2, py: 1, borderRadius: 1,
                    bgcolor: 'primary.main', color: 'primary.contrastText', '&:focus': { top: 8 },
                }}
            >
                Skip to content
            </Box>
            <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
                <Navigation />
                <Container component='main' id='main' ref={mainRef} tabIndex={-1} maxWidth='lg'
                    sx={{ py: { xs: 3, md: 5 }, flexGrow: 1, outline: 'none' }}>
                    <Alert severity='warning' variant='outlined' sx={{ mb: { xs: 3, md: 4 } }}>
                        This blog is outdated: it is no longer updated, and some of the data is missing.
                    </Alert>
                    <Suspense fallback={<Box display='grid' minHeight='50vh' sx={{ placeItems: 'center' }} role='status'>Loading…</Box>}>
                        <Outlet />
                    </Suspense>
                </Container>
                <ContactLinks />
                <ConsentBanner />
            </Box>
        </ThemeProvider>
    )
}

export default Layout
