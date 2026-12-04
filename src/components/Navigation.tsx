import { Menu as MenuIcon } from '@mui/icons-material'
import { AppBar, Box, Container, Drawer, IconButton, List, ListItemButton, ListItemText, Toolbar, Typography } from '@mui/material'
import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { navigationLinks } from '../config/navigation'
import NavigationLinks, { isActive } from './navigation/NavigationLinks'
import ThemeControls from './navigation/ThemeControls'

export const Navigation = () => {
    const [open, setOpen] = useState(false)
    const { pathname } = useLocation()

    return (
        <AppBar position='sticky' color='inherit' elevation={0}
            sx={{ borderBottom: 1, borderColor: 'divider', backdropFilter: 'blur(8px)', bgcolor: 'background.paper' }}>
            <Container maxWidth='lg'>
                <Toolbar disableGutters component='nav' aria-label='Main'>
                    <Typography component={Link} to='/' variant='h6' fontWeight={800}
                        sx={{ flexGrow: 1, color: 'inherit', textDecoration: 'none' }}>
                        Job Search Blog
                    </Typography>
                    <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 0.5, alignItems: 'center' }}>
                        <NavigationLinks />
                    </Box>
                    <ThemeControls />
                    <IconButton
                        aria-label='Open menu'
                        aria-controls='mobile-menu'
                        aria-expanded={open}
                        onClick={() => setOpen(true)}
                        sx={{ display: { md: 'none' } }}
                    >
                        <MenuIcon />
                    </IconButton>
                </Toolbar>
            </Container>
            <Drawer id='mobile-menu' anchor='right' open={open} onClose={() => setOpen(false)}>
                <List sx={{ width: 240 }} aria-label='Main'>
                    {navigationLinks.map(({ path, label }) => (
                        <ListItemButton key={path} component={Link} to={path} onClick={() => setOpen(false)}
                            selected={isActive(path, pathname)} aria-current={isActive(path, pathname) ? 'page' : undefined}>
                            <ListItemText primary={label} />
                        </ListItemButton>
                    ))}
                </List>
            </Drawer>
        </AppBar>
    )
}

export default Navigation
