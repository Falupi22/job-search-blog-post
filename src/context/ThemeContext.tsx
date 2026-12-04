import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { PaletteMode } from '@mui/material'
import { getTheme } from '../theme'

interface ThemeContextType {
    mode: PaletteMode
    toggleMode: () => void
    theme: ReturnType<typeof getTheme>
}

const readStoredMode = (): PaletteMode | null => {
    const value = localStorage.getItem('themeMode')
    return value === 'light' || value === 'dark' ? value : null
}
const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

const getDefaultMode = (): PaletteMode => {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark'
    }
    return 'light'
}

interface ThemeProviderProps {
    children: React.ReactNode
}

export const ThemeProvider = ({
    children,
}: ThemeProviderProps) => {

    const [mode, setMode] = useState<PaletteMode>(() => readStoredMode() ?? getDefaultMode())
    const theme = useMemo(() => getTheme(mode), [mode])

    useEffect(() => {
        document.documentElement.dataset.mode = mode
        document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme.palette.background.paper)
    }, [mode, theme])

    const toggleMode = useCallback(() => {
        setMode(prev => {
            const newMode = prev === 'light' ? 'dark' : 'light'
            localStorage.setItem('themeMode', newMode)
            return newMode
        })
    }, [])

    const value = useMemo(() => ({ mode, toggleMode, theme }), [mode, toggleMode, theme])

    return (
        <ThemeContext.Provider value={value}>
            {children}
        </ThemeContext.Provider>
    )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useThemeContext = () => {
    const context = useContext(ThemeContext)
    if (!context)
        throw new Error('useThemeContext must be used within ThemeProvider')
    return context
}
