import { ArrowBack, ArrowForward } from '@mui/icons-material'
import { Box, Button, Chip, Stack, Typography } from '@mui/material'
import { Link, useParams } from 'react-router-dom'
import SafeHtml from '../../components/common/SafeHtml'
import Seo from '../../components/common/Seo'
import { SITE_URL } from '../../lib/site'
import { formatDate } from '../../data/normalize'
import { excerpt, safeUrl } from '../../lib/security'
import { BlogPost } from '../../types'
import NotFound from '../NotFound'

/** `posts` is newest-first. */
const BlogPage = ({ posts }: { posts: BlogPost[] }) => {
    const { id } = useParams<{ id: string }>()
    const index = posts.findIndex(p => p.id === id)
    const post = posts[index]
    if (!post) return <NotFound message='This blog post does not exist.' />

    const newer = posts[index - 1]
    const older = posts[index + 1]
    const image = safeUrl(post.imageSrc)

    return (
        <Box component='article' sx={{ maxWidth: 760, mx: 'auto' }}>
            <Seo
                title={post.title}
                description={excerpt(post.content, 155)}
                image={image}
                type='article'
                jsonLd={{
                    '@context': 'https://schema.org',
                    '@type': 'BlogPosting',
                    headline: post.title,
                    datePublished: post.date,
                    keywords: post.tags.join(', '),
                    image: image && `${SITE_URL}${image}`,
                    author: { '@type': 'Person', name: 'Tal Frumkin' },
                }}
            />
            <Button component={Link} to='/blog' startIcon={<ArrowBack />} sx={{ mb: 2 }}>All posts</Button>
            <Typography variant='h3' component='h1' fontWeight={800} sx={{ fontSize: { xs: '2rem', md: '2.8rem' } }}>
                {post.title}
            </Typography>
            <Typography variant='body2' color='text.secondary' component='time' dateTime={post.date} display='block' sx={{ mt: 1 }}>
                {formatDate(post.date)}
            </Typography>
            {image && (
                <Box component='figure' sx={{ m: 0, mt: 3 }}>
                    <Box component='img' src={image} alt={post.imageAlt ?? ''}
                        sx={{ width: '100%', maxHeight: 420, objectFit: 'cover', borderRadius: 4, display: 'block' }} />
                    {post.imageDesc && (
                        <Typography component='figcaption' variant='caption' color='text.secondary' sx={{ mt: 1, display: 'block' }}>
                            {post.imageDesc}
                        </Typography>
                    )}
                </Box>
            )}
            <SafeHtml html={post.content} sx={{ mt: 4, typography: 'body1', fontSize: '1.1rem', lineHeight: 1.8, '& a': { color: 'primary.main' } }} />
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mt: 3 }}>
                {post.tags.map(tag => <Chip key={tag} label={tag} size='small' />)}
            </Box>
            <Stack component='nav' aria-label='More posts' direction={{ xs: 'column', sm: 'row' }} justifyContent='space-between' gap={2} sx={{ mt: 6 }}>
                {older ? (
                    <Button component={Link} to={`/blog/${encodeURIComponent(older.id)}`} startIcon={<ArrowBack />} variant='outlined'>
                        Previous: {older.title}
                    </Button>
                ) : <span />}
                {newer && (
                    <Button component={Link} to={`/blog/${encodeURIComponent(newer.id)}`} endIcon={<ArrowForward />} variant='outlined'>
                        Next: {newer.title}
                    </Button>
                )}
            </Stack>
        </Box>
    )
}

export default BlogPage
