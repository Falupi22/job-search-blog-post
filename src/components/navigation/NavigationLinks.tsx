import { Button } from '@mui/material'
import { Link, useLocation } from 'react-router-dom'
import { navigationLinks } from '../../config/navigation'

// eslint-disable-next-line react-refresh/only-export-components
export const isActive = (path: string, pathname: string) =>
    path === '/' ? pathname === '/' : pathname === path || pathname.startsWith(`${path}/`)

export const NavigationLinks = () => {
    const { pathname } = useLocation()
    return (
        <>
            {navigationLinks.map(({ path, label }) => {
                const active = isActive(path, pathname)
                return (
                    <Button key={path} component={Link} to={path} color={active ? 'primary' : 'inherit'}
                        aria-current={active ? 'page' : undefined} sx={{ fontWeight: active ? 700 : 500 }}>
                        {label}
                    </Button>
                )
            })}
        </>
    )
}

export default NavigationLinks
