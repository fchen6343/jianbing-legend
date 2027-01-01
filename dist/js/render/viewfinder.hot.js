import { FlipReturn } from '../ui.hot.js';
import { inFrame } from '../systems/route.js';
export function focusState(g) {
    const c = g.target, p = g.cooking;
    if (!g.started || g.tutorial || g.rush || g.ended || g.paused || !c?.shot)
        return;
    if (p.doneness === 'charred' || p.doneness === 'scorched' || (c.shot === 'catch' && g.flipperActive))
        return 'past';
    if (inFrame(c, p))
        return 'caught';
    if (p.stage === 'empty' || p.stage === 'batter')
        return 'lineup';
    switch (c.shot) {
        case 'eggs':
        case 'sunrise': return p.stage === 'egg' ? 'ready' : 'past';
        case 'catch': return p.stage === 'egg' || p.stage === 'flipped' && p.flippedFor <= FlipReturn.windowSeconds ? 'ready' : 'past';
        case 'snap': return p.stage === 'egg' ? 'lineup' : (p.ingredients.crisp ?? 0) > 1 || p.stage !== 'flipped' ? 'past' : 'ready';
        case 'herbs': return p.stage === 'egg' || p.stage === 'flipped' ? 'ready' : 'past';
        case 'usual': return p.stage === 'bagged' || p.stage === 'folded' ? 'past' : g.matchesTicket ? 'ready' : 'lineup';
    }
}
export class Viewfinder {
    constructor() {
        this.negatives = new WeakMap();
        this.age = Infinity;
    }
    expose(pan, c, now) {
        if (!c.shot || this.negatives.get(pan)?.id === c.id)
            return;
        this.negatives.set(pan, { id: c.id, at: now });
        this.onClick?.();
    }
    tick(g, now) {
        this.state = g.target?.shot ? focusState(g) : undefined;
        this.age = Infinity;
        if (this.state !== 'caught' || !g.target)
            return;
        this.expose(g.cooking, g.target, now);
        this.age = now - this.negatives.get(g.cooking).at;
    }
    paint(c, reduced) {
        if (!this.state || this.state === 'past' || this.state === 'lineup')
            return;
        const locked = this.state === 'caught';
        if (locked && this.age > .8)
            return;
        const pulse = reduced || !locked ? 0 : Math.max(0, 1 - this.age / .43);
        const tuck = 10 * Math.sin(Math.PI * pulse), green = locked ? '#93ffba' : '#ffdb83';
        const dx = 218 - tuck, dy = 93 - tuck * .44;
        c.save();
        c.translate(640, 504);
        c.lineCap = 'round';
        c.globalAlpha = locked ? Math.min(1, Math.max(0, (.8 - this.age) / .32)) : .8;
        c.beginPath();
        for (const x of [-1, 1])
            for (const y of [-1, 1]) {
                c.moveTo(x * (dx - 28), y * dy);
                c.lineTo(x * (dx - 6), y * dy);
                c.quadraticCurveTo(x * dx, y * dy, x * dx, y * (dy - 6));
                c.lineTo(x * dx, y * (dy - 20));
            }
        c.strokeStyle = '#4c211aab';
        c.lineWidth = 9;
        c.stroke();
        c.strokeStyle = green;
        c.lineWidth = 4;
        c.stroke();
        if (pulse > 0) {
            c.globalAlpha *= pulse;
            for (let i = 0; i < 6; i++) {
                const a = i * Math.PI / 3, r = 20 + (1 - pulse) * 19;
                c.beginPath();
                c.moveTo(190 + r * Math.cos(a), -65 + r * Math.sin(a));
                c.lineTo(190 + (r + 14) * Math.cos(a), -65 + (r + 14) * Math.sin(a));
                c.lineWidth = 4;
                c.strokeStyle = '#fff1ab';
                c.stroke();
            }
        }
        c.restore();
    }
}
