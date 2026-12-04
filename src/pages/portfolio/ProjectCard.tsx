import { Box, Button, Card, CardActions, CardContent, CardMedia, Chip, Typography } from '@mui/material'
import { Github, Globe } from 'lucide-react'
import { safeUrl } from '../../lib/security'
import { Project } from '../../types'

const ProjectCard = ({ project }: { project: Project }) => {
    const github = safeUrl(project.githubUrl)
    const live = safeUrl(project.liveUrl)
    return (
        <Card variant='outlined' component='article' sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <CardMedia component='img' height='200' image={safeUrl(project.imageUrl)} alt='' loading='lazy' />
            <CardContent sx={{ flexGrow: 1 }}>
                <Typography variant='h5' component='h2' fontWeight={700} gutterBottom>{project.title}</Typography>
                <Typography variant='body2' color='text.secondary' paragraph>{project.description}</Typography>
                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                    {project.technologies.map(tech => <Chip key={tech} label={tech} size='small' />)}
                </Box>
            </CardContent>
            <CardActions>
                {github && (
                    <Button startIcon={<Github size={18} aria-hidden />} href={github} target='_blank' rel='noopener noreferrer'
                        aria-label={`${project.title} source code on GitHub (opens in a new tab)`}>
                        Code
                    </Button>
                )}
                {live && (
                    <Button startIcon={<Globe size={18} aria-hidden />} href={live} target='_blank' rel='noopener noreferrer'
                        aria-label={`${project.title} live demo (opens in a new tab)`}>
                        Live demo
                    </Button>
                )}
            </CardActions>
        </Card>
    )
}

export default ProjectCard
