import { render } from '@testing-library/react'
import { expect, it } from 'vitest'
import SafeHtml from './SafeHtml'

it('never renders executable markup from data', () => {
    const { container } = render(<SafeHtml html={'<p>ok</p><img src=x onerror="window.pwned=1"><script>window.pwned=1</script>'} />)
    expect(container.querySelector('script, img')).toBeNull()
    expect(container.textContent).toBe('ok')
})
