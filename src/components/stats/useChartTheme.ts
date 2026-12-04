import { useTheme } from '@mui/material'
import { chartColors } from '../../theme/chartColors'

export const useChartTheme = () => {
    const theme = useTheme()
    const colors = chartColors(theme.palette.mode)
    return {
        ...colors,
        surface: theme.palette.background.paper,
        tick: { fill: colors.axis, fontSize: 12 },
        tooltip: {
            contentStyle: {
                background: theme.palette.background.paper,
                border: `1px solid ${theme.palette.divider}`,
                borderRadius: 8,
                color: theme.palette.text.primary,
            },
            labelStyle: { color: theme.palette.text.primary, fontWeight: 600 },
            itemStyle: { color: theme.palette.text.primary },
            cursor: { fill: theme.palette.action.hover },
        },
    }
}

/** Black or white, whichever reads better on the fill (WCAG relative luminance). */
export const inkOn = (hex: string) => {
    const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(v => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
    const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b
    return (lum + 0.05) / 0.05 > 1.05 / (lum + 0.05) ? '#111827' : '#ffffff'
}
