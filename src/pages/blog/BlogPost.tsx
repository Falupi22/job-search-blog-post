import { Box, Card, CardActionArea, CardContent, Chip, Typography } from '@mui/material'
import { Link } from 'react-router-dom'
import { formatDate } from '../../data/normalize'
import { excerpt, safeUrl } from '../../lib/security'
import { BlogPost as BlogPostType } from '../../types'

const BlogPost = ({ post }: { post: BlogPostType }) => (
    <Card variant='outlined' component='article'>
        <CardActionArea component={Link} to={`/blog/${encodeURIComponent(post.id)}`}
            sx={{ display: 'flex', alignItems: 'stretch', justifyContent: 'flex-start', flexDirection: { xs: 'column', sm: 'row' } }}>
            {post.imageSrc && (
                <Box component='img' src={safeUrl(post.imageSrc)} alt='' loading='lazy'
                    sx={{ width: { xs: '100%', sm: 220 }, height: { xs: 160, sm: 'auto' }, objectFit: 'cover', flexShrink: 0 }} />
            )}
            <CardContent>
                <Typography variant='h5' component='h2' fontWeight={700} gutterBottom>{post.title}</Typography>
                <Typography variant='caption' color='text.secondary' component='time' dateTime={post.date} display='block' gutterBottom>
                    {formatDate(post.date)}
                </Typography>
                <Typography variant='body1' color='text.secondary' paragraph>{excerpt(post.content)}</Typography>
                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                    {post.tags.map(tag => <Chip key={tag} label={tag} size='small' />)}
                </Box>
            </CardContent>
        </CardActionArea>
    </Card>
)

export default BlogPost
