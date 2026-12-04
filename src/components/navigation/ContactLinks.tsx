import { Facebook, GitHub, LinkedIn } from '@mui/icons-material'
import { Box, IconButton, Typography } from '@mui/material'

const links = [
    { href: 'https://github.com/falupi22', label: 'GitHub', Icon: GitHub },
    { href: 'https://www.linkedin.com/in/tal-frumkin-402aa026a', label: 'LinkedIn', Icon: LinkedIn },
    { href: 'https://www.facebook.com/tfrumkin/', label: 'Facebook', Icon: Facebook },
]

const ContactLinks = () => (
    <Box component='footer' sx={{ borderTop: 1, borderColor: 'divider', py: 4, textAlign: 'center' }}>
        <Typography variant='body1' gutterBottom>Stay in touch!</Typography>
        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1 }}>
            {links.map(({ href, label, Icon }) => (
                <IconButton key={label} component='a' href={href} target='_blank' rel='noopener noreferrer'
                    aria-label={`${label} (opens in a new tab)`} size='large'>
                    <Icon fontSize='large' />
                </IconButton>
            ))}
        </Box>
    </Box>
)

export default ContactLinks
