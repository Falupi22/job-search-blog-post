import { Box, Chip, Tooltip } from '@mui/material'

/** Development only: shows whether the page renders live Firebase data or the bundled snapshot (and why). */
const DataSourceBadge = ({
    live,
    error,
}: {
    live: boolean
    error: Error | null
}) => (
    <Box component='aside' aria-label='Data source (development only)'>
        <Tooltip
            title={
                live
                    ? 'Data comes from Firebase'
                    : `Bundled data/data.json. ${error?.message ?? 'Waiting for Firebase…'}`
            }
        >
            <Chip
                size='small'
                label={live ? 'Live data' : 'Bundled data'}
                color={live ? 'success' : 'warning'}
                sx={{ position: 'fixed', left: 8, bottom: 8, zIndex: 2000 }}
            />
        </Tooltip>
    </Box>
)

export default DataSourceBadge
