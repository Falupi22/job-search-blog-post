import { ChipProps } from '@mui/material'
import { Status } from '../../types'

const colors: Record<Status, ChipProps['color']> = {
    [Status.Passed]: 'success',
    [Status.Failed]: 'error',
    [Status.Mismatch]: 'idle',
    [Status.Pending]: 'warning',
}

export const getStatusColor = (status: Status): ChipProps['color'] => colors[status] ?? 'default'
