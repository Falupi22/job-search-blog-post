import {
    Box, Chip, InputAdornment, Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
    TextField, ToggleButton, ToggleButtonGroup, Typography,
} from '@mui/material'
import { Search } from '@mui/icons-material'
import { useMemo, useState } from 'react'
import Seo from '../../components/common/Seo'
import { formatDate } from '../../data/normalize'
import { Interview, Status } from '../../types'
import { InterviewDialog } from './InterviewDialog'
import { getStatusColor } from './StatusColor'

type Filter = Status | 'all'

const InterviewList = ({ interviews }: { interviews: Interview[] }) => {
    const [selected, setSelected] = useState<Interview | null>(null)
    const [filter, setFilter] = useState<Filter>('all')
    const [query, setQuery] = useState('')

    const visible = useMemo(() => {
        const q = query.trim().toLowerCase()
        return interviews
            .filter(i => filter === 'all' || i.status === filter)
            .filter(i => !q || [i.position, i.companyType, i.stage, i.method, i.notes, i.location, ...i.productType]
                .some(field => field.toLowerCase().includes(q)))
            .sort((a, b) => b.date.localeCompare(a.date))
    }, [interviews, filter, query])

    const open = (interview: Interview) => setSelected(interview)

    return (
        <>
            <Seo title='Interviews' description={`Notes from ${interviews.length} real tech job interviews: stages, formats, outcomes and lessons learned.`} />
            <Typography variant='h3' component='h1' fontWeight={800} gutterBottom>Interview history</Typography>
            <Typography variant='body1' color='text.secondary' sx={{ mb: 3 }}>
                Select an interview to read its full summary.
            </Typography>

            <Stack direction={{ xs: 'column', sm: 'row' }} gap={2} sx={{ mb: 2 }} alignItems={{ sm: 'center' }}>
                <TextField
                    size='small' label='Search' value={query} onChange={e => setQuery(e.target.value)}
                    InputProps={{ startAdornment: <InputAdornment position='start'><Search fontSize='small' /></InputAdornment> }}
                    sx={{ minWidth: 240 }}
                />
                <ToggleButtonGroup size='small' exclusive value={filter} onChange={(_, v) => v && setFilter(v)} aria-label='Filter by status'>
                    {(['all', Status.Passed, Status.Failed, Status.Mismatch] as Filter[]).map(f => (
                        <ToggleButton key={f} value={f} sx={{ textTransform: 'capitalize' }}>{f}</ToggleButton>
                    ))}
                </ToggleButtonGroup>
                <Typography variant='body2' color='text.secondary' role='status' sx={{ ml: { sm: 'auto' } }}>
                    {visible.length} of {interviews.length} interviews
                </Typography>
            </Stack>

            <TableContainer component={Paper} variant='outlined'>
                <Table aria-label='Interviews'>
                    <TableHead>
                        <TableRow>
                            <TableCell>Date</TableCell>
                            <TableCell>Position</TableCell>
                            <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>Company</TableCell>
                            <TableCell sx={{ display: { xs: 'none', sm: 'table-cell' } }}>Stage</TableCell>
                            <TableCell sx={{ display: { xs: 'none', lg: 'table-cell' } }}>Method</TableCell>
                            <TableCell>Status</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {visible.map(interview => (
                            <TableRow
                                key={interview.id}
                                hover
                                tabIndex={0}
                                aria-label={`${interview.position}, ${interview.stage}, ${formatDate(interview.date)}. Open details.`}
                                onClick={() => open(interview)}
                                onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), open(interview))}
                                sx={{ cursor: 'pointer', '&:focus-visible': { outline: 2, outlineColor: 'primary.main', outlineStyle: 'solid' } }}
                            >
                                <TableCell sx={{ whiteSpace: 'nowrap' }}>{formatDate(interview.date)}</TableCell>
                                <TableCell>{interview.position}</TableCell>
                                <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>
                                    {interview.companyType} · {interview.productType.join(', ')}
                                </TableCell>
                                <TableCell sx={{ display: { xs: 'none', sm: 'table-cell' } }}>{interview.stage}</TableCell>
                                <TableCell sx={{ display: { xs: 'none', lg: 'table-cell' } }}>{interview.method}</TableCell>
                                <TableCell>
                                    <Chip label={interview.status} color={getStatusColor(interview.status)} size='small' sx={{ textTransform: 'capitalize' }} />
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
                {visible.length === 0 && <Box p={4} textAlign='center'>No interviews match your filters.</Box>}
            </TableContainer>
            <InterviewDialog interview={selected} close={() => setSelected(null)} />
        </>
    )
}

export default InterviewList
