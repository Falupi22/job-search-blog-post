import {
    Box, Button, Card, CardContent, Stack, Table, TableBody, TableCell, TableHead, TableRow, Typography,
} from '@mui/material'
import { ReactNode, useId, useState } from 'react'

interface ChartCardProps {
    title: string
    description?: string
    /** Rows for the accessible data-table view: [label, ...values] */
    table: { columns: string[]; rows: (string | number)[][] }
    height?: number
    children: ReactNode
}

/** Every chart has a title, a one-line takeaway, and a data-table alternative for screen readers and keyboard users. */
const ChartCard = ({ title, description, table, height = 320, children }: ChartCardProps) => {
    const [showTable, setShowTable] = useState(false)
    const titleId = useId()

    return (
        <Card component='section' aria-labelledby={titleId} variant='outlined' sx={{ height: '100%' }}>
            <CardContent>
                <Stack direction='row' justifyContent='space-between' alignItems='flex-start' gap={1}>
                    <Box>
                        <Typography id={titleId} variant='h6' component='h3'>{title}</Typography>
                        {description && <Typography variant='body2' color='text.secondary'>{description}</Typography>}
                    </Box>
                    <Button size='small' onClick={() => setShowTable(s => !s)} aria-pressed={showTable} sx={{ flexShrink: 0 }}>
                        {showTable ? 'Show chart' : 'Show table'}
                    </Button>
                </Stack>
                {showTable ? (
                    <Box sx={{ mt: 2, maxHeight: height, overflow: 'auto' }}>
                        <Table size='small' aria-labelledby={titleId}>
                            <TableHead>
                                <TableRow>{table.columns.map(c => <TableCell key={c} sx={{ textTransform: 'capitalize' }}>{c}</TableCell>)}</TableRow>
                            </TableHead>
                            <TableBody>
                                {table.rows.map(row => (
                                    <TableRow key={String(row[0])}>
                                        {row.map((cell, i) => (
                                            <TableCell key={i} align={i ? 'right' : 'left'}>{cell}</TableCell>
                                        ))}
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </Box>
                ) : (
                    <Box sx={{ mt: 2, height }} role='img' aria-label={`${title}. ${description ?? ''} Use “Show table” for the numbers.`}>
                        {children}
                    </Box>
                )}
            </CardContent>
        </Card>
    )
}

export default ChartCard
