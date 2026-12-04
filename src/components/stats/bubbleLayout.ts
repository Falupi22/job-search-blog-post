import { Datum } from '../../data/stats'

export interface Bubble extends Datum { x: number; y: number; r: number }

const SCALE = 34 // radius of a bubble worth 1; area grows with the value
const GAP = 3

/** Packs circles around the centre: each one, biggest first, takes the first free spot on a spiral. Same input, same picture. */
export const packBubbles = (data: Datum[]): Bubble[] => {
    const placed: Bubble[] = []
    for (const d of [...data].sort((a, b) => b.value - a.value)) {
        const r = SCALE * Math.sqrt(d.value)
        for (let t = 0; ; t += 0.05) {
            const x = 1.6 * t * Math.cos(t), y = t * Math.sin(t) // a wide spiral suits a wide card
            if (placed.every(p => Math.hypot(p.x - x, p.y - y) >= p.r + r + GAP)) {
                placed.push({ ...d, x, y, r })
                break
            }
        }
    }
    return placed
}
