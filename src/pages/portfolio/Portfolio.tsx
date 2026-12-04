import { Grid, Typography } from '@mui/material'
import Seo from '../../components/common/Seo'
import { Project } from '../../types'
import ProjectCard from './ProjectCard'

const Portfolio = ({ projects }: { projects: Project[] }) => (
    <>
        <Seo title='Portfolio' description='Projects I built during my job search: full-stack apps, browser extensions and tools.' />
        <Typography variant='h3' component='h1' fontWeight={800} gutterBottom>My projects</Typography>
        <Typography variant='body1' color='text.secondary' sx={{ mb: 4 }}>
            Some of the projects I&apos;ve worked on during my journey as a developer.
        </Typography>
        <Grid container spacing={3} component='ul' sx={{ listStyle: 'none', p: 0 }}>
            {projects.map(project => (
                <Grid item xs={12} sm={6} key={project.id} component='li'>
                    <ProjectCard project={project} />
                </Grid>
            ))}
        </Grid>
    </>
)

export default Portfolio
