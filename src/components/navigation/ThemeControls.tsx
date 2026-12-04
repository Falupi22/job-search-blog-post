import { IconButton, Tooltip } from '@mui/material'
import { Moon, Sun } from 'lucide-react'
import { useThemeContext } from '../../context/ThemeContext'

export const ThemeControls = () => {
    const { toggleMode, mode } = useThemeContext()
    const label = mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'

    return (
        <Tooltip title={label}>
            <IconButton color='inherit' onClick={toggleMode} aria-label={label}>
                {mode === 'dark' ? <Sun size={20} aria-hidden /> : <Moon size={20} aria-hidden />}
            </IconButton>
        </Tooltip>
    )
}

export default ThemeControls
