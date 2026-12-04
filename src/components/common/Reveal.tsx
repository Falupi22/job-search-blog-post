import { Box } from '@mui/material'
import { ReactNode } from 'react'
import { useInView } from 'react-intersection-observer'

/**
 * Fades content in when it scrolls into view. Opacity only: the content stays in the
 * accessibility tree and visible to crawlers, and reduced-motion users get no animation.
 */
const Reveal = ({ children }: { children: ReactNode }) => {
    const { ref, inView } = useInView({ triggerOnce: true, rootMargin: '0px 0px -10% 0px', fallbackInView: true })
    return (
        <Box
            ref={ref}
            sx={{
                opacity: inView ? 1 : 0,
                transform: inView ? 'none' : 'translateY(16px)',
                transition: 'opacity 700ms ease, transform 700ms ease',
                '@media (prefers-reduced-motion: reduce)': { opacity: 1, transform: 'none', transition: 'none' },
            }}
        >
            {children}
        </Box>
    )
}

export default Reveal
