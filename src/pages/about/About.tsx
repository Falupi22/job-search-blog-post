import { Avatar, Box, Grid, Paper, Typography } from '@mui/material'
import ReactMarkdown from 'react-markdown'
import rehypeRaw from 'rehype-raw'
import rehypeSanitize from 'rehype-sanitize'
import remarkGfm from 'remark-gfm'
import Seo from '../../components/common/Seo'
import { SITE_URL } from '../../lib/site'
import { AboutInfo } from '../../types'

const About = ({ name, caption, body }: AboutInfo) => (
    <>
        <Seo
            title='About'
            type='profile'
            description={`${name}: ${caption}. My story, skills and goals.`}
            image='/images/image.png'
            jsonLd={{ '@context': 'https://schema.org', '@type': 'Person', name, jobTitle: caption, url: SITE_URL || undefined,
                sameAs: ['https://github.com/falupi22', 'https://www.linkedin.com/in/tal-frumkin-402aa026a'] }}
        />
        <Typography variant='h3' component='h1' fontWeight={800} gutterBottom>About me</Typography>
        <Grid container spacing={4}>
            <Grid item xs={12} md={4}>
                <Paper variant='outlined' sx={{ p: 3, textAlign: 'center', position: { md: 'sticky' }, top: { md: 96 } }}>
                    <Avatar src='/images/image.png' alt={`Portrait of ${name}`} sx={{ width: 180, height: 180, mx: 'auto', mb: 2 }} />
                    <Typography variant='h6' component='p'>{name}</Typography>
                    <Typography variant='body2' color='text.secondary'>{caption}</Typography>
                </Paper>
            </Grid>
            <Grid item xs={12} md={8}>
                <Paper variant='outlined'>
                    {/* raw HTML is allowed in the markdown, then sanitized (rehype-sanitize runs after rehype-raw) */}
                    <Box sx={{ p: { xs: 3, md: 5 }, color: 'text.primary', '& :is(h1,h2,h3,h4,p,li,strong)': { color: 'inherit' } }}
                        className='prose max-w-none dark:prose-invert'>
                        <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw, rehypeSanitize]}>
                            {body}
                        </ReactMarkdown>
                    </Box>
                </Paper>
            </Grid>
        </Grid>
    </>
)

export default About
