import { PaletteMode } from '@mui/material'

/* Validated categorical palette (fixed slot order, CVD-checked); dark mode uses its own steps. */
const SLOTS = {
    light: ['#257de0', '#f47230', '#00b894', '#f2a600'],
    dark: ['#338ced', '#e76624', '#00a888', '#d28e05'],
}

/** Colour follows the entity, never its rank. */
const OUTCOME_SLOT: Record<string, number> = { passed: 0, failed: 1, mismatch: 2, pending: 3 }

export const chartColors = (mode: PaletteMode) => ({
    series: SLOTS[mode][0],
    slots: SLOTS[mode],
    outcome: (status: string) => SLOTS[mode][OUTCOME_SLOT[status] ?? 3],
    grid: mode === 'light' ? '#e5e7eb' : '#2f3542',
    axis: mode === 'light' ? '#4b5563' : '#a3a9b5',
})
