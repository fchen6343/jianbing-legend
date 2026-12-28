import { ServiceRoster } from './roster.js';
import { freshProfile, patienceMultiplier, rewardService } from './progress.js';
import { RushRun, rushCall } from './rush.js';
import { Pace } from './pace.js';
import { OrderDeck } from './orders.js';
import { StoryShift, storyCount, openingRecipe } from './neighborhood.js';
import { regularPlan, regularTicket, recordRegular } from './regulars.js';
import { tickRotor } from './equipment.js';
import { ShiftLedger, checkCookingGoal } from './closing.js';
import { moveTip, priceOrder, streakStamp } from './receipt.js';
import { foodLabel, getLanguage } from '../i18n.js';
export const foods = [
    ['batter', '面糊', '#efcf84'], ['egg', '鸡蛋', '#ffca46'], ['scallion', '葱花', '#74a638'], ['cilantro', '香菜', '#397842'], ['sesame', '芝麻', '#f6dd9c'], ['sweet', '甜面酱', '#814127'], ['chili', '辣椒酱', '#ce472c'], ['crisp', '薄脆', '#e5a243'], ['ham', '火腿', '#d97d70'], ['pork', '里脊', '#b97945'], ['sausage', '烤肠', '#a94d30'], ['lettuce', '生菜', '#83ad43'], ['chicken', '鸡柳', '#dca154'], ['youtiao', '果子', '#dba751']
];
const ticketPrice = (recipe) => 8 + Object.values(recipe).reduce((sum, n) => sum + (n || 0), 0);
export function stockCapacity(id) { return id === 'egg' ? 12 : 8; }
export class Inventory {
    constructor(refillSeconds = 5, ledger) {
        this.refillSeconds = refillSeconds;
        this.ledger = ledger;
        this.stock = Object.fromEntries(foods.map(([id]) => [id, stockCapacity(id)]));
        this.refill = 0;
        this.refillFoods = [];
    }
    take(id, n = 1, source) {
        if (!Number.isInteger(n) || n < 1 || this.stock[id] < n)
            return false;
        this.stock[id] -= n;
        this.ledger?.take(id, n, source);
        // The boss tops up even the trays first used while the delivery was en route.
        if (this.refill && !this.refillFoods.includes(id))
            this.refillFoods.push(id);
        return true;
    }
    request() { if (this.refill || !foods.some(([id]) => this.stock[id] < stockCapacity(id)))
        return false; this.refillFoods = foods.filter(([id]) => this.stock[id] < stockCapacity(id)).map(([id]) => id); this.refill = this.refillSeconds; return true; }
    tick(dt) {
        if (this.delivery && (this.delivery.age += dt) >= 1)
            this.delivery = undefined;
        if (this.refill <= 0)
            return;
        this.refill = this.refill - dt < 1e-8 ? 0 : this.refill - dt;
        if (this.refill)
            return;
        const delivered = {};
        for (const [id] of foods) {
            const amount = stockCapacity(id) - this.stock[id];
            if (amount > 0)
                delivered[id] = amount;
            this.stock[id] = stockCapacity(id);
        }
        this.delivery = { units: delivered, age: 0 };
        this.ledger?.restock(delivered);
    }
}
// Work in the plane of the pancake. The renderer uses these exact footprints
// too, so the progress never depends on time spent rubbing one spot.
export const pancakeFace = { x: 640, y: 502, rx: 202, ry: 88 };
const faceRatio = pancakeFace.ry / pancakeFace.rx;
const rows = 8;
export const eggAreas = [{ x: 640, y: 502 }, ...Array.from({ length: rows }, (_, i) => {
        const n = (i + 1) * 6, r = (i + 1) / (rows + .22);
        return Array.from({ length: n }, (_, j) => {
            const angle = (j + (i % 2) * .5) / n * Math.PI * 2;
            return { x: 640 + Math.cos(angle) * 202 * r, y: 502 + Math.sin(angle) * 88 * r };
        });
    }).flat()];
// A surface is append-only. Until the measured area changes, the same gap
// remains the best hint. The key is local to one egg or one pan's sauce.
export const eggNeighbors = eggAreas.map(a => eggAreas.map((b, index) => {
    const distance = Math.hypot(b.x - a.x, (b.y - a.y) / faceRatio);
    return { index, distance };
}).filter(n => n.distance > 0 && n.distance < 36).sort((a, b) => a.distance - b.distance));
const gapCache = new WeakMap();
function coatingGap(covered, progress) {
    if (progress < .7 || progress >= 1)
        return null;
    const old = gapCache.get(covered);
    if (old?.progress === progress)
        return old.target;
    const seen = covered.slice();
    let largest = [];
    for (let i = 0; i < seen.length; i++) {
        if (seen[i])
            continue;
        const group = [i];
        seen[i] = true;
        for (const index of group) {
            for (const neighbor of eggNeighbors[index]) {
                if (seen[neighbor.index])
                    continue;
                seen[neighbor.index] = true;
                group.push(neighbor.index);
            }
        }
        if (group.length > largest.length)
            largest = group;
    }
    if (!largest.length)
        return null;
    // An arc's centroid can be on already-painted dough. Snap it to a real gap.
    let x = 0, y = 0;
    for (const i of largest) {
        x += eggAreas[i].x;
        y += eggAreas[i].y;
    }
    x /= largest.length;
    y /= largest.length;
    const distance = (i) => (eggAreas[i].x - x) ** 2 + ((eggAreas[i].y - y) / faceRatio) ** 2;
    const nearest = largest.reduce((a, b) => distance(a) <= distance(b) ? a : b);
    const target = { ...eggAreas[nearest] };
    gapCache.set(covered, { progress, target });
    return target;
}
// The raised rim fans the outer half of the coating out to the edge. Keep
// the inner side in contact with the same spot as the finger.
export function coatingStamp(x, y, kind) {
    const dx = x - 640, dy = y - 502, r = Math.hypot(dx, dy / faceRatio);
    const radius = kind === 'egg' ? 61 : kind === 'metered' ? 63 : 56;
    const fan = Math.max(0, Math.min(25, (r - 42) * .48, (206 - r - radius) * .5));
    const shift = r ? fan / r : 0;
    return { x: x + dx * shift, y: y + dy * shift, rx: radius + fan, ry: (radius + fan) * faceRatio };
}
function paintCoverage(covered, x, y, kind) {
    const stamp = coatingStamp(x, y, kind);
    let gaps = 0;
    for (let i = 0; i < eggAreas.length; i++) {
        if (covered[i])
            continue;
        const spot = eggAreas[i];
        if (((spot.x - stamp.x) / stamp.rx) ** 2 + ((spot.y - stamp.y) / stamp.ry) ** 2 <= 1)
            covered[i] = true;
        else
            gaps++;
    }
    return coatingProgress(covered, gaps);
}
function coatingProgress(covered, gaps) {
    // Let a thin seam flow closed; the painter fills only the remaining holes.
    if (gaps <= 5) {
        covered.fill(true);
        return 1;
    }
    return 1 - gaps / covered.length;
}
// A finger can be on the iron just beyond the dough. Project that short
// overshoot back to the edge. Going off the iron always ends the stroke.
function coatingPoint(x, y) {
    if (!Number.isFinite(x + y) || ((x - 640) / 205) ** 2 + ((y - 505) / 94) ** 2 > 1)
        return null;
    const r = Math.max(1, Math.hypot((x - 640) / 202, (y - 502) / 88));
    return { x: 640 + (x - 640) / r, y: 502 + (y - 502) / r };
}
export const swatAt = 3 - .42;
export const gripAt = 1.25;
export function theftReach(remaining) { return remaining < .8 ? Math.max(0, remaining / .8) : Math.min(1, (3 - remaining) / 1.1); }
const eggSettleTime = .28;
export const cookTimes = { ready: 4, scorch: 48, char: 78 };
const pressHeatRate = 3;
export class Cooking {
    get eggsTogether() { return this.mixedFor !== undefined && this.eggLayers.length === 2 && this.eggSpread === 1; }
    mixedEggsFor(id) { return this.eggsTogether && this.mixedFor === id; }
    constructor(meteredBrush = false, heavyPlate = false, brushLimit = 1, orderId) {
        this.meteredBrush = meteredBrush;
        this.heavyPlate = heavyPlate;
        this.brushLimit = brushLimit;
        this.orderId = orderId;
        this.herbPairFor = 0;
        this.snappedFor = 0;
        // A catch lives on this pancake and belongs to the guest at lift-off.
        this.caughtFor = 0;
        this.twoFreshEggs = false;
        this.flippedFor = 1;
        this.stage = 'empty';
        this.ingredients = {};
        this.underside = {};
        this.eggLayers = [];
        this.heldEgg = null;
        this.eggGrabX = null;
        this.eggLast = null;
        this.eggStrokeBreak = true;
        this.spread = 0;
        this.batterSectors = Array(16).fill(false);
        this.batterAngle = null;
        this.sauce = 0;
        this.strokes = [];
        this.brushTravel = 0;
        this.brushTail = [];
        this.sauceTravel = { sweet: 0, chili: 0 };
        // A saturated cell can still take a different glaze. Brushing never adds a portion.
        this.sauceVisits = new Map();
        this.brushRun = 0;
        // A quick swipe may begin and end before the yolk touches the dough. Keep
        // completed swipes separate so a second tap cannot overwrite the first.
        this.settlingStrokes = new Map();
        this.releasedStrokes = new Map();
        this.sauceCovered = eggAreas.map(() => false);
        this.brushTip = null;
        this.batterTrail = [];
        this.batterTip = null;
        this.heat = 0;
        this.foldTime = 0;
        this.foldProgress = 0;
        this.foldDragging = false;
        this.foldGrab = null;
        this.rotorAngle = 0;
        this.rotorDeploy = 0;
        // Visual hand position belongs to this pancake, including after release.
        this.foldGrip = 0;
        this.foldRevision = 0;
        this.rollingBack = false;
    }
    secondsUntilReady(pressing = false) {
        const rate = pressing && this.stage === 'folded' ? pressHeatRate : 1;
        return Math.max(0, cookTimes.ready - this.heat) / rate;
    }
    get scorchAt() { return cookTimes.scorch + (this.heavyPlate ? 20 : 0); }
    get charAt() { return cookTimes.char + (this.heavyPlate ? 25 : 0); }
    get doneness() { return this.heat < cookTimes.ready ? 'raw' : this.heat < this.scorchAt ? 'ready' : this.heat < this.charAt ? 'scorched' : 'charred'; }
    get brushReach() { return Math.max(100, (this.brushLimit - .08) * 1000); }
    get activeSauce() { return this.loadedSauce ?? (this.ingredients.sweet ? 'sweet' : this.ingredients.chili ? 'chili' : undefined); }
    saucePool(id) { return this.ingredients[id] ? Math.max(0, 1 - this.sauceTravel[id] / 310) : 0; }
    // Selecting an existing portion on the ticket reloads the brush without buying another scoop.
    selectSauce(id) {
        if (this.stage !== 'flipped' || !this.ingredients[id])
            return false;
        this.loadedSauce = id;
        this.brushTip = null;
        return true;
    }
    get browning() { return Math.min(1, this.heat / 12); }
    get charring() { return Math.max(0, Math.min(1, (this.heat - (this.scorchAt - 10)) / (this.charAt - this.scorchAt + 10))); }
    get eggSpread() { return this.eggLayers.length ? Math.min(...this.eggLayers.map(e => e.spread)) : 0; }
    get gapTarget() {
        if (this.stage === 'flipped' && this.activeSauce)
            return coatingGap(this.sauceCovered, this.sauce);
        if (this.stage !== 'egg' || this.heldEgg || !this.eggLayers.length)
            return null;
        const least = this.eggLayers.reduce((a, b) => a.spread <= b.spread ? a : b);
        return coatingGap(least.covered, least.spread);
    }
    add(id, inventory, autoFlip = false) {
        if (id === 'egg')
            return this.pickEgg(inventory);
        if (this.heldEgg)
            return '先打开手中的蛋，或再点蛋盘放回';
        if (id === 'batter') {
            if (this.stage !== 'empty')
                return '先完成或丢弃这一张';
        }
        else if (id === 'scallion' || id === 'sesame' || id === 'cilantro') {
            if (this.stage !== 'egg' && this.stage !== 'flipped')
                return '摊开饼后再撒料';
        }
        else if (this.stage !== 'flipped')
            return autoFlip ? '摊匀所有鸡蛋后自动翻面' : '先加鸡蛋，用铲子翻面';
        if ((this.ingredients[id] || 0) >= 5)
            return '每种最多五份';
        if (!inventory.take(id, 1, this))
            return '用完了，叫右侧老板补货';
        this.ingredients[id] = (this.ingredients[id] || 0) + 1;
        if (id === 'batter')
            this.stage = 'batter';
        if (id === 'sweet' || id === 'chili') {
            this.selectSauce(id);
            this.sauceTravel[id] = 0;
        }
        if (this.stage === 'egg')
            this.underside[id] = (this.underside[id] || 0) + 1;
        return `${foods.find(f => f[0] === id)[1]}，加好了`;
    }
    pickEgg(inventory) {
        if (this.heldEgg) {
            this.heldEgg = null;
            this.releaseEgg();
            return '鸡蛋已放回，没有消耗库存';
        }
        if (this.stage !== 'egg')
            return '先倒面糊，拖动刮板摊匀';
        if ((this.ingredients.egg || 0) >= 5)
            return '每种最多五份';
        if (inventory.stock.egg < 1)
            return '用完了，叫右侧老板补货';
        this.heldEgg = { phase: 'held', x: 640, y: 490, open: 0, side: 0 };
        this.finishStroke();
        return '拿好鸡蛋了，点饼面敲一下';
    }
    beginEgg(x, y) {
        const egg = this.heldEgg;
        if (!egg || !Number.isFinite(x) || !Number.isFinite(y))
            return false;
        if (egg.phase === 'held') {
            if (((x - 640) / 172) ** 2 + ((y - 502) / 72) ** 2 > 1)
                return false;
            egg.phase = 'cracked';
            egg.x = x;
            egg.y = y;
            egg.open = 0;
        }
        else if (Math.abs(x - egg.x) > 85 || Math.abs(y - (egg.y - 20)) > 65)
            return false;
        egg.recoil = undefined;
        egg.open = 0;
        egg.side = 0;
        this.eggGrabX = x;
        return true;
    }
    pullEgg(x, y, inventory) {
        const held = this.heldEgg;
        if (!held || held.phase !== 'cracked' || this.eggGrabX === null || !Number.isFinite(x) || !Number.isFinite(y) || Math.abs(y - held.y) > 85)
            return false;
        held.side = Math.sign(x - this.eggGrabX);
        held.open = Math.min(1, Math.abs(x - this.eggGrabX) / 42);
        if (held.open < 1)
            return false;
        // Stock and recipe change together only after a complete manual opening.
        if (!inventory.take('egg', 1, this)) {
            this.heldEgg = null;
            this.releaseEgg();
            return false;
        }
        const first = this.eggLayers[0];
        this.twoFreshEggs = this.eggLayers.length === 1 && !first.broken && !this.releasedStrokes.get(first)?.broken;
        this.ingredients.egg = (this.ingredients.egg || 0) + 1;
        this.underside.egg = (this.underside.egg || 0) + 1;
        this.eggLayers.push({ x: held.x, y: held.y, age: 0, spread: 0, broken: false, loaded: false, covered: eggAreas.map(() => false), strokes: [], painted: new Set() });
        this.heldEgg = null;
        this.releaseEgg();
        this.finishStroke();
        return true;
    }
    releaseEgg() {
        this.eggGrabX = null;
        const egg = this.heldEgg;
        if (egg && egg.open > 0) {
            // A partial pull springs shut visually, but is never carried into the next grab.
            egg.recoil = { from: egg.open, age: 0 };
            egg.open = 0;
        }
    }
    releaseStroke() {
        this.settlingStrokes.clear();
        this.brushTip = null;
        this.batterTip = null;
        this.eggStrokeBreak = true;
        this.eggLast = null;
        this.batterAngle = null;
        for (const egg of this.eggLayers)
            egg.loaded = false;
    }
    finishStroke() {
        for (const [egg, preview] of this.settlingStrokes) {
            const start = this.releasedStrokes.get(egg)?.strokes.length ?? 0;
            const first = preview.strokes[start];
            // Ignore taps and tiny wobbles. Measure the actual path away from the
            // first picked-up point, never a reported distance or the shell pull.
            if (!first || !preview.strokes.some((s, i) => i > start &&
                (s.x - first.x) ** 2 + ((s.y - first.y) / faceRatio) ** 2 >= 18 ** 2))
                continue;
            preview.loaded = false;
            this.releasedStrokes.set(egg, preview);
        }
        this.releaseStroke();
    }
    // Interrupted input, leaving the iron and switching pans cancel any
    // uncommitted motion. Only a normal pointer release uses finishStroke.
    endStroke() { this.releasedStrokes.clear(); this.releaseStroke(); }
    drag(x, y, distance) {
        if (this.heldEgg)
            return;
        if (this.stage === 'batter')
            this.spreadBatter(x, y, distance);
        else if (this.stage === 'egg' && this.ingredients.egg)
            this.spreadEgg(x, y, distance);
        else if (this.stage === 'flipped' && (this.ingredients.sweet || this.ingredients.chili))
            this.brushSauce(x, y, distance);
    }
    prepareFallingEggs() {
        this.settlingStrokes.clear();
        for (const egg of this.eggLayers) {
            if (egg.age >= eggSettleTime)
                continue;
            // The path may reach this yolk between pointer samples, including when
            // the stroke began on the other egg. Pickup still requires real contact.
            const source = this.releasedStrokes.get(egg) ?? egg;
            this.settlingStrokes.set(egg, { ...source, loaded: false, covered: source.covered.slice(),
                strokes: source.strokes.slice(), painted: new Set(source.painted) });
        }
    }
    beginBrush(x, y) {
        if (this.heldEgg)
            return;
        // Remember contact, but don't paint a tap. A fast finger may move several
        // sectors by the first pointermove, especially on the small title iron.
        if (this.stage === 'batter') {
            const dx = (x - 640) / 205, dy = (y - 505) / 94, r = Math.hypot(dx, dy);
            this.batterAngle = r >= .18 && r <= 1 ? Math.atan2(dy, dx) : null;
            return;
        }
        const point = coatingPoint(x, y);
        if (!point) {
            this.endStroke();
            return;
        }
        // The pointer can already be past the yolk by the first move event.
        if (this.stage === 'egg' && this.eggLayers.length) {
            this.eggLast = point;
            this.eggStrokeBreak = false;
            this.prepareFallingEggs();
        }
        if (this.stage === 'flipped') {
            this.brushRun++;
            this.brushTip = point;
        }
    }
    brushSauce(x, y, distance) {
        const sauce = this.activeSauce, point = coatingPoint(x, y);
        if (!sauce || !point || !Number.isFinite(distance)) {
            this.brushTip = null;
            return;
        }
        if (distance <= 0)
            return;
        const last = this.brushTip;
        if (!last) {
            this.brushRun++;
            this.brushTip = point;
            return;
        }
        const dx = point.x - last.x, dy = point.y - last.y, length = Math.hypot(dx, dy);
        if (length < 3)
            return;
        this.brushTip = point;
        const count = Math.ceil(length / 7), angle = Math.atan2(dy, dx);
        this.sauceTravel[sauce] += length;
        // A neighboring stroke of another color may cover a saturated cell.
        // Start tracking coats again on the first actual stroke of the new color.
        if (this.strokes.length && this.strokes[this.strokes.length - 1].sauce !== sauce)
            this.sauceVisits.clear();
        for (let i = 1; i <= count; i++) {
            const px = last.x + dx * i / count, py = last.y + dy * i / count;
            this.brushTravel += length / count;
            if (this.meteredBrush)
                this.brushTail.push({ x: px, y: py, angle, travel: this.brushTravel, sauce });
            const key = Math.floor((py - 410) / 7) * 64 + Math.floor((px - 435) / 8), top = this.sauceVisits.get(key);
            const lastCoat = top?.sauce === sauce ? top : undefined;
            if (lastCoat && (lastCoat.coats >= (this.meteredBrush ? 1 : 4) || this.brushTravel - lastCoat.travel < 32))
                continue;
            const coat = (lastCoat?.coats || 0) + 1, thin = this.meteredBrush;
            this.sauceVisits.set(key, { travel: this.brushTravel, coats: coat, sauce });
            const incomplete = this.sauce < 1;
            if (incomplete)
                this.sauce = paintCoverage(this.sauceCovered, px, py, thin ? 'metered' : 'free');
            this.strokes.push({ x: px, y: py, angle, thin, coat, run: this.brushRun, sauce, complete: incomplete && this.sauce === 1 });
        }
        if (this.meteredBrush)
            this.brushTail = this.brushTail.filter(mark => this.brushTravel - mark.travel < this.brushReach);
    }
    spreadEgg(x, y, distance) {
        const point = coatingPoint(x, y);
        // Both samples must be on this iron. Even a sparse event can cross its
        // entire diameter, but larger reported jumps cannot be an in-pan stroke.
        if (!point || !Number.isFinite(distance) || distance > 410) {
            this.endStroke();
            return;
        }
        if (distance <= 0)
            return;
        x = point.x;
        y = point.y;
        const last = this.eggStrokeBreak ? null : this.eggLast;
        const length = last ? Math.hypot(x - last.x, (y - last.y) / faceRatio) : 0;
        if (last && length < .5)
            return;
        const connected = !!last;
        const steps = connected ? Math.max(1, Math.ceil(length / 9)) : 1;
        if (!last)
            this.prepareFallingEggs();
        const finished = this.eggSpread === 1, joined = [];
        for (const layer of this.eggLayers) {
            const egg = layer.age >= eggSettleTime ? layer : connected ? this.settlingStrokes.get(layer) : undefined;
            if (!egg || egg.spread >= 1 && (!finished || layer !== this.eggLayers[this.eggLayers.length - 1]))
                continue;
            if (!connected)
                egg.loaded = false;
            let move = !connected || !egg.loaded;
            for (let n = connected && !egg.loaded ? 0 : 1; n <= steps; n++) {
                const px = connected ? last.x + (x - last.x) * n / steps : x, py = connected ? last.y + (y - last.y) * n / steps : y;
                const near = (ax, ay) => (px - ax) ** 2 + ((py - ay) / faceRatio) ** 2 < 42 ** 2;
                // After a yolk is broken the tool carries enough egg to restart in a
                // bare patch. An isolated sample after a lift still draws no bridge.
                if (!egg.loaded && (near(egg.x, egg.y) || egg.broken && connected)) {
                    // Attribute buffered strokes at pickup, not at a later settling tick.
                    if (!egg.broken)
                        egg.pickedFor = this.orderId?.() ?? 0;
                    egg.loaded = true;
                    egg.broken = true;
                    move = true;
                }
                if (!egg.loaded)
                    continue;
                // Store a stable, spatially bounded layer. Scrubbing a small patch can
                // never push the first stroke out of a length-limited history.
                const cell = Math.floor((py - 410) / 4) * 64 + Math.floor((px - 435) / 7);
                if (egg.painted.has(cell)) {
                    move = true;
                    continue;
                }
                egg.painted.add(cell);
                if (egg.spread < 1)
                    egg.spread = paintCoverage(egg.covered, px, py, 'egg');
                egg.strokes.push({ x: px, y: py, move });
                move = false;
            }
            if (egg === layer && egg.loaded && !finished)
                joined.push(egg);
        }
        if (joined.length > 1)
            this.mixEggs(joined);
        this.eggLast = { x, y };
        this.eggStrokeBreak = false;
    }
    mixEggs(joined) {
        // Two yolks picked up by the same sweep flow together. A completed
        // earlier egg cannot give a newly cracked egg its finished mask.
        // Capture the order once, on contact between two fresh yolks. Merely
        // finishing two independent masks or changing guests cannot earn it.
        if (this.twoFreshEggs && joined.length === 2 && this.mixedFor === undefined) {
            this.mixedFor = joined[0].pickedFor === joined[1].pickedFor ? joined[0].pickedFor ?? 0 : 0;
        }
        const covered = joined[0].covered;
        for (const egg of joined) {
            if (egg.covered === covered)
                continue;
            for (let i = 0; i < covered.length; i++)
                if (egg.covered[i])
                    covered[i] = true;
        }
        const spread = coatingProgress(covered, covered.reduce((sum, painted) => sum + Number(!painted), 0));
        for (const egg of joined) {
            egg.covered = covered;
            egg.spread = spread;
        }
    }
    spreadBatter(x, y, distance) {
        const dx = (x - 640) / 205, dy = (y - 505) / 94, r = Math.hypot(dx, dy);
        if (!Number.isFinite(r) || !Number.isFinite(distance) || distance <= 0 || r < .18 || r > 1) {
            this.batterAngle = null;
            this.batterTip = null;
            return;
        }
        const tip = this.batterTip;
        if (!tip || Math.hypot(x - tip.x, y - tip.y) > 3) {
            const vx = tip ? x - tip.x : -dy, vy = tip ? y - tip.y : dx * .45, len = Math.hypot(vx, vy) || 1;
            this.batterTrail.push({ x, y, dx: vx / len, dy: vy / len, time: this.heat, start: !tip });
            if (this.batterTrail.length > 48)
                this.batterTrail.shift();
            this.batterTip = { x, y };
        }
        const angle = Math.atan2(dy, dx);
        const mark = (a) => {
            const positive = (a + Math.PI * 2) % (Math.PI * 2);
            this.batterSectors[Math.floor(positive / (Math.PI * 2) * 16) % 16] = true;
        };
        mark(angle);
        if (this.batterAngle !== null) {
            const delta = angle - this.batterAngle, turn = Math.atan2(Math.sin(delta), Math.cos(delta));
            if (Math.abs(turn) <= Math.PI / 2 + .00001) {
                const steps = Math.ceil(Math.abs(turn) / (Math.PI / 32));
                for (let i = 0; i < steps; i++)
                    mark(this.batterAngle + turn * i / steps);
            }
        }
        this.batterAngle = angle;
        this.spread = this.batterSectors.filter(Boolean).length / 16;
        if (this.spread === 1)
            this.stage = 'egg';
    }
    canFlip(requiredEggs = 1, complete = false) {
        if (this.stage !== 'egg' || this.spread < 1 || this.heldEgg)
            return false;
        const count = this.ingredients.egg || 0;
        // A zero-egg ticket still needs a complete base. Any egg actually
        // cracked on it has to be spread before the pan can turn.
        return count === 0 ? requiredEggs === 0 : count >= requiredEggs && this.eggLayers.length === count &&
            this.eggLayers.every(egg => egg.broken && egg.spread >= (complete ? 1 : .65));
    }
    flip(requiredEggs = 1, complete = false) { if (!this.canFlip(requiredEggs, complete))
        return false; this.endStroke(); this.stage = 'flipped'; this.flippedFor = 0; return true; }
    canFold() { return this.stage === 'flipped' && !this.heldEgg; }
    fold() {
        if (!this.canFold())
            return false;
        this.foldGrip = 0;
        this.foldRevision++;
        this.stage = 'folding';
        this.rollingBack = false;
        this.foldProgress = 0;
        this.releaseFold();
        this.endStroke();
        return true;
    }
    beginFold(x, y) {
        if (this.foldDragging || !Number.isFinite(x) || !Number.isFinite(y))
            return false;
        const h = foldTarget;
        if (Math.abs(x - h.x) > h.w / 2 || Math.abs(y - h.y) > h.h / 2)
            return false;
        if (this.stage !== 'folding' && !this.fold())
            return false;
        this.foldGrip = Math.max(-1, Math.min(1, (x - foldTarget.x) / 92));
        this.rollingBack = false;
        this.foldDragging = true;
        this.foldGrab = { x, y };
        this.foldProgress = 0;
        return true;
    }
    pullFold(x, y) {
        if (this.stage !== 'folding' || !this.foldGrab || !Number.isFinite(x) || !Number.isFinite(y))
            return false;
        const up = this.foldGrab.y - y, across = Math.abs(x - this.foldGrab.x);
        this.foldProgress = across > 76 ? 0 : Math.max(0, Math.min(1, up / 92));
        if (this.foldProgress < 1)
            return false;
        this.stage = 'folded';
        this.foldTime = 0;
        this.releaseFold();
        return true;
    }
    releaseFold() {
        if (this.foldDragging && this.stage === 'folding')
            this.rollingBack = true;
        this.foldDragging = false;
        this.foldGrab = null;
    }
    undoFold() {
        if (this.stage !== 'folded' && this.stage !== 'folding')
            return false;
        this.foldProgress = 0;
        this.foldTime = 0;
        this.releaseFold();
        this.stage = 'flipped';
        this.flippedFor = 1;
        return true;
    }
    bag() { if (this.stage !== 'folded' || this.foldTime < .22)
        return false; this.stage = 'bagged'; this.foldTime = 0; return true; }
    tick(dt) {
        if (!Number.isFinite(dt) || dt <= 0)
            return;
        this.flippedFor += dt;
        const held = this.heldEgg;
        if (held?.recoil && (held.recoil.age += dt) >= .2)
            held.recoil = undefined;
        if (this.stage === 'folding' && this.rollingBack) {
            this.foldProgress = Math.max(0, this.foldProgress - dt * 5);
            if (!this.foldProgress) {
                this.rollingBack = false;
                this.stage = 'flipped';
                this.flippedFor = 1;
            }
        }
        for (const egg of this.eggLayers) {
            egg.age += dt;
            if (egg.age < eggSettleTime || (!this.settlingStrokes.size && !this.releasedStrokes.size))
                continue;
            const preview = this.settlingStrokes.get(egg) ?? this.releasedStrokes.get(egg);
            if (!preview)
                continue;
            this.settlingStrokes.delete(egg);
            this.releasedStrokes.delete(egg);
            // Commit once, whether the pointer is still held or has just lifted.
            if (preview.broken) {
                Object.assign(egg, preview, { age: egg.age });
                const joined = this.eggLayers.filter(other => other === egg || other.broken && other.spread < 1);
                if (joined.length > 1)
                    this.mixEggs(joined);
            }
        }
        if (this.stage !== 'empty' && this.stage !== 'bagged')
            this.heat += dt;
        if (this.stage === 'folded' || this.stage === 'bagged')
            this.foldTime += dt;
    }
}
// One drag folds the two wings and then the lower flap. The input stays on the lower edge.
export const foldTarget = { x: 640, y: 572, tx: 640, ty: 470, w: 252, h: 58 };
export function isPlain(recipe) {
    return !foods.some(([id]) => id !== 'batter' && recipe[id]);
}
function recipeFeedback(expected, actual) {
    const differences = foods.flatMap(([id]) => {
        const count = (expected[id] || 0) - (actual[id] || 0);
        return count ? [{ id, count }] : [];
    });
    const visible = differences.filter(({ id }) => id !== 'batter');
    const hints = (visible.length ? visible : differences).slice(0, 2).map(({ id, count }) => {
        const label = foodLabel(id);
        return getLanguage() === 'zh' ? `${count > 0 ? '少' : '多'}${Math.abs(count)}份${label}` : `${label} ×${Math.abs(count)} ${count > 0 ? 'missing' : 'extra'}`;
    });
    return hints.join(' · ');
}
export function customerComment(customer, actual, taste) {
    const zh = getLanguage() === 'zh', expected = customer.recipe;
    if (taste?.doneness === 'raw')
        return zh ? '饼心还是生的，这张我就不要了。' : 'The middle is raw. I can’t take this one.';
    if (taste?.doneness === 'charred')
        return zh ? '都糊透了，这张吃不了呀。' : 'This one is burnt through. I can’t eat it.';
    if (taste?.doneness === 'scorched')
        return zh ? '边烤糊了点，给我便宜些吧。' : 'The edges are burnt. How about a discount?';
    if (!expected.egg && actual.egg)
        return zh ? '我这份不加鸡蛋呀。' : 'I asked for no egg.';
    if (customer.noCilantro && actual.cilantro)
        return zh ? '我这份不要香菜呀。' : 'I asked for no cilantro.';
    if (expected.egg === 2 && actual.egg !== 2)
        return zh ? '我点的是两个蛋呀。' : 'I ordered two eggs.';
    const error = foods.find(([id]) => (actual[id] || 0) !== (expected[id] || 0));
    if (error) {
        const id = error[0], name = foodLabel(id), missing = (expected[id] || 0) - (actual[id] || 0);
        if (missing > 0)
            return zh ? `我的${name}还少${missing}份呢。` : `Mine is missing ${missing} × ${name}.`;
        return zh ? `我的${name}多放了${-missing}份呀。` : `Mine has ${-missing} extra serving(s) of ${name}.`;
    }
    if (isPlain(expected))
        return zh ? '就喜欢这股麦香！' : 'Just the way I like it. Toasty and simple!';
    if (!expected.egg)
        return zh ? '没加蛋，记得真清楚！' : 'You remembered to skip the egg!';
    if (expected.egg === 2)
        return zh ? '两个蛋，正好！' : 'Two eggs, just right!';
    if (customer.noCilantro)
        return zh ? '没放香菜，记得真清楚！' : 'You remembered, no cilantro!';
    const special = foods.find(([id]) => id !== 'batter' && id !== 'egg' && (expected[id] || 0) > 1);
    if (special) {
        const id = special[0];
        return zh ? `${expected[id]}份${foodLabel(id)}，齐了！` : `All ${expected[id]} portions of ${foodLabel(id)}!`;
    }
    if (expected.cilantro)
        return zh ? '这口香菜，我就爱这个味！' : 'Love that cilantro!';
    if (expected.crisp)
        return zh ? '一口咬到薄脆了，真香！' : 'There’s the crispy cracker!';
    const item = foods.find(([id]) => id !== 'batter' && id !== 'egg' && expected[id]);
    return item ? (zh ? `${foodLabel(item[0])}，就是我点的！` : `Yes, the ${foodLabel(item[0])} I ordered!`) : (zh ? '这张蛋饼正合我意！' : 'Just the egg pancake I wanted!');
}
// Only a real brush stroke counts. On a mixed order both colors must touch
// the pancake, but the player can split the area between them in any ratio.
export function missingBrush(p) {
    return ['sweet', 'chili'].find(id => p.ingredients[id] && !p.strokes.some(mark => mark.sauce === id));
}
export function craftResult(p, recipe) {
    const egg = recipe.egg ? p.eggSpread : null;
    const sauce = recipe.sweet || recipe.chili ? p.sauce : null;
    const allSauces = ['sweet', 'chili'].every(id => !recipe[id] ||
        ((p.ingredients[id] || 0) >= recipe[id] && p.strokes.some(mark => mark.sauce === id)));
    const full = (egg !== null || sauce !== null) && (egg === null || (egg === 1 && p.eggLayers.length >= recipe.egg)) &&
        (sauce === null || (sauce === 1 && allSauces));
    return { egg, sauce, full };
}
// A loose filling can be lifted before the pancake is sealed. Loose herbs,
// a cracked egg and a coat of sauce cannot be picked back out reliably.
const removableFillings = ['crisp', 'youtiao', 'ham', 'sausage', 'pork', 'chicken', 'lettuce'];
export class Game {
    get rushSpeed() { return this.rush?.speedBonus(this.orderTime) ?? 0; }
    static rushHour(mode, best = 0, trail = null) {
        // Keep the challenge identical for new players and owners of three griddles.
        const guest = freshProfile();
        guest.mode = mode;
        const run = new Game(Math.random, guest);
        run.inventory = new Inventory();
        run.rush = new RushRun(mode);
        run.time = run.rush.duration;
        run.pace = new Pace(mode, best, trail);
        return run;
    }
    get fixedExtra() {
        const p = this.cooking, c = this.target;
        if (!c)
            return;
        return foods.find(([id]) => !removableFillings.includes(id) && (p.ingredients[id] || 0) > (c.recipe[id] || 0))?.[0];
    }
    get catchAvailable() {
        return this.started && !this.paused && !this.ended && !this.tutorial && !this.rush &&
            !this.guidedOrder && !this.flipperActive && !!this.target &&
            this.cooking.heat < this.cooking.scorchAt && !this.fixedExtra;
    }
    get matchesTicket() {
        const p = this.cooking, c = this.target;
        return !!c && foods.every(([id]) => (p.ingredients[id] || 0) === (c.recipe[id] || 0));
    }
    get canCarryFold() {
        return this.started && !this.paused && !this.ended && !this.tutorial &&
            this.cooking.stage === 'folded' && this.matchesTicket;
    }
    get canPressFold() { return !this.rush && this.cooking.doneness === 'raw' && this.canCarryFold; }
    // Tie the invitation to the real story ticket, not total sales or streak.
    // A mistake repeats this ticket, and a reload restores it from the story mask.
    get openingMove() {
        if (!this.guidedOrder || this.story?.step !== 1 || this.tutorial || this.rush)
            return null;
        const c = this.target;
        if (!c || c.storySlot !== this.openingCompleted)
            return null;
        if (c.storySlot === 1 && c.recipe.scallion && c.recipe.cilantro)
            return 'herbs';
        if (c.storySlot === 2)
            return 'sweep';
        if (c.storySlot === 3 && c.recipe.egg === 2)
            return 'eggs';
        return null;
    }
    // The next ticket is already on the counter. Quote it using the same
    // arithmetic as a real handoff, without advancing the streak or wallet.
    get openingCeiling() {
        const move = this.openingMove, c = this.target;
        if (!move || !c)
            return null;
        return priceOrder({ base: ticketPrice(c.recipe), move, correct: true, taste: { doneness: 'ready' },
            warmth: 100, charring: 0, streak: this.streak + 1, full: true, practice: false }).earned;
    }
    get houseTrick() {
        const c = this.target, p = this.cooking;
        if (!c?.special || this.rush || this.tutorial)
            return;
        if (c.special === 'egg' && p.mixedEggsFor(c.id))
            return 'egg';
        if (c.special === 'crisp' && p.snappedFor === c.id && p.ingredients.crisp === 2)
            return 'crisp';
    }
    get achievedMove() {
        const move = this.openingMove, p = this.cooking;
        if (this.catchAvailable && p.caughtFor === this.target?.id)
            return 'catch';
        if (move === 'herbs' && p.herbPairFor === this.target?.id)
            return move;
        if (move === 'eggs' && this.target && p.mixedEggsFor(this.target.id))
            return move;
        return undefined;
    }
    panTickets() {
        const seats = this.pans.map((pan, i) => i === this.activePan ? this.target :
            pan.stage !== 'empty' ? this.customers.find(c => c.id === this.panOrders[i]) : undefined);
        const free = this.customers.filter(c => !seats.includes(c));
        return this.pans.map((pan, index) => {
            const preview = pan.stage === 'empty' && index !== this.activePan;
            const customer = preview ? free.shift() : seats[index];
            return { pan, index, customer, preview: preview && !!customer, departed: this.departedOrders.has(pan) };
        });
    }
    get cooking() { return this.pans[this.activePan]; }
    set cooking(p) { this.pans[this.activePan] = p; }
    switchPan(index) {
        if (!this.started || this.ended || this.paused || this.tutorial || !Number.isInteger(index) || !this.pans[index] || index === this.activePan)
            return false;
        const chosen = this.panTickets()[index].customer;
        this.cooking.endStroke();
        this.cooking.releaseFold();
        this.cooking.releaseEgg();
        this.panOrders[this.activePan] = this.cooking.stage === 'empty' ? 0 : this.target?.id ?? 0;
        this.activePan = index;
        this.panOrders[index] = 0; // The active order now lives in next.
        this.next = chosen?.id ?? this.freeCustomer()?.id ?? 0;
        return true;
    }
    static openStall(profile, random = Math.random) {
        return new Game(random, profile, false, profile.story.step === 1, true);
    }
    constructor(random = Math.random, profile = freshProfile(), tutorial = false, openingService = false, storyMode = false) {
        this.random = random;
        this.profile = profile;
        this.tutorial = tutorial;
        this.openingService = openingService;
        this.rushLive = false;
        this.orderTime = 0;
        this.crafted = 0;
        this.coatingOrders = 0;
        this.dayStreak = 0;
        this.bestDayStreak = 0;
        this.swept = 0;
        this.reaction = null;
        this.ledger = new ShiftLedger();
        this.cleanServed = 0;
        this.movesEarned = 0;
        this.catches = 0;
        this.closedEarly = false;
        this.pans = [];
        this.activePan = 0;
        this.panOrders = [];
        // Reservations only belong to pancakes already on an iron. Empty pan
        // previews use the remaining queue without promising one guest twice.
        this.departedOrders = new WeakSet();
        this.customers = [];
        this.time = 150;
        this.money = 0;
        this.served = 0;
        this.streak = 0;
        this.bonusPoints = 0;
        this.bestStreak = 0;
        this.lost = 0;
        this.ratings = [];
        this.ended = false;
        this.started = false;
        this.paused = false;
        this.next = 0;
        this.serial = 0;
        this.spawn = 0;
        this.theftIn = 15;
        this.openingCompleted = 0;
        this.theft = null;
        this.message = '开摊啦！点击顾客接单，照着订单做一张热煎饼。';
        this.settled = false;
        this.regularDay = profile.days;
        if (storyMode && !tutorial)
            this.regularPlan = regularPlan(profile);
        this.deck = new OrderDeck(random);
        if (storyMode && !tutorial) {
            this.roster = new ServiceRoster(profile);
            this.streak = profile.carryStreak ?? 0;
            if (profile.story.step <= 5)
                this.story = new StoryShift(profile.story);
            if (openingService)
                this.openingCompleted = storyCount(profile.story);
        }
        if (openingService && !this.roster)
            this.time = 240;
        if (tutorial)
            this.time = 180;
        this.inventory = new Inventory(!tutorial && profile.kitchenEnabled.includes('supplyCart') ? 3 : 5, tutorial ? undefined : this.ledger);
        this.pans = Array.from({ length: tutorial ? 1 : profile.panCount }, () => this.newPan());
    }
    newPan() {
        const enabled = this.profile.kitchenEnabled;
        const owner = () => pan === this.cooking ? this.target?.id ?? 0 : this.panOrders[this.pans.indexOf(pan)] ?? 0;
        const pan = new Cooking(!this.tutorial && enabled.includes('meteredBrush'), !this.tutorial && enabled.includes('heavyPlate'), [.62, 1, 1.32][this.profile.brushSetting - 1], owner);
        return pan;
    }
    closeDay() {
        if (!this.started || this.ended || !this.paused || this.tutorial)
            return false;
        this.closedEarly = true;
        this.paused = false;
        this.time = 0;
        this.ended = true;
        return true;
    }
    // Only the fillings still possible on this side can reopen a pancake.
    // Use the actual ticket, so a double portion and both sauces work too.
    get foldOmissions() {
        const p = this.cooking, c = this.target;
        if (!this.started || this.paused || this.ended || this.tutorial || !c || p.foldDragging ||
            (p.stage !== 'folded' && p.stage !== 'folding'))
            return [];
        return foods.filter(([id]) => id !== 'batter' && id !== 'egg' &&
            (p.ingredients[id] || 0) < (c.recipe[id] || 0)).map(([id]) => id);
    }
    get missedEgg() {
        const stage = this.cooking.stage;
        return !!this.target && this.needsEgg && (stage === 'flipped' || stage === 'folding' || stage === 'folded' || stage === 'bagged');
    }
    get requiredEggs() { const ticket = this.target; return ticket ? (ticket.recipe.egg ?? 0) : 1; }
    // A second touch can reload an existing brush. It must not silently
    // order another scoop or spend the last portion of an ingredient.
    reloadSauce(food) {
        if (this.ended || this.paused || (food !== 'sweet' && food !== 'chili'))
            return false;
        if ((this.cooking.ingredients[food] || 0) < (this.target?.recipe[food] || 1))
            return false;
        return this.cooking.selectSauce(food);
    }
    canLiftExtra(id) {
        const p = this.cooking, c = this.target;
        return !!c && this.started && !this.paused && !this.ended && !this.tutorial && p.stage === 'flipped' &&
            removableFillings.includes(id) && (p.ingredients[id] || 0) > (c.recipe[id] || 0);
    }
    get extraFilling() {
        return removableFillings.find(id => this.canLiftExtra(id));
    }
    liftExtra(id) {
        if (!this.canLiftExtra(id))
            return false;
        const parts = this.cooking.ingredients, left = parts[id] - 1;
        if (left)
            parts[id] = left;
        else
            delete parts[id];
        if (id === 'crisp' && left < 2)
            this.cooking.snappedFor = 0;
        // Anything that has touched the griddle stays out of the fresh tray.
        this.ledger.remove(this.cooking, id);
        return true;
    }
    discard() {
        if (!this.started || this.paused || this.ended || this.cooking.stage === 'empty')
            return false;
        this.ledger.discard(this.cooking);
        this.cooking = this.newPan();
        // Rush has no supply button. A retry never resets the clock or the ticket.
        if (this.rush)
            this.inventory = new Inventory();
        return true;
    }
    get needsEgg() { return this.requiredEggs > (this.cooking.ingredients.egg || 0); }
    get soldOut() { return !!this.roster?.complete; }
    // Called exactly once at the till. The last handoff and next morning
    // share a single save even if the player refreshes during the animation.
    settleService() {
        if (!this.ended || this.settled || this.tutorial || this.rush || !this.roster || this.profile.days !== this.regularDay)
            return false;
        this.settled = true;
        if (this.soldOut)
            this.story?.settle();
        this.profile.days++;
        if (this.soldOut)
            delete this.profile.counter;
        else if (this.roster.done > 0) {
            const { origin, phase } = this.roster.plan;
            this.profile.counter = { day: this.profile.days, phase, origin, extra: this.profile.counter?.extra ?? 0 };
        }
        return true;
    }
    get guidedOrder() { return this.openingService && this.openingCompleted < 4; }
    get availableFoods() { return foods.filter(([id]) => this.profile.mode !== 'tianjin' || ['batter', 'egg', 'scallion', 'cilantro', 'sweet', 'chili', 'crisp', 'youtiao'].includes(id)); }
    get protectRaw() {
        return this.tutorial || !!this.rush || this.guidedOrder ||
            (this.story?.step === 1 && this.target && isPlain(this.target.recipe));
    }
    addFood(id) {
        if (this.ended || this.paused)
            return '请先继续营业';
        if (this.roster && this.started && !this.target && id === 'batter')
            return getLanguage() === 'zh' ? '点有客人的锅继续做' : 'Choose an assigned pan';
        if (id === 'egg' && this.missedEgg)
            return '翻面后不能补蛋';
        if (id === 'egg' && !this.cooking.heldEgg && this.pans.filter(p => p.heldEgg).length >= this.inventory.stock.egg)
            return '用完了，叫右侧老板补货';
        if (this.target && !this.requiredEggs && this.cooking.stage === 'egg' &&
            !this.cooking.heldEgg && ['sweet', 'chili', 'youtiao', 'crisp', 'chicken', 'sausage', 'ham', 'pork', 'lettuce'].includes(id))
            return '这单不加蛋，先翻面';
        if (!this.availableFoods.some(f => f[0] === id))
            return '天津模式不提供这种配料';
        if (this.foldOmissions.includes(id)) {
            if (this.inventory.stock[id] < 1)
                return '用完了，叫右侧老板补货';
            this.cooking.undoFold();
        }
        const message = this.cooking.add(id, this.inventory, this.flipperActive && !!this.target);
        if (this.rush && id === 'batter' && this.cooking.stage === 'batter')
            this.rushLive = true;
        return this.profile.mode === 'tianjin' ? message.replace('薄脆', '果篦儿') : message;
    }
    makeRecipe() {
        if (this.rush)
            return this.rush.nextRecipe();
        if (this.tutorial)
            return { batter: 1, egg: 1, sweet: 1, crisp: 1 };
        if (this.guidedOrder)
            return openingRecipe(this.openingCompleted);
        return this.deck.next(this.profile.days, this.profile.mode);
    }
    newCustomer(keepSchedule = false) {
        if (this.ended || this.time <= 0 || this.paused || (this.rush && this.customers.length))
            return;
        const roster = this.roster, place = roster?.next(this.customers);
        if (roster && place === undefined)
            return;
        if (!keepSchedule || this.spawn <= 0)
            this.spawn = this.story?.rush ? 3 : this.profile.shop ? 5 : 9;
        if (this.guidedOrder && this.customers.length)
            return;
        const slot = place === undefined ? this.story?.nextSlot(this.customers) : roster.storySlot(place);
        const firstPlain = place !== undefined && roster.isPlain(place);
        const visiting = place !== undefined && roster.isSpecial(place);
        const special = slot !== undefined ? this.story?.ticket(slot) : undefined;
        const signature = visiting || (special && (this.story?.step ?? 0) >= 4) ? this.profile.story.signature : undefined;
        const extraStart = roster?.plan.phase === 3 ? 2 : roster?.plan.core;
        const regular = this.regularPlan && !visiting && (slot !== undefined || place === extraStart) ?
            regularTicket(this.profile, this.regularPlan, slot, this.customers) : undefined;
        const recipe = firstPlain ? { batter: 1 } : special?.recipe ?? regular?.recipe ?? (place !== undefined ? roster.recipe(place) : this.makeRecipe());
        if (special || visiting || regular || this.guidedOrder)
            this.deck.remember(recipe);
        const look = special?.look ?? regular?.look ?? (visiting && this.story?.step === 2 ? 0 : place !== undefined ? (place + roster.plan.origin) % 3 : (this.serial + 1) % 3);
        const max = 100 * patienceMultiplier(this.profile);
        const c = { id: ++this.serial, look, storySlot: slot, special: signature, recipe, patience: max, max, noCilantro: !recipe.cilantro && !isPlain(recipe) && (this.rush ? !!recipe.egg && !!recipe.scallion && this.rush.orders > 1 : !this.guidedOrder || this.openingCompleted >= 2) };
        if (this.tutorial)
            c.noCilantro = true;
        if (place !== undefined)
            c.place = place;
        if (regular)
            c.regular = regular.visit;
        this.customers.push(c);
        if (!this.next || (this.cooking.stage === 'empty' && this.panOrders.some((id, i) => i !== this.activePan && id === this.next)))
            this.next = c.id;
    }
    canSwitchMode() { return !this.started || this.ended; }
    switchMode(mode) { if (mode === this.profile.mode)
        return true; if (!this.canSwitchMode()) {
        this.message = '收摊后可以切换模式';
        return false;
    } this.profile.mode = mode; for (const c of this.customers) {
        c.recipe = this.makeRecipe();
        c.noCilantro = (!this.guidedOrder || this.openingCompleted >= 2) && !c.recipe.cilantro;
    } this.message = '模式已切换，顾客已重新点单'; return true; }
    freeCustomer() {
        return this.customers.find(c => !this.panOrders.some((id, i) => i !== this.activePan && id === c.id && this.pans[i].stage !== 'empty'));
    }
    get target() { return this.customers.find(c => c.id === this.next) || this.freeCustomer(); }
    // A reserved order stays with the griddle already cooking it.
    selectCustomer(id) {
        if (!this.customers.some(c => c.id === id))
            return false;
        const reserved = this.panOrders.findIndex((order, i) => i !== this.activePan && order === id && this.pans[i].stage !== 'empty');
        if (reserved !== -1)
            return this.switchPan(reserved);
        this.next = id;
        this.departedOrders.delete(this.cooking);
        return true;
    }
    serve(oneStroke = false) {
        const p = this.cooking, c = this.target;
        if (p.stage !== 'bagged' || !c || this.ended || this.paused) {
            this.message = '先折叠装袋，再点顾客交餐';
            return false;
        }
        const actual = { ...p.ingredients }, taste = { doneness: p.doneness };
        const correct = this.matchesTicket;
        const refused = taste.doneness === 'raw' || taste.doneness === 'charred', accepted = correct && !refused;
        const cleanOrder = accepted && taste.doneness === 'ready';
        const craft = craftResult(p, c.recipe);
        const points = this.rush?.deliver(cleanOrder, craft.full, this.orderTime) ?? 0;
        if (this.rush)
            this.pace?.record(this.rush.orders, this.rush.score, this.rush.duration - this.time);
        this.orderTime = 0;
        const base = ticketPrice(c.recipe);
        const rating = refused ? 0 : Math.max(5, (correct ? Math.round(65 + 25 * c.patience / c.max + 10 * this.servingWarmth / 100) : 20) - (taste.doneness === 'scorched' ? 19 : 0));
        this.streak = cleanOrder && !this.tutorial ? this.streak + 1 : 0;
        this.dayStreak = cleanOrder && !this.tutorial ? this.dayStreak + 1 : 0;
        this.bestDayStreak = Math.max(this.bestDayStreak, this.dayStreak);
        if (this.roster)
            this.profile.carryStreak = this.streak;
        this.bestStreak = Math.max(this.bestStreak, this.streak);
        const stamp = this.rush ? 0 : streakStamp(this.streak, this.profile.recordStreak);
        if (cleanOrder && !this.tutorial) {
            this.cleanServed++;
            if (oneStroke)
                this.swept++;
            if (craft.egg !== null || craft.sauce !== null)
                this.coatingOrders++;
            if (craft.full)
                this.crafted++;
            if (!this.rush)
                this.profile.recordStreak = Math.max(this.profile.recordStreak, this.streak);
        }
        const chain = Math.max(0, this.streak - 1), bonus = this.rush ? 0 : Math.min(4, chain) * 10;
        const move = oneStroke && this.openingMove === 'sweep' ? 'sweep' : this.achievedMove;
        const receipt = priceOrder({ base, move, special: this.houseTrick, correct, taste, warmth: this.servingWarmth, charring: p.charring, streak: this.streak, full: craft.full, practice: this.tutorial || !!this.rush });
        if (receipt.special)
            this.movesEarned++;
        if (receipt.move)
            this.movesEarned += moveTip(receipt.move);
        if (receipt.move === 'catch')
            this.catches++;
        const earned = receipt.earned;
        this.bonusPoints += bonus;
        const zh = getLanguage() === 'zh';
        const shout = this.streak && oneStroke ? (zh ? '一笔出餐，趁热拿！' : 'One sweep, served hot!') :
            this.streak && (this.rush || this.streak === 1 || this.streak % 3 === 0 || stamp) ? rushCall(this.streak, zh) : '';
        this.reaction = { craft, shout, points, customer: c, actual, taste, earned, bonus, receipt, stamp, slot: this.customers.indexOf(c), age: 0 };
        if (this.regularPlan)
            this.reaction.regular = recordRegular(this.profile, this.regularPlan, c.regular, correct || refused ? taste.doneness : 'wrong');
        if (!this.tutorial && !this.rush) {
            const won = checkCookingGoal(this, cleanOrder);
            if (won) {
                this.goalWon = won;
                this.reaction.goalHit = true;
            }
            this.money += earned;
            const gift = rewardService(this.profile, earned, accepted);
            this.ledger.serve(p, receipt, this.servingWarmth < 100);
            if (gift)
                this.ledger.gift(gift);
        }
        else if (this.tutorial && accepted)
            this.profile.tutorial = true;
        if (accepted) {
            this.story?.record(c);
            this.roster?.record(c);
            if (this.guidedOrder)
                this.openingCompleted++;
        }
        this.served++;
        this.ratings.push(rating);
        const remark = customerComment(c, actual, taste);
        if (this.rush)
            this.message = points ? (zh ? '+' + points + ' 分 · ' + shout : '+' + points + ' pts · ' + shout) : remark;
        else if (this.tutorial)
            this.message = accepted ? (zh ? '完成练习，准备正式开摊！' : 'Practice complete!') : remark;
        else {
            const summary = zh ? `实收 ¥${earned} · 满意度 ${rating}` : `Earned ¥${earned} · Rating ${rating}`;
            this.message = summary + (!correct ? ' · ' + recipeFeedback(c.recipe, actual) : '') + (bonus ? (zh ? ` · 连单 +${bonus} 分` : ` · Combo +${bonus} pts`) : '');
        }
        this.customers = this.customers.filter(v => v.id !== c.id);
        this.panOrders[this.activePan] = 0;
        this.next = this.freeCustomer()?.id || 0;
        this.cooking = this.newPan();
        if (this.theft?.customer === c.id)
            this.theft = null;
        if (this.soldOut) {
            this.ended = true;
            this.theft = null;
            this.next = 0;
            return accepted;
        }
        if (this.rush) {
            // A fresh mise en place per ticket. No dead time, no inherited stock.
            this.inventory = new Inventory();
            this.newCustomer();
        }
        else if (this.started && !this.tutorial && !this.next) {
            // All guests left in the queue, if any, are cooking on other irons.
            // Starter tickets and the three-person early shift keep their own pace.
            this.newCustomer(!this.guidedOrder && !this.story?.rush);
        }
        return accepted;
    }
    get flipperActive() { return !this.tutorial && this.profile.flipperOwned && this.profile.flipperOn; }
    get swatterActive() { return !this.tutorial && this.profile.kitchenOwned.includes('swatter') && this.profile.kitchenEnabled.includes('swatter'); }
    slap() {
        const attempt = this.theft;
        if (this.paused || this.ended || !attempt || attempt.slapped)
            return false;
        attempt.interceptedAt = attempt.remaining;
        attempt.reach = theftReach(attempt.remaining);
        attempt.slapped = true;
        attempt.remaining = .65;
        this.message = this.swatterActive ? '啪！苍蝇拍护住了食材' : '叮！夹子收回去，想吃得先点单！';
        return true;
    }
    tick(dt, press) {
        if (!this.started || this.ended || this.paused || !Number.isFinite(dt) || dt <= 0)
            return;
        // Charge the full visible frame to the rush clock, never more than the
        // remaining shift. Other modes retain their original frame cap.
        dt = Math.min(dt, this.rush ? this.time : .1);
        if (this.reaction && (this.reaction.age += dt) > (this.rush ? 1.65 : 2.8))
            this.reaction = null;
        if (this.tutorial) {
            this.inventory.tick(dt);
            this.cooking.tick(dt);
            // Leave time to read every instruction. Heat still rises during the initial cook.
            this.cooking.heat = Math.min(this.cooking.heat, 12);
            if (!this.customers.length)
                this.newCustomer();
            return;
        }
        if (this.rush) {
            if (!this.rushLive)
                return;
            const steps = Math.max(1, Math.ceil(dt / .1)), step = Math.min(.1, dt / steps);
            for (let i = 0; i < steps; i++) {
                this.cooking.tick(step);
                this.inventory.tick(step);
            }
            this.orderTime += dt;
            this.time = Math.max(0, this.time - dt);
            if (this.time < 1e-7) {
                this.time = 0;
                this.ended = true;
            }
            return;
        }
        if (!this.roster)
            this.time = Math.max(0, this.time - dt);
        this.inventory.tick(dt);
        for (const [index, pan] of this.pans.entries()) {
            tickRotor(this, dt, pan);
            pan.tick(dt);
            const order = index === this.activePan ? this.target : this.customers.find(c => c.id === this.panOrders[index]);
            if (this.flipperActive && order)
                pan.flip(order.recipe.egg ?? 0, true);
        }
        // The spatula speeds up contact only until the centre is cooked.
        // Do not advance the rest of the kitchen, age the ticket or heat another iron.
        if (press && press.pan === this.cooking && this.canPressFold && press.guest === this.target?.id) {
            press.pan.heat = Math.min(cookTimes.ready, press.pan.heat + (pressHeatRate - 1) * dt);
        }
        this.spawn = Math.max(0, this.spawn - dt);
        if (this.customers.length < (this.profile.shop ? 5 : 3) && this.spawn <= 0) {
            this.newCustomer();
        }
        for (const c of this.customers)
            c.patience -= dt * (c.id === this.next?.valueOf() ? .72 : .38);
        if (this.pans.length > 1 && this.customers.some(c => c.patience <= 0)) {
            // A cooling or abandoned pancake stays on its original pan. Keep the
            // notice across pan switches until the cook chooses a replacement.
            for (const { pan, customer } of this.panTickets()) {
                if (customer && customer.patience <= 0 && pan.stage !== 'empty')
                    this.departedOrders.add(pan);
            }
        }
        const leaving = this.customers.filter(c => c.patience <= 0);
        this.lost += leaving.length;
        if (leaving.length) {
            this.streak = this.dayStreak = 0;
            if (this.roster)
                this.profile.carryStreak = 0;
        }
        for (const c of leaving) {
            this.ratings.push(0);
            if (this.regularPlan && c.regular)
                recordRegular(this.profile, this.regularPlan, c.regular, 'left');
        }
        this.customers = this.customers.filter(c => c.patience > 0);
        if (this.theft && !this.customers.some(c => c.id === this.theft.customer))
            this.theft = null;
        if (!this.customers.some(c => c.id === this.next))
            this.next = this.freeCustomer()?.id || 0;
        if (!this.time) {
            this.ended = true;
            this.theft = null;
            return;
        }
        if (!this.guidedOrder && !this.roster?.suppressTheft)
            this.theftIn -= dt;
        if (!this.theft && this.theftIn <= 0 && this.customers.length) {
            const choices = (this.profile.mode === 'tianjin' ? ['crisp', 'scallion', 'youtiao'] : ['crisp', 'scallion', 'ham']).filter(id => this.inventory.stock[id] > 0);
            if (choices.length) {
                this.theft = { customer: this.customers[0].id, food: choices[Math.floor(this.random() * choices.length)], remaining: 3, slapped: false };
                if (!this.swatterActive)
                    this.message = '有人用夹子偷吃！快点夹子！';
            }
            this.theftIn = 22 + this.random() * 18;
        }
        if (this.theft) {
            const attempt = this.theft;
            attempt.remaining -= dt;
            // Let the tongs enter the scene. Intercept before any inventory debit, even on the expiry tick.
            if (this.swatterActive && !attempt.slapped && attempt.remaining <= swatAt)
                this.slap();
            if (!attempt.slapped && attempt.remaining <= gripAt) {
                // The cook keeps priority until the claw gets away. Once the jaws close,
                // a later refill cannot place extra pieces in a claw already in the air.
                const n = this.inventory.stock[attempt.food];
                attempt.gripStock ?? (attempt.gripStock = n);
                attempt.carried = Math.min(attempt.carried ?? 2, n);
            }
            if (attempt.remaining <= 0) {
                if (!attempt.slapped && attempt.carried && this.inventory.take(attempt.food, attempt.carried, 'theft')) {
                    this.message = attempt.carried === 2 ? '哎呀，被顺走两份小料！' : getLanguage() === 'zh' ? '哎呀，被顺走一份小料！' : 'One portion stolen!';
                }
                this.theft = null;
            }
        }
    }
    get warmingActive() { return !this.tutorial && this.profile.warmerOwned && this.profile.warmerOn; }
    get warmthSeconds() { return this.warmingActive ? 15 : 3; }
    get warmRemaining() { return this.cooking.stage === 'bagged' ? Math.max(0, Math.ceil(this.warmthSeconds - this.cooking.foldTime)) : 0; }
    get servingWarmth() { const grace = this.warmthSeconds; return Math.max(35, 100 - Math.max(0, this.cooking.foldTime - grace) * 5); }
    get satisfaction() { return this.ratings.length ? Math.round(this.ratings.reduce((a, b) => a + b, 0) / this.ratings.length) : 100; }
}
export function recipeText(c) { return foods.filter(([id]) => id !== 'batter' && c.recipe[id]).map(([id, label]) => `${foodLabel(id)} ×${c.recipe[id]}`).join(' · '); }
