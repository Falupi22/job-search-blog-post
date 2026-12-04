import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import axe from 'axe-core'
import App from './App'
import localData from '../data/data.json'

// Tests use the bundled snapshot unless a test sets live data (never the real database).
const live = vi.hoisted(() => ({ data: null as unknown }))
vi.mock('./firebase/useFirebase', () => ({
    default: () => ({ data: live.data, loading: false, error: live.data ? null : new Error('offline') }),
}))
afterEach(() => {
    live.data = null
})

const renderAt = (path: string) => {
    window.history.pushState({}, '', path)
    return render(<App />)
}

describe('App', () => {
    it('shows the dashboard from bundled data, never a maintenance page', async () => {
        renderAt('/')
        expect(await screen.findByRole('heading', { level: 1, name: /long, challenging journey/i }, { timeout: 15000 })).toBeInTheDocument()
        expect(screen.queryByText(/under maintenance/i)).toBeNull()
        expect(screen.getByRole('heading', { name: 'The funnel' })).toBeInTheDocument()
        expect(screen.getByRole('heading', { name: 'Interviews per month' })).toBeInTheDocument()
    })

    it('marks the current page in the navigation and has a skip link', async () => {
        renderAt('/blog')
        const nav = screen.getAllByRole('navigation', { name: 'Main' })[0]
        expect(within(nav).getByRole('link', { name: 'Blog' })).toHaveAttribute('aria-current', 'page')
        expect(screen.getByRole('link', { name: /skip to content/i })).toHaveAttribute('href', '#main')
    })

    it('every chart offers an accessible data table', async () => {
        const user = userEvent.setup()
        renderAt('/')
        const card = await screen.findByRole('region', { name: 'The funnel' }, { timeout: 15000 })
        await user.click(within(card).getByRole('button', { name: 'Show table' }))
        expect(within(card).getByRole('table')).toBeInTheDocument()
        expect(within(card).getByText('Applications sent')).toBeInTheDocument()
    })

    it('filters interviews and opens details with the keyboard', async () => {
        const user = userEvent.setup()
        renderAt('/interviews')
        const total = localData.interviews.length
        await screen.findByRole('heading', { name: 'Interview history' }, { timeout: 15000 })
        expect(screen.getByRole('status')).toHaveTextContent(`${total} of ${total}`)

        await user.click(screen.getByRole('button', { name: 'passed' }))
        const passed = localData.interviews.filter(i => i.status === 'passed').length
        expect(screen.getByRole('status')).toHaveTextContent(`${passed} of ${total}`)

        const firstRow = screen.getAllByRole('row')[1]
        firstRow.focus()
        await user.keyboard('{Enter}')
        expect(await screen.findByRole('dialog')).toBeInTheDocument()
        expect(screen.getByRole('heading', { name: 'Summary' })).toBeInTheDocument()
    })

    it('renders a blog post with working previous/next navigation and a 404 for unknown posts', async () => {
        renderAt('/blog/1')
        expect(await screen.findByRole('heading', { level: 1, name: 'A Different State Of Mind' }, { timeout: 15000 })).toBeInTheDocument()
        expect(screen.getByRole('link', { name: /next:/i })).toHaveAttribute('href', '/blog/2')
        expect(screen.queryByRole('link', { name: /previous:/i })).toBeNull()
    })

    it('shows a 404 for unknown routes', async () => {
        renderAt('/blog/999')
        expect(await screen.findByText(/does not exist/i, {}, { timeout: 15000 })).toBeInTheDocument()
    })

    // Automated WCAG checks (axe-core). Colour contrast needs real rendering, so it is checked in the browser instead.
    it.each([
        ['/', /long, challenging journey/i],
        ['/blog', /blog/i],
        ['/blog/1', 'A Different State Of Mind'],
        ['/interviews', 'Interview history'],
        ['/portfolio', 'My projects'],
        ['/about', /about/i],
    ])('%s has no automated accessibility violations', async (path, heading) => {
        renderAt(path)
        await screen.findByRole('heading', { level: 1, name: heading }, { timeout: 15000 })
        const { violations } = await axe.run(document.body, { rules: { 'color-contrast': { enabled: false } } })
        expect(violations.map(v => `${v.id}: ${v.nodes.map(n => n.target.join(' ')).join(', ')}`)).toEqual([])
    })

    it('uses live Firebase data when the database answers', async () => {
        const posts = localData.blogsPosts.map((p, i) => (i === 0 ? { ...p, title: 'Fresh from Firebase' } : p))
        live.data = { ...localData, blogsPosts: posts }
        renderAt('/blog/1')
        expect(await screen.findByRole('heading', { level: 1, name: 'Fresh from Firebase' }, { timeout: 15000 })).toBeInTheDocument()
    })

    it('states a data-driven insight about the interviews instead of a generic one', async () => {
        renderAt('/')
        expect(await screen.findByRole('heading', { name: '7 in 10 interviews were a recruiter or a technical round' }, { timeout: 15000 })).toBeInTheDocument()
        expect(screen.queryByText('Interviews are the main challenge')).not.toBeInTheDocument()
    })
})
