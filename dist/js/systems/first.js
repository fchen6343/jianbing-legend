import { Game } from './game.hot.js';
export function offerFirstPan(profile) {
    return profile.days === 1 && profile.story.step === 1 && profile.story.served === 0 &&
        !profile.rotorOn && profile.panCount === 1;
}
const traceSeenKey = 'jianbing-legend:first-trace-seen';
export class FirstTrace {
    constructor(profile, storage) {
        this.profile = profile;
        this.active = false;
        this.seen = false;
        this.dish = null;
        this.fade = 0;
        this.enabled = true;
        try {
            this.storage = storage();
            const read = (key) => this.storage.getItem(key);
            this.enabled = read('jianbing-legend:ghost-guide') !== 'false';
            if (read(traceSeenKey) === '1')
                profile.firstTraceSeen = true;
            this.active = offerFirstPan(profile) && !profile.firstTraceSeen &&
                read('jianbing-legend:progress') === null && read('jianbing-legend:progress:backup') === null;
        }
        catch {
            this.active = false;
        }
    }
    setEnabled(on) {
        this.enabled = on;
        try {
            this.storage?.setItem('jianbing-legend:ghost-guide', String(on));
        }
        catch { }
    }
    transfer(pan) { if (this.active && !this.fade)
        this.dish = pan; }
    retire() { this.active = false; this.dish = null; }
    opacity(p, dt, reduced = false) {
        if (!this.active)
            return 0;
        if (this.dish && this.dish !== p) {
            this.retire();
            return 0;
        }
        if (p.stage !== 'empty' && p.stage !== 'batter') {
            if (!this.seen || p.spread < 1 || p.stage !== 'egg' || reduced || !!p.heldEgg) {
                this.retire();
                return 0;
            }
            this.fade = Math.min(1, this.fade + Math.max(0, dt) / .36);
            if (this.fade >= 1)
                this.retire();
            return this.enabled ? 1 - this.fade * this.fade * (3 - 2 * this.fade) : 0;
        }
        if (!this.enabled || this.fade)
            return 0;
        if (!this.seen) {
            try {
                if (this.storage?.getItem(traceSeenKey) === '1') {
                    this.retire();
                    return 0;
                }
                this.storage?.setItem(traceSeenKey, '1');
            }
            catch { }
            this.profile.firstTraceSeen = true;
            this.seen = true;
            this.dish = p;
        }
        return 1;
    }
}
export const firstView = { x: 340, y: 360, w: 600, h: 284 };
export function firstPoint(u, v) {
    const x = u * firstView.w + firstView.x, y = v * firstView.h + firstView.y;
    return batterPoint(x, y);
}
export function batterPoint(x, y) {
    const r = Math.hypot((x - 640) / 205, (y - 505) / 94);
    if (!Number.isFinite(r) || r > 1.4)
        return null;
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
export function circleToPour(g) {
    return g.started && !g.paused && !g.ended && !g.tutorial && (!g.rush || g.rushLive) &&
        !g.profile.rotorOn && g.cooking.stage === 'empty' && !!g.target && g.inventory.stock.batter > 0;
}
function armPoint(p) {
    const sample = batterPoint(p.x, p.y);
    if (!sample)
        return null;
    const x = (p.x - 640) / 205, y = (p.y - 505) / 94;
    return Math.hypot(x, y) < .18 ? null : { ...sample, xn: x, yn: y };
}
function angleBetween(a, b) {
    return Math.atan2(a.xn * b.yn - a.yn * b.xn, a.xn * b.xn + a.yn * b.yn);
}
export class PourArc {
    constructor(g, start) {
        this.path = [];
        this.pan = g.cooking;
        this.guest = g.target;
        this.valid = circleToPour(g) && !!batterPoint(start.x, start.y);
        const anchor = armPoint(start);
        if (anchor)
            this.path.push(anchor);
    }
    get previewTurn() {
        if (!this.valid)
            return null;
        return this.path.length < 2 ? 0 : angleBetween(this.path[0], this.path[this.path.length - 1]);
    }
    advance(g, p) {
        if (!this.valid || this.pan !== g.cooking || this.guest !== g.target || !circleToPour(g) || !batterPoint(p.x, p.y)) {
            this.valid = false;
            return false;
        }
        const to = armPoint(p), path = this.path, last = path[path.length - 1];
        if (!to) {
            path.length = 0;
            return false;
        }
        if (!last || Math.abs(angleBetween(last, to)) > Math.PI / 2 + .001) {
            this.path = [to];
            return false;
        }
        if (Math.hypot(to.xn - last.xn, to.yn - last.yn) < .034)
            return false;
        path.push(to);
        if (path.length > 48)
            path.shift();
        const start = path[0], turn = angleBetween(start, to);
        if (path.length < 3 || Math.abs(turn) < .65)
            return false;
        const dx = to.xn - start.xn, dy = to.yn - start.yn, length = Math.hypot(dx, dy);
        const mx = (to.xn + start.xn) / 2, my = (to.yn + start.yn) / 2;
        if (Math.abs(mx * dx + my * dy) > .6 * length * Math.hypot(mx, my))
            return false;
        let bulge = 0, samples = 0, left = 0, right = 0, top = 0, bottom = 0, near = Infinity, far = 0;
        for (const q of path) {
            const r = Math.hypot(q.xn, q.yn);
            near = Math.min(near, r);
            far = Math.max(far, r);
            const x = q.xn - start.xn, y = q.yn - start.yn;
            left = Math.min(left, x);
            right = Math.max(right, x);
            top = Math.min(top, y);
            bottom = Math.max(bottom, y);
            const along = (x * dx + y * dy) / (length * length);
            if (along < .2 || along > .8)
                continue;
            bulge += x * dy - y * dx;
            samples++;
        }
        const radius = (Math.hypot(to.xn, to.yn) + Math.hypot(start.xn, start.yn)) / 2;
        if (!samples || Math.min(right - left, bottom - top) < Math.min(.24, radius / 2))
            return false;
        const bend = bulge * Math.sign(turn) / (length * samples);
        if (bend < Math.max(far - near < .05 ? .056 : .115, .07 * Math.abs(turn) * length))
            return false;
        this.valid = false;
        g.addFood('batter');
        if (this.pan.stage !== 'batter')
            return false;
        this.pan.beginBrush(start.x, start.y);
        for (let i = 1; i < path.length; i++) {
            const a = path[i - 1], b = path[i];
            this.pan.drag(b.x, b.y, Math.hypot(b.x - a.x, b.y - a.y));
        }
        return true;
    }
}
export function wantsHerbPair(g) {
    const p = g.cooking, r = g.target?.recipe;
    return g.started && !g.ended && !g.paused && !!r && !g.tutorial && !g.target?.noCilantro && !p.heldEgg &&
        (p.stage === 'egg' || p.stage === 'flipped') && !!r.scallion && !!r.cilantro &&
        !p.ingredients.scallion && !p.ingredients.cilantro &&
        g.inventory.stock.scallion > 0 && g.inventory.stock.cilantro > 0;
}
export function beginHerbSlide(g, id) {
    if (id !== 'scallion' && id !== 'cilantro')
        return null;
    const guest = g.target, pan = g.cooking, other = id === 'scallion' ? 'cilantro' : 'scallion';
    if (!guest)
        return null;
    const redirect = id === 'cilantro' && g.guidedOrder && guest.noCilantro && !!guest.recipe.scallion &&
        g.started && !g.ended && !g.paused && !pan.heldEgg && (pan.stage === 'egg' || pan.stage === 'flipped');
    if (!redirect && !wantsHerbPair(g))
        return null;
    let spent = false;
    return { other, redirect, finish() {
            if (spent)
                return false;
            spent = true;
            if (!g.started || g.ended || g.paused || g.cooking !== pan || g.target !== guest ||
                (!redirect && (guest.noCilantro || !pan.ingredients[id])) || !guest.recipe[other] || pan.ingredients[other])
                return false;
            g.addFood(other);
            if (!pan.ingredients[other])
                return false;
            if (!redirect)
                pan.herbPairFor = guest.id;
            return true;
        } };
}
