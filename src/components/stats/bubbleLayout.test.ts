import { describe, expect, it } from 'vitest'
import { packBubbles } from './bubbleLayout'

const data = [
    { name: 'A', value: 1 }, { name: 'B', value: 6 }, { name: 'C', value: 4 },
    { name: 'D', value: 1 }, { name: 'E', value: 2 }, { name: 'F', value: 1 },
]

describe('packBubbles', () => {
    it('gives every category one bubble, biggest first, with area proportional to the value', () => {
        const bubbles = packBubbles(data)
        expect(bubbles.map(b => b.name)).toEqual(['B', 'C', 'E', 'A', 'D', 'F'])
        const [big, , , small] = bubbles
        expect((big.r / small.r) ** 2).toBeCloseTo(6)
    })

    it('never lets two bubbles overlap', () => {
        const bubbles = packBubbles(data)
        for (const a of bubbles) for (const b of bubbles) {
            if (a !== b) expect(Math.hypot(a.x - b.x, a.y - b.y)).toBeGreaterThanOrEqual(a.r + b.r)
        }
    })

    it('draws the same picture every time', () => {
        expect(packBubbles(data)).toEqual(packBubbles(data))
    })
})
