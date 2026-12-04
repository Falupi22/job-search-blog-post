import { PaletteMode } from '@mui/material'
import { createTheme } from '@mui/material/styles'

declare module '@mui/material/styles' {
    interface Palette {
        idle: Palette['primary']
    }
    interface PaletteOptions {
        idle?: PaletteOptions['primary']
    }
}

declare module '@mui/material/Chip' {
    interface ChipPropsColorOverrides {
        idle: true
    }
}

export const getTheme = (mode: PaletteMode) => {
    const light = mode === 'light'
    const base = createTheme({
        palette: {
            mode,
            primary: { main: light ? '#1d5fd0' : '#6aa6ff' },
            secondary: { main: light ? '#c2185b' : '#f48fb1' },
            background: { default: light ? '#f6f7fb' : '#0f1218', paper: light ? '#ffffff' : '#171b23' },
            divider: light ? '#e3e6ee' : '#2a3040',
        },
        shape: { borderRadius: 12 },
        typography: {
            fontFamily: '"Outfit", system-ui, -apple-system, "Segoe UI", sans-serif',
            button: { textTransform: 'none', fontWeight: 600 },
        },
    })

    return createTheme(base, {
        palette: {
            idle: base.palette.augmentColor({ color: { main: light ? '#8a8676' : '#8f8b80' }, name: 'idle' }),
        },
        components: {
            MuiCard: { styleOverrides: { root: { borderRadius: 16 } } },
            MuiButtonBase: { defaultProps: { disableRipple: false } },
            MuiDialog: { styleOverrides: { paper: { borderRadius: 16 } } },
            MuiCssBaseline: {
                styleOverrides: {
                    ':focus-visible': { outline: `3px solid ${base.palette.primary.main}`, outlineOffset: 2 },
                    '@media (prefers-reduced-motion: reduce)': {
                        '*, *::before, *::after': { animationDuration: '0.01ms !important', transitionDuration: '0.01ms !important' },
                    },
                },
            },
        },
    })
}
