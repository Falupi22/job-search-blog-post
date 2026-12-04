import { Stack, Typography } from '@mui/material'
import Seo from '../../components/common/Seo'
import { BlogPost as BlogPostType } from '../../types'
import BlogPost from './BlogPost'

const Blog = ({ blogPosts }: { blogPosts: BlogPostType[] }) => (
    <>
        <Seo title='Blog' description='Stories and lessons from a long job search: interviews, career breaks, documentation and coming home.' />
        <Typography variant='h3' component='h1' fontWeight={800} gutterBottom>Blog</Typography>
        <Typography variant='body1' color='text.secondary'>Sharing my experiences and insights from my journey.</Typography>
        <Typography variant='body2' color='text.secondary' sx={{ mb: 4 }}>
            Dates show the time each post talks about, not when it was published.
        </Typography>
        <Stack component='ol' spacing={2} sx={{ listStyle: 'none', p: 0, m: 0 }}>
            {blogPosts.map(post => (
                <li key={post.id}>
                    <BlogPost post={post} />
                </li>
            ))}
        </Stack>
    </>
)

export default Blog
