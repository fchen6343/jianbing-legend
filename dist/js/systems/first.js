import { Game } from './game.js';
// The counter on the title is a real first order. It shares the same pan,
// stock and gesture rules with service. No clock runs while reading the menu.
export function offerFirstPan(profile) {
    return profile.days === 1 && profile.story.step === 1 && profile.story.served === 0 &&
        !profile.rotorOn && profile.panCount === 1;
}
export const firstView = { x: 340, y: 360, w: 600, h: 284 };
export function firstPoint(u, v) {
    const x = u * firstView.w + firstView.x, y = v * firstView.h + firstView.y;
    const r = Math.hypot((x - 640) / 205, (y - 505) / 94);
    if (!Number.isFinite(r) || r > 1.4)
        return null;
    // A thumb may follow the outside edge of the iron. Keep its real angle.
    const k = Math.max(1, r / .94);
    return { x: 640 + (x - 640) / k, y: 505 + (y - 505) / k };
}
export class FirstPan {
    constructor(profile) {
        this.last = null;
        this.claimed = false;
        this.held = false;
        this.order = Game.openStall(profile);
        this.order.addFood('batter');
    }
    get pan() { return this.order.cooking; }
    get ready() { return this.pan.spread === 1; }
    down(point) {
        if (this.claimed || this.held)
            return false;
        this.held = true;
        this.pan.beginBrush(point.x, point.y);
        this.last = point;
        return true;
    }
    move(point) {
        if (!this.held || this.claimed || this.ready)
            return;
        if (!point || !this.last) {
            this.pan.endStroke();
            this.last = point;
            return;
        }
        const distance = Math.hypot(point.x - this.last.x, point.y - this.last.y);
        if (distance > 0)
            this.pan.drag(point.x, point.y, distance);
        this.last = point;
    }
    release() { this.held = false; this.last = null; this.pan.endStroke(); }
    take() {
        this.release();
        if (this.claimed || !this.pan.spread)
            return null;
        this.claimed = true;
        return this.order;
    }
}
