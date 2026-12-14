import { freshProfile, patienceMultiplier, rewardService } from './progress.js';
import { StoryShift, storyCount } from './neighborhood.js';
import { tickRotor } from './equipment.js';
import { foodLabel, getLanguage } from '../i18n.js';
export const foods = [
    ['batter', '面糊', '#efcf84'], ['egg', '鸡蛋', '#ffca46'], ['scallion', '葱花', '#74a638'], ['cilantro', '香菜', '#397842'], ['sesame', '芝麻', '#f6dd9c'], ['sweet', '甜面酱', '#814127'], ['chili', '辣椒酱', '#ce472c'], ['crisp', '果篦儿', '#e5a243'], ['ham', '火腿', '#d97d70'], ['pork', '里脊', '#b97945'], ['sausage', '烤肠', '#a94d30'], ['lettuce', '生菜', '#83ad43'], ['chicken', '鸡柳', '#dca154'], ['youtiao', '果子', '#dba751']
];
export function stockCapacity(id) { return id === 'egg' ? 12 : 8; }
export class Inventory {
    constructor(refillSeconds = 5) {
        this.refillSeconds = refillSeconds;
        this.stock = Object.fromEntries(foods.map(([id]) => [id, stockCapacity(id)]));
        this.refill = 0;
        this.refillFoods = [];
    }
    take(id, n = 1) { if (this.stock[id] < n)
        return false; this.stock[id] -= n; return true; }
    request() { if (this.refill || !foods.some(([id]) => this.stock[id] < stockCapacity(id)))
        return false; this.refillFoods = foods.filter(([id]) => this.stock[id] < stockCapacity(id)).map(([id]) => id); this.refill = this.refillSeconds; return true; }
    tick(dt) { if (this.refill > 0) {
        this.refill = Math.max(0, this.refill - dt);
        if (!this.refill)
            for (const [id] of foods)
                this.stock[id] = stockCapacity(id);
    } }
}
// Twenty-five sample areas describe the real coating, independent of input distance.
export const eggAreas = [{ x: 640, y: 502 }, ...Array.from({ length: 8 }, (_, i) => ({ x: 640 + Math.cos(i / 8 * Math.PI * 2) * 73, y: 502 + Math.sin(i / 8 * Math.PI * 2) * 32 })), ...Array.from({ length: 16 }, (_, i) => ({ x: 640 + Math.cos(i / 16 * Math.PI * 2) * 145, y: 502 + Math.sin(i / 16 * Math.PI * 2) * 63 }))];
export const swatAt = 3 - .42;
export function theftReach(remaining) { return remaining < .8 ? Math.max(0, remaining / .8) : Math.min(1, (3 - remaining) / 1.1); }
const eggSettleTime = .28;
export const cookTimes = { ready: 4, scorch: 48, char: 78 };
export const saltyDose = 1.55;
const sauceAreas = Array.from({ length: 21 * 15 }, (_, i) => ({ x: 640 + (i % 21 - 10) * 19, y: 502 + (Math.floor(i / 21) - 7) * 12 }))
    .filter(({ x, y }) => ((x - 640) / 196) ** 2 + ((y - 502) / 84) ** 2 <= 1);
const sauceGoal = Math.ceil(sauceAreas.length * .65);
export class Cooking {
    constructor(meteredBrush = false, heavyPlate = false, brushLimit = 1) {
        this.meteredBrush = meteredBrush;
        this.heavyPlate = heavyPlate;
        this.brushLimit = brushLimit;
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
        this.sauceDose = 0;
        this.brushTravel = 0;
        this.brushTail = [];
        // Limit stored paint by spatial cells. Accepted brush travel still adds seasoning after a cell is opaque.
        this.sauceVisits = new Map();
        this.brushRun = 0;
        // While the yolk is falling, keep only the current drag's bounded preview, separate for each egg.
        this.settlingStrokes = new Map();
        this.sauceCovered = new Set();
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
        this.rollingBack = false;
    }
    get scorchAt() { return cookTimes.scorch + (this.heavyPlate ? 20 : 0); }
    get charAt() { return cookTimes.char + (this.heavyPlate ? 25 : 0); }
    get doneness() { return this.heat < cookTimes.ready ? 'raw' : this.heat < this.scorchAt ? 'ready' : this.heat < this.charAt ? 'scorched' : 'charred'; }
    get brushReach() { return Math.max(100, (this.brushLimit - .08) * 1000); }
    get salty() { return this.sauceDose > saltyDose; }
    // Allow a little more than a full-width pass before the existing salt penalty.
    get nearSalty() { return !this.meteredBrush && !this.salty && this.sauceDose >= saltyDose - .42; }
    get browning() { return Math.min(1, this.heat / 12); }
    get charring() { return Math.max(0, Math.min(1, (this.heat - (this.scorchAt - 10)) / (this.charAt - this.scorchAt + 10))); }
    addSauceDose(amount) { this.sauceDose = this.meteredBrush ? Math.min(this.brushLimit, this.sauceDose + amount) : this.sauceDose + amount; }
    get eggSpread() { return this.eggLayers.length ? Math.min(...this.eggLayers.map(e => e.spread)) : 0; }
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
        if (!inventory.take(id))
            return '用完了，叫右侧老板补货';
        this.ingredients[id] = (this.ingredients[id] || 0) + 1;
        if (id === 'batter')
            this.stage = 'batter';
        if (id === 'sweet' || id === 'chili')
            this.addSauceDose(.08);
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
        this.heldEgg = { phase: 'held', x: 640, y: 490, open: 0 };
        this.endStroke();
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
        this.eggGrabX = x;
        return true;
    }
    pullEgg(x, y, inventory) {
        const held = this.heldEgg;
        if (!held || held.phase !== 'cracked' || this.eggGrabX === null || !Number.isFinite(x) || !Number.isFinite(y) || Math.abs(y - held.y) > 85)
            return false;
        held.open = Math.min(1, Math.abs(x - this.eggGrabX) / 42);
        if (held.open < 1)
            return false;
        // Stock and recipe change together only after a complete manual opening.
        if (!inventory.take('egg')) {
            this.heldEgg = null;
            this.releaseEgg();
            return false;
        }
        this.ingredients.egg = (this.ingredients.egg || 0) + 1;
        this.underside.egg = (this.underside.egg || 0) + 1;
        this.eggLayers.push({ x: held.x, y: held.y, age: 0, spread: 0, broken: false, loaded: false, covered: eggAreas.map(() => false), strokes: [] });
        this.heldEgg = null;
        this.releaseEgg();
        this.endStroke();
        return true;
    }
    releaseEgg() { this.eggGrabX = null; if (this.heldEgg)
        this.heldEgg.open = 0; }
    endStroke() { this.settlingStrokes.clear(); this.brushTip = null; this.batterTip = null; this.eggStrokeBreak = true; this.eggLast = null; this.batterAngle = null; for (const egg of this.eggLayers)
        egg.loaded = false; }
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
    rememberYolkContact(x, y) {
        this.settlingStrokes.clear();
        for (const egg of this.eggLayers) {
            if (egg.age >= eggSettleTime || Math.hypot(x - egg.x, (y - egg.y) * 2.2) >= 42)
                continue;
            this.settlingStrokes.set(egg, { ...egg, covered: egg.covered.slice(), strokes: [] });
        }
    }
    beginBrush(x, y) {
        if (!Number.isFinite(x + y) || this.heldEgg)
            return;
        // The pointer can already be past the yolk by the first move event.
        if (this.stage === 'egg' && ((x - 640) / 202) ** 2 + ((y - 502) / 88) ** 2 <= 1 && this.eggLayers.some(egg => egg.spread < 1)) {
            this.eggLast = { x, y };
            this.eggStrokeBreak = false;
            this.rememberYolkContact(x, y);
        }
        if (this.stage === 'flipped' && ((x - 640) / 199) ** 2 + ((y - 502) / 85) ** 2 <= 1) {
            this.brushRun++;
            this.brushTip = { x, y };
        }
    }
    brushSauce(x, y, distance) {
        if (!Number.isFinite(x + y + distance) || distance <= 0 || ((x - 640) / 199) ** 2 + ((y - 502) / 85) ** 2 > 1) {
            this.brushTip = null;
            return;
        }
        const last = this.brushTip;
        if (!last) {
            this.brushRun++;
            this.brushTip = { x, y };
            return;
        }
        const dx = x - last.x, dy = y - last.y, length = Math.hypot(dx, dy);
        if (length < 3)
            return;
        this.brushTip = { x, y };
        const count = Math.ceil(length / 7), angle = Math.atan2(dy, dx);
        this.addSauceDose(length / 1000);
        for (let i = 1; i <= count; i++) {
            const px = last.x + dx * i / count, py = last.y + dy * i / count;
            this.brushTravel += length / count;
            if (this.meteredBrush)
                this.brushTail.push({ x: px, y: py, angle, travel: this.brushTravel });
            const key = Math.floor((py - 410) / 7) * 64 + Math.floor((px - 435) / 8), lastCoat = this.sauceVisits.get(key);
            if (lastCoat && (lastCoat.coats >= (this.meteredBrush ? 1 : 4) || this.brushTravel - lastCoat.travel < 32))
                continue;
            const coat = (lastCoat?.coats || 0) + 1, thin = this.meteredBrush;
            this.sauceVisits.set(key, { travel: this.brushTravel, coats: coat });
            this.strokes.push({ x: px, y: py, angle, thin, coat, run: this.brushRun });
            if (this.sauce >= 1)
                continue;
            sauceAreas.forEach((area, index) => {
                if (((px - area.x) / (thin ? 31 : 27)) ** 2 + ((py - area.y) / (thin ? 18 : 15)) ** 2 <= 1)
                    this.sauceCovered.add(index);
            });
            this.sauce = Math.min(1, this.sauceCovered.size / sauceGoal);
        }
        if (this.meteredBrush)
            this.brushTail = this.brushTail.filter(mark => this.brushTravel - mark.travel < this.brushReach);
    }
    spreadEgg(x, y, distance) {
        if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(distance) || distance <= 0 || ((x - 640) / 202) ** 2 + ((y - 502) / 88) ** 2 > 1) {
            this.endStroke();
            return;
        }
        const last = this.eggStrokeBreak ? null : this.eggLast;
        const length = last ? Math.hypot(x - last.x, (y - last.y) * 2.2) : 0;
        if (last && length < .5)
            return;
        // Lifting or jumping never draws a line across untouched food.
        const connected = !!last && length <= 180, steps = connected ? Math.max(1, Math.ceil(length / 10)) : 1;
        if (!last)
            this.rememberYolkContact(x, y);
        else if (!connected)
            this.settlingStrokes.clear();
        for (const layer of this.eggLayers) {
            const egg = layer.age >= eggSettleTime ? layer : connected ? this.settlingStrokes.get(layer) : undefined;
            if (!egg || egg.spread >= 1)
                continue;
            if (!connected)
                egg.loaded = false;
            let move = !connected || !egg.loaded;
            for (let n = connected && !egg.loaded ? 0 : 1; n <= steps; n++) {
                const px = connected ? last.x + (x - last.x) * n / steps : x, py = connected ? last.y + (y - last.y) * n / steps : y;
                const near = (ax, ay) => Math.hypot(px - ax, (py - ay) * 2.2) < 42;
                if (!egg.loaded && (near(egg.x, egg.y) || eggAreas.some((a, i) => egg.covered[i] && near(a.x, a.y)))) {
                    egg.loaded = true;
                    egg.broken = true;
                    move = true;
                }
                if (!egg.loaded)
                    continue;
                eggAreas.forEach((area, i) => { if (Math.hypot(px - area.x, (py - area.y) * 2.2) < 47)
                    egg.covered[i] = true; });
                egg.strokes.push({ x: px, y: py, move });
                move = false;
                if (egg.strokes.length > 320)
                    egg.strokes.shift();
            }
            egg.spread = Math.min(1, egg.covered.filter(Boolean).length / 23);
        }
        this.eggLast = { x, y };
        this.eggStrokeBreak = false;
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
        const mark = (a) => { const positive = (a + Math.PI * 2) % (Math.PI * 2); this.batterSectors[Math.floor(positive / (Math.PI * 2) * 16) % 16] = true; };
        mark(angle);
        if (this.batterAngle !== null) {
            let delta = angle - this.batterAngle;
            delta = Math.atan2(Math.sin(delta), Math.cos(delta));
            if (Math.abs(delta) <= Math.PI / 2) {
                const steps = Math.ceil(Math.abs(delta) / (Math.PI / 32));
                for (let i = 1; i <= steps; i++)
                    mark(this.batterAngle + delta * i / steps);
            }
        }
        this.batterAngle = angle;
        this.spread = this.batterSectors.filter(Boolean).length / 16;
        if (this.spread === 1)
            this.stage = 'egg';
    }
    canFlip(requiredEggs = 1) {
        return this.stage === 'egg' && this.spread >= 1 && !this.heldEgg &&
            (this.ingredients.egg || 0) >= Math.max(1, requiredEggs) && this.eggSpread >= 1;
    }
    flip(requiredEggs = 1) { if (!this.canFlip(requiredEggs))
        return false; this.endStroke(); this.stage = 'flipped'; this.flippedFor = 0; return true; }
    canFold() { return this.stage === 'flipped' && !this.heldEgg; }
    fold() {
        if (!this.canFold())
            return false;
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
            if (egg.age < eggSettleTime || !this.settlingStrokes.size)
                continue;
            const preview = this.settlingStrokes.get(egg);
            if (!preview)
                continue;
            this.settlingStrokes.delete(egg);
            // Commit a continuous gesture exactly once. A tap, lift or pan change cannot paint.
            if (preview.broken)
                Object.assign(egg, preview, { age: egg.age });
        }
        if (this.stage !== 'empty' && this.stage !== 'bagged')
            this.heat += dt;
        if (this.stage === 'folded' || this.stage === 'bagged')
            this.foldTime += dt;
    }
}
// One drag folds the two wings and then the lower flap. The input stays on the lower edge.
export const foldTarget = { x: 640, y: 572, tx: 640, ty: 470, w: 252, h: 58 };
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
        return taste.salty ? (zh ? '边有点糊，酱也咸了些。' : 'Scorched edges and a little too salty.') : (zh ? '边烤糊了点，给我便宜些吧。' : 'The edges are burnt. How about a discount?');
    if (taste?.salty)
        return zh ? '酱刷多了，有点咸。下次薄一点呀。' : 'A little too salty. A lighter brush next time, please.';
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
export class Game {
    get cooking() { return this.pans[this.activePan]; }
    set cooking(p) { this.pans[this.activePan] = p; }
    switchPan(index) {
        if (!this.started || this.ended || this.paused || this.tutorial || !Number.isInteger(index) || !this.pans[index] || index === this.activePan)
            return false;
        this.cooking.endStroke();
        this.cooking.releaseFold();
        this.cooking.releaseEgg();
        this.panOrders[this.activePan] = this.cooking.stage === 'empty' ? 0 : this.next;
        this.activePan = index;
        const old = this.panOrders[index];
        const free = this.freeCustomer();
        this.next = this.customers.find(c => c.id === old)?.id ?? free?.id ?? this.customers[0]?.id ?? 0;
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
        this.reaction = null;
        this.cleanServed = 0;
        this.closedEarly = false;
        this.pans = [];
        this.activePan = 0;
        this.panOrders = [];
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
        if (storyMode && !tutorial && profile.story.step <= 5) {
            this.story = new StoryShift(profile.story);
            if (openingService)
                this.openingCompleted = storyCount(profile.story);
        }
        if (openingService)
            this.time = 240;
        if (tutorial)
            this.time = 180;
        this.inventory = new Inventory(!tutorial && profile.kitchenEnabled.includes('supplyCart') ? 3 : 5);
        this.pans = Array.from({ length: tutorial ? 1 : profile.panCount }, () => this.newPan());
    }
    newPan() { const enabled = this.profile.kitchenEnabled; return new Cooking(!this.tutorial && enabled.includes('meteredBrush'), !this.tutorial && enabled.includes('heavyPlate'), [.62, 1, 1.32][this.profile.brushSetting - 1]); }
    closeDay() {
        if (!this.started || this.ended || !this.paused || this.tutorial)
            return false;
        this.closedEarly = true;
        this.paused = false;
        this.time = 0;
        this.ended = true;
        return true;
    }
    get needsEgg() { return (this.target?.recipe.egg || 1) > (this.cooking.ingredients.egg || 0); }
    get guidedOrder() { return this.openingService && this.openingCompleted < 4; }
    get availableFoods() { return foods.filter(([id]) => this.profile.mode !== 'tianjin' || ['batter', 'egg', 'scallion', 'cilantro', 'sweet', 'chili', 'crisp', 'youtiao'].includes(id)); }
    addFood(id) {
        if (id === 'egg' && !this.cooking.heldEgg && this.pans.filter(p => p.heldEgg).length >= this.inventory.stock.egg)
            return '用完了，叫右侧老板补货';
        if (!this.availableFoods.some(f => f[0] === id))
            return '天津模式不提供这种配料';
        const message = this.cooking.add(id, this.inventory, this.flipperActive && !!this.target);
        return this.profile.mode === 'tianjin' ? message.replace('薄脆', '果篦儿') : message;
    }
    makeRecipe() {
        if (this.tutorial)
            return { batter: 1, egg: 1, sweet: 1, crisp: 1 };
        if (this.guidedOrder) {
            const recipe = { batter: 1, egg: this.openingCompleted === 3 ? 2 : 1, sweet: 1, crisp: 1 };
            if (this.openingCompleted >= 1)
                recipe.scallion = 1;
            if (this.openingCompleted === 1)
                recipe.cilantro = 1;
            return recipe;
        }
        const egg = this.random() < .3 ? 2 : 1;
        const recipe = { batter: 1, egg, sweet: 1 };
        if (this.profile.mode === 'tianjin') {
            recipe[this.random() < .5 ? 'youtiao' : 'crisp'] = this.random() < .3 ? 2 : 1;
            for (const id of ['scallion', 'cilantro', 'chili'])
                if (this.random() < .4)
                    recipe[id] = 1;
        }
        else {
            const protein = ['ham', 'pork', 'sausage', 'chicken'][Math.floor(this.random() * 4)];
            recipe[protein] = this.random() < .2 ? 2 : 1;
            for (const id of ['scallion', 'sesame', 'crisp', 'lettuce', 'chili', 'cilantro'])
                if (this.random() < .35)
                    recipe[id] = this.random() < .15 ? 3 : 1;
        }
        return recipe;
    }
    newCustomer() {
        // Schedule every arrival here, including the interval after the first guest.
        this.spawn = this.story?.rush ? 3 : this.profile.shop ? 5 : 9;
        if (this.guidedOrder && this.customers.length)
            return;
        const slot = this.story?.nextSlot(this.customers);
        const special = slot !== undefined && !this.guidedOrder ? this.story?.ticket(slot) : undefined;
        const recipe = special?.recipe ?? this.makeRecipe();
        const look = special?.look ?? (this.guidedOrder ? [1, 0, 2, 1][this.openingCompleted] : (this.serial + 1) % 3);
        const max = 100 * patienceMultiplier(this.profile);
        const c = { id: ++this.serial, look, storySlot: slot, recipe, patience: max, max, noCilantro: (!this.guidedOrder || this.openingCompleted >= 2) && !recipe.cilantro };
        if (this.tutorial)
            c.noCilantro = true;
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
        return this.customers.find(c => !this.panOrders.some((id, i) => i !== this.activePan && id === c.id && this.pans[i].stage !== 'empty')) || this.customers[0];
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
        return true;
    }
    serve() {
        const p = this.cooking, c = this.target;
        if (p.stage !== 'bagged' || !c || this.ended || this.paused) {
            this.message = '先折叠装袋，再点顾客交餐';
            return false;
        }
        const actual = { ...p.ingredients }, taste = { doneness: p.doneness, salty: p.salty };
        const correct = foods.every(([id]) => (c.recipe[id] || 0) === (actual[id] || 0));
        const refused = taste.doneness === 'raw' || taste.doneness === 'charred', accepted = correct && !refused;
        const cleanOrder = accepted && taste.doneness === 'ready' && !taste.salty;
        const base = 8 + Object.values(c.recipe).reduce((sum, n) => sum + (n || 0), 0);
        const normalPrice = correct ? Math.round(base * (.8 + .2 * this.servingWarmth / 100)) : 3;
        const toastedPrice = taste.doneness === 'scorched' ? Math.max(1, Math.round(normalPrice * (.78 - .35 * p.charring))) : normalPrice;
        const mealPrice = refused ? 0 : Math.max(1, toastedPrice - (taste.salty ? Math.max(1, Math.round(normalPrice * .1)) : 0));
        const rating = refused ? 0 : Math.max(5, (correct ? Math.round(65 + 25 * c.patience / c.max + 10 * this.servingWarmth / 100) : 20) - (taste.salty ? 7 : 0) - (taste.doneness === 'scorched' ? 19 : 0));
        this.streak = cleanOrder && !this.tutorial ? this.streak + 1 : 0;
        this.bestStreak = Math.max(this.bestStreak, this.streak);
        if (cleanOrder && !this.tutorial) {
            this.cleanServed++;
            this.profile.recordStreak = Math.max(this.profile.recordStreak, this.streak);
        }
        const chain = Math.max(0, this.streak - 1), bonus = Math.min(4, chain) * 10;
        const earned = this.tutorial ? 0 : mealPrice + Math.min(5, chain);
        this.bonusPoints += bonus;
        this.reaction = { customer: c, actual, taste, earned, bonus, slot: this.customers.indexOf(c), age: 0 };
        if (!this.tutorial) {
            this.money += earned;
            rewardService(this.profile, earned, accepted);
        }
        else if (accepted)
            this.profile.tutorial = true;
        if (accepted)
            this.story?.record(c);
        if (accepted && this.guidedOrder)
            this.openingCompleted++;
        this.served++;
        this.ratings.push(rating);
        const remark = customerComment(c, actual, taste), zh = getLanguage() === 'zh';
        if (this.tutorial)
            this.message = accepted ? (zh ? '完成练习，准备正式开摊！' : 'Practice complete!') : remark;
        else {
            const receipt = zh ? `实收 ¥${earned} · 满意度 ${rating}` : `Earned ¥${earned} · Rating ${rating}`;
            this.message = receipt + (!correct ? ' · ' + recipeFeedback(c.recipe, actual) : '') + (bonus ? (zh ? ` · 连单 +${bonus} 分` : ` · Combo +${bonus} pts`) : '');
        }
        this.customers = this.customers.filter(v => v.id !== c.id);
        this.panOrders[this.activePan] = 0;
        this.next = this.freeCustomer()?.id || 0;
        this.cooking = this.newPan();
        if (this.theft?.customer === c.id)
            this.theft = null;
        if ((this.openingService || (this.story && !this.story.complete)) && !this.tutorial && !this.customers.length)
            this.newCustomer();
        return accepted;
    }
    get flipperActive() { return !this.tutorial && this.profile.flipperOwned && this.profile.flipperOn; }
    get swatterActive() { return !this.tutorial && this.profile.kitchenOwned.includes('swatter') && this.profile.kitchenEnabled.includes('swatter'); }
    slap() { if (this.paused || this.ended || !this.theft || this.theft.slapped)
        return false; this.theft.reach = theftReach(this.theft.remaining); this.theft.slapped = true; this.theft.remaining = .65; this.message = this.swatterActive ? '啪！苍蝇拍护住了食材' : '叮！夹子收回去，想吃得先点单！'; return true; }
    tick(dt) {
        if (!this.started || this.ended || this.paused || !Number.isFinite(dt) || dt <= 0)
            return;
        dt = Math.min(dt, .1);
        if (this.reaction && (this.reaction.age += dt) > 2.8)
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
        this.time = Math.max(0, this.time - dt);
        this.inventory.tick(dt);
        for (const [index, pan] of this.pans.entries()) {
            tickRotor(this, dt, pan);
            pan.tick(dt);
            const order = index === this.activePan ? this.target : this.customers.find(c => c.id === this.panOrders[index]);
            if (this.flipperActive && order)
                pan.flip(order.recipe.egg);
        }
        this.spawn -= dt;
        if (this.customers.length < (this.profile.shop ? 5 : 3) && this.spawn <= 0) {
            this.newCustomer();
        }
        for (const c of this.customers)
            c.patience -= dt * (c.id === this.next?.valueOf() ? .72 : .38);
        const leaving = this.customers.filter(c => c.patience <= 0);
        this.lost += leaving.length;
        if (leaving.length)
            this.streak = 0;
        for (const c of leaving)
            this.ratings.push(0);
        this.customers = this.customers.filter(c => c.patience > 0);
        if (this.theft && !this.customers.some(c => c.id === this.theft.customer))
            this.theft = null;
        if (!this.customers.some(c => c.id === this.next))
            this.next = this.freeCustomer()?.id || 0;
        if (!this.guidedOrder)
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
            if (attempt.remaining <= 0) {
                if (!attempt.slapped) {
                    const id = attempt.food;
                    this.inventory.take(id, Math.min(2, this.inventory.stock[id]));
                    this.message = '哎呀，被顺走两份小料！';
                }
                this.theft = null;
            }
        }
        if (!this.time)
            this.ended = true;
    }
    get warmingActive() { return !this.tutorial && this.profile.warmerOwned && this.profile.warmerOn; }
    get servingWarmth() { const grace = this.warmingActive ? 15 : 3; return Math.max(35, 100 - Math.max(0, this.cooking.foldTime - grace) * 5); }
    get satisfaction() { return this.ratings.length ? Math.round(this.ratings.reduce((a, b) => a + b, 0) / this.ratings.length) : 100; }
}
export function recipeText(c) { return foods.filter(([id]) => id !== 'batter' && c.recipe[id]).map(([id, label]) => `${foodLabel(id)} ×${c.recipe[id]}`).join(' · '); }
