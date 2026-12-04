import { Box, Button, Typography } from '@mui/material'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'

const NotFound = ({ message = 'This page does not exist.' }: { message?: string }) => (
    <Box textAlign='center' py={10}>
        <Helmet>
            <title>Not found | Job Search Blog</title>
            <meta name='robots' content='noindex' />
        </Helmet>
        <Typography variant='h3' component='h1' fontWeight={800}>404</Typography>
        <Typography sx={{ my: 2 }}>{message}</Typography>
        <Button variant='contained' component={Link} to='/'>Back to the dashboard</Button>
    </Box>
)

export default NotFound
