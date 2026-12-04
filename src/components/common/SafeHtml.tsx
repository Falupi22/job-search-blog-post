import { Box, BoxProps } from '@mui/material'
import { useMemo } from 'react'
import { sanitizeHtml } from '../../lib/security'

/** The only place HTML from data is rendered, and it is always sanitized first. */
const SafeHtml = ({ html, ...props }: { html: string } & BoxProps) => {
    const clean = useMemo(() => sanitizeHtml(html), [html])
    return <Box {...props} dangerouslySetInnerHTML={{ __html: clean }} />
}

export default SafeHtml
