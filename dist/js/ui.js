import { foodLabel, getLanguage } from './i18n.js';
import { regularName } from './systems/regulars.js';
import { rotorWorking } from './systems/equipment.js';
import { foods, cookTimes, stockCapacity, isPlain, theftReach, gripAt, foldTarget, missingBrush } from './systems/game.js';
import { stockContact } from './render/counter.js';
import { receiptLine, stampName, stampLevels } from './systems/receipt.js';
import { decorations } from './systems/progress.js';
import { circleToPour, wantsHerbPair } from './systems/first.js';
export { foldTarget };
export function rushGoalText(g, zh) {
    const pace = g.pace;
    if (!pace)
        return zh ? '挑战得分' : 'Rush score';
    const delta = pace.delta;
    if (g.reaction && delta && g.cooking.stage === 'empty') {
        // A faster miss must not look like a lead. Compare points first.
        if (delta.points < 0)
            return zh ? '同单差 ' + (-delta.points) + ' 分' : delta.points + ' vs best';
        if (!g.reaction.points)
            return zh ? '同单失手' : 'Missed order';
        if (delta.points > 0)
            return zh ? '同单 +' + delta.points + ' 分' : '+' + delta.points + ' vs best';
        if (delta.seconds !== 0) {
            const seconds = Math.abs(delta.seconds).toFixed(1);
            return zh ? '同单' + (delta.seconds > 0 ? '快 ' : '慢 ') + seconds + ' 秒' : seconds + 's ' + (delta.seconds > 0 ? 'ahead' : 'behind');
        }
        return zh ? '追平同单' : 'On pace';
    }
    const chase = g.rush && !g.ended && g.target && pace.chase(g.rush.orders, g.rush.duration - g.time);
    if (chase) {
        if (chase.missed)
            return zh ? '这单可追分' : 'Chance to gain!';
        const seconds = Math.abs(chase.seconds).toFixed(1);
        if (!g.rushLive)
            return zh ? '首单目标 ' + seconds + ' 秒' : 'First goal ' + seconds + 's';
        if (chase.seconds < 0)
            return zh ? '同单慢 ' + seconds + ' 秒' : seconds + 's behind';
        return zh ? '追平还剩 ' + seconds + ' 秒' : 'Match in ' + seconds + 's';
    }
    const { target, remaining, personal } = pace.goal;
    if (personal)
        return zh ? '差 ' + remaining + ' 分破纪录' : remaining + ' to beat best';
    return zh ? '目标 ' + target + ' 分' : 'Goal ' + target;
}
export function rushResultText(g, zh) {
    if (!g.pace || !g.rush)
        return '';
    if (!g.rush.orders)
        return zh ? '先试一张甜酱薄脆，刷满能拿 150 分起' : 'Try a fully brushed crisp for 150+';
    const missed = g.pace.firstMiss;
    if (missed)
        return zh ? '第 ' + missed + ' 单没得分，下次看准配料和火候' : 'Order ' + missed + ' scored 0. Check toppings and heat.';
    if (g.rush.perfect < g.rush.correct)
        return zh ? '下次刷满蛋和酱，每单多拿 50 分' : 'Cover the egg and sauce for +50';
    if (g.rush.correct < g.rush.orders)
        return zh ? '先对小票，连对两单多拿 10 分' : 'Check each ticket for a +10 chain';
    const goal = g.pace.goal;
    if (goal.personal)
        return zh ? '再拿 ' + goal.remaining + ' 分，刷新纪录' : 'Just ' + goal.remaining + ' points from a record';
    return zh ? '再拿 ' + goal.remaining + ' 分，冲到 ' + goal.target + ' 分' : goal.remaining + ' more points to reach ' + goal.target;
}
export function coatingStatus(p, zh) {
    const egg = p.stage === 'egg' && p.eggLayers.length;
    const sauce = ['flipped', 'folding', 'folded'].includes(p.stage) && p.activeSauce;
    if (!egg && !sauce && p.stage !== 'batter')
        return null;
    const value = egg ? p.eggSpread : sauce ? p.sauce : p.spread;
    const label = egg ? (zh ? '摊蛋' : 'Egg') : sauce ? (zh ? '刷酱' : 'Sauce') : (zh ? '面糊' : 'Batter');
    const missing = sauce && value === 1 && missingBrush(p);
    const text = label + ' ' + Math.floor(value * 100) + '%' + (missing ? (missing === 'chili' ? (zh ? ' · 还缺辣' : ' · Add chili') : (zh ? ' · 还缺甜' : ' · Add sweet')) : value === 1 ? ' ✓' : '');
    return { text, value };
}
export function coatingReview(r, zh) {
    const { egg, sauce, full } = r.craft;
    if (full || (!r.points && (!r.earned || r.receipt.deductions.some(d => d.reason !== 'cold'))))
        return '';
    const gaps = [];
    if (egg !== null && egg < 1)
        gaps.push((zh ? '蛋 ' : 'Egg ') + Math.floor(100 * egg) + '%');
    if (sauce !== null && sauce < 1)
        gaps.push((zh ? '酱 ' : 'Sauce ') + Math.floor(100 * sauce) + '%');
    if (!gaps.length && sauce === 1)
        return zh ? '双酱各刷一笔' : 'Brush with both sauces';
    return gaps.join(' · ');
}
export function serviceLine(g, r, zh) {
    if (!g.rush)
        return receiptLine(r, zh);
    if (!r.points)
        return zh ? '本单 0 分 · 再来一张！' : '0 points · Try the next one!';
    const combo = Math.min(5, g.rush.chain - 1) * 10, skill = r.craft.full ? 50 : 0, speed = r.points - 100 - combo - skill;
    return ['+' + r.points + (zh ? ' 分' : ' pts'), skill ? (zh ? '涂满 +50' : 'Full +50') : '', speed ? (zh ? '快手 +' : 'Speed +') + speed : '', combo ? (zh ? '连单 +' : 'Chain +') + combo : ''].filter(Boolean).join(' · ');
}
export function showReview(g) {
    // The next pan is playable immediately. Don't keep pitching it once the
    // player has accepted it, or change the duration in the timed challenge.
    return !!g.rush || g.tutorial || g.cooking.stage === 'empty';
}
// At most one achievable reward on the next real service. A previously
// earned sticker, a skipped streak or a practice ticket cannot promise one.
export function nextReward(g, zh) {
    if (!g.started || g.tutorial || g.rush || g.ended || g.guidedOrder || !g.target || g.cooking.stage !== 'empty')
        return '';
    const stamp = stampLevels.find(n => n === g.streak + 1 && n > g.profile.recordStreak);
    if (stamp)
        return zh ? '再连对 1 张 · ' + stampName(stamp, true) : 'Chain +1 · ' + stampName(stamp, false);
    const { events, festival, owned } = g.profile;
    if (events[festival] === 5 && !owned.includes(festival + '-reward')) {
        const gift = decorations.find(d => d.id === festival + '-reward');
        return zh ? '再做对 1 张 · 得' + gift.zh.split(' · ').pop() : '1 more · ' + gift.en.split(' · ').pop();
    }
    return '';
}
export function serviceBadge(g, r, zh) {
    if (g.rush || g.tutorial)
        return '';
    if (g.soldOut && g.streak === 2 && g.profile.recordStreak < 3)
        return zh ? '明早再对一张拿贴纸' : '1 more tomorrow for ★';
    if (r.goalHit)
        return (zh ? '✓ 目标达成' : '✓ Goal met') + (r.stamp ? ' · ★ ' + stampName(r.stamp, zh) : '');
    if (r.stamp)
        return '★ ' + stampName(r.stamp, zh) + (r.bonus ? '  ·  +' + r.bonus + (zh ? ' 连单分' : ' combo pts') : '');
    if (r.receipt.special)
        return zh ? '招牌做对啦！' : 'House special!';
    if (g.target?.special && r.customer.storySlot === 0 && g.story?.step === 2) {
        return g.target.special === 'egg' ? (zh ? '同事来了，试试双蛋同摊' : 'Next · Twin eggs') : (zh ? '同事来了，试试双脆咔嚓' : 'Next · Snap crisps');
    }
    if (r.customer.storySlot === 0 && g.openingMove === 'herbs' && g.streak === 1) {
        return (zh ? '下一张最高 ¥' : 'Next up to ¥') + g.openingCeiling + (zh ? ' · 连对有小费' : ' · Chain tip!');
    }
    const combo = r.bonus ? '+' + r.bonus + (zh ? ' 连单分' : ' combo pts') : '';
    if (combo && g.streak === 2 && g.profile.recordStreak < 3 && g.openingMove === 'sweep') {
        return combo + (zh ? ' · 再对一张拿贴纸' : ' · 1 more for ★');
    }
    return combo;
}
export function serviceStats(g, step, zh) {
    const seconds = Math.ceil(g.time);
    const clock = Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
    if (g.rush)
        return [[zh ? '挑战得分' : 'Rush score', String(g.rush.score)], ['剩余时间', g.rushLive ? clock : zh ? '倒糊开表' : 'Pour to start'], [zh ? '连续出餐' : 'Chain', '×' + g.rush.chain]];
    if (g.roster) {
        const { left } = g.roster;
        const title = left === 0 ? (zh ? '全部送达' : 'All served') : left === 1 ? (zh ? '最后一位' : 'Last guest') : (zh ? '今日顾客' : 'Today’s guests');
        const count = left === 0 ? (zh ? '收摊啦' : 'All done') : left === 1 ? (zh ? '送完收摊' : 'Auto-close') : (zh ? '还剩 ' + left + ' 位' : left + ' left');
        return [['今日收入', '¥ ' + g.money], [title, count], ['顾客满意', g.ratings.length ? g.satisfaction + '%' : '—']];
    }
    return [['今日收入', '¥ ' + g.money], [g.tutorial ? '新手练习' : '剩余时间', g.tutorial ? step + ' / ' + tutorialStepCount : clock], ['顾客满意', g.ratings.length ? g.satisfaction + '%' : '—']];
}
// Use the same projection for the zoomed-in griddle and pointer coordinates.
export const trialView = { x: 332, y: 322, w: 640, h: 360 };
export function trialPoint(u, v) {
    return { x: trialView.x + u * trialView.w, y: trialView.y + v * trialView.h };
}
export const griddle = { x: 640, y: 505, rx: 205, ry: 94 };
export function insideGriddle(x, y) { return ((x - griddle.x) / griddle.rx) ** 2 + ((y - griddle.y) / griddle.ry) ** 2 <= 1; }
export function rimGrab(p) {
    const edge = Math.abs(p.x - griddle.x);
    return edge >= griddle.rx - 2 && edge <= griddle.rx + 49 && Math.abs(p.y - griddle.y) <= 54;
}
export function rimSweep(start, end) {
    const inward = (end.x - start.x) * Math.sign(griddle.x - start.x);
    return rimGrab(start) && inward >= 74 && Math.abs(end.y - start.y) < 65 && insideGriddle(end.x, end.y);
}
export class CrispSnap {
    constructor(pan, guest) {
        this.pan = pan;
        this.guest = guest;
        this.origin = null;
        this.done = false;
    }
    // The initial press already added one piece. A single tap must always
    // stay a single tap, even on tickets that ask for two.
    static start(g) {
        return !g.rush && !g.tutorial && g.target?.recipe.crisp === 2 &&
            g.cooking.ingredients.crisp === 1 && g.inventory.stock.crisp > 0 && g.cooking.stage === 'flipped' ?
            new CrispSnap(g.cooking, g.target.id) : null;
    }
    get aimed() { return !!this.origin; }
    advance(g, point) {
        if (this.done || this.pan !== g.cooking || g.target?.id !== this.guest ||
            !g.started || g.ended || g.paused || this.pan.stage !== 'flipped' ||
            this.pan.ingredients.crisp !== 1 || !g.inventory.stock.crisp) {
            this.done = true;
            return false;
        }
        const { x, y } = point;
        if (!insideGriddle(x, y)) {
            this.origin = null;
            return false;
        }
        if (!this.origin) {
            if (Math.abs(x - 640) < 46 && Math.abs(y - 502) < 46)
                this.origin = { x, y };
            return false;
        }
        if (Math.abs(y - this.origin.y) > 48) {
            this.origin = null;
            return false;
        }
        if (Math.abs(x - this.origin.x) < 72 || Math.abs(x - 640) < 66)
            return false;
        this.done = true;
        const stock = g.inventory.stock.crisp;
        g.addFood('crisp');
        if (g.inventory.stock.crisp !== stock - 1)
            return false;
        this.pan.snappedFor = this.guest;
        return true;
    }
}
// The ordinary inward stroke always flips. Keeping that same finger down
// through the centre and drawing the blade back under the pancake is optional.
export class FlipReturn {
    constructor(pan, guest, side) {
        this.pan = pan;
        this.guest = guest;
        this.side = side;
        this.finished = false;
        this.reached = false;
    }
    static start(g, from, to) {
        return g.catchAvailable && g.target && g.cooking.canFlip(g.requiredEggs) && rimSweep(from, to) ?
            new FlipReturn(g.cooking, g.target, Math.sign(from.x - griddle.x)) : null;
    }
    live(g) {
        return !this.finished && g.catchAvailable && this.pan === g.cooking && this.guest === g.target &&
            this.pan.stage === 'flipped' && this.pan.flippedFor <= FlipReturn.windowSeconds && !this.pan.caughtFor;
    }
    advance(g, p) {
        const depth = (p.x - griddle.x) * this.side;
        if (!this.live(g) || !Number.isFinite(p.x + p.y) || Math.abs(p.y - griddle.y) > 64 || Math.abs(depth) > 266) {
            this.finished = true;
            return false;
        }
        if (depth <= FlipReturn.reach)
            this.reached = true;
        if (!this.reached || depth < FlipReturn.back)
            return false;
        this.finished = true;
        this.pan.caughtFor = this.guest.id;
        return true;
    }
}
FlipReturn.windowSeconds = .95;
FlipReturn.reach = 48;
FlipReturn.back = 139;
// Only a stroke which already touched the iron can use the small lip.
// Leaving it completely still breaks contact and prevents a painted bridge.
export function brushContact(p) {
    const r = Math.hypot((p.x - 640) / 205, (p.y - 505) / 94);
    if (!Number.isFinite(r) || r > 1.12)
        return null;
    if (r <= 1)
        return p;
    return { x: 640 + (p.x - 640) * .998 / r, y: 505 + (p.y - 505) * .998 / r };
}
// A swift tray-to-iron motion can pass through the centre between samples.
// Project the contact onto that actual path. The player still has to pull
// the shell apart and return to the yolk to start spreading the egg.
const eggDistance = (p) => Math.hypot(p.x - 640, (p.y - 502) * 1.45);
export function carriedEggContact(start, end) {
    if (!insideGriddle(end.x, end.y))
        return null;
    const dx = end.x - start.x, dy = (end.y - start.y) * 1.45;
    const k = Math.max(0, Math.min(1, ((640 - start.x) * dx + (502 - start.y) * 1.45 * dy) / (dx * dx + dy * dy || 1)));
    const x = start.x + k * dx, y = start.y + k * (end.y - start.y);
    return eggDistance({ x, y }) < 34 ? { x, y } : null;
}
// The first contact cracks the shell once. While a tray drag is still
// approaching the centre, move its anchor to the closest point the finger
// actually reached. Otherwise slow drags leave the yolk on the entry rim.
export function carryEgg(pan, from, to, crack) {
    const held = pan.heldEgg;
    if (!held)
        return false;
    const hit = carriedEggContact(from, to);
    if (held.phase === 'held')
        return !hit || crack(hit);
    if (!hit || pan.eggGrabX === null)
        return false;
    if (eggDistance(hit) < eggDistance(held)) {
        held.x = pan.eggGrabX = hit.x;
        held.y = hit.y;
    }
    return true;
}
export function yolkCrossing(start, end, yolk) {
    // A fast return through the yolk can fall between two pointer samples.
    if (!insideGriddle(start.x, start.y) || !insideGriddle(end.x, end.y))
        return null;
    const dx = end.x - start.x, dy = (end.y - start.y) * 2.2;
    const k = Math.max(0, Math.min(1, ((yolk.x - start.x) * dx + (yolk.y - start.y) * 2.2 * dy) / (dx * dx + dy * dy || 1)));
    const x = start.x + k * dx, y = start.y + k * (end.y - start.y);
    return Math.hypot(x - yolk.x, (y - yolk.y) * 2.2) < 38 ? { x, y } : null;
}
export function edgeDirection(start, end) {
    const across = Math.abs(end.x - start.x), up = start.y - end.y;
    if (Math.hypot(across, up) < 9)
        return 'pending';
    return up > across * 1.15 ? 'fold' : 'brush';
}
// A bag can pick up a complete pancake in one upward sweep. Keep the
// ordinary fold available even on an unfinished or deliberately wrong order.
export function canSweep(g) {
    const p = g.cooking;
    return g.started && !g.ended && !g.paused && !g.tutorial && p.canFold() && !missingBrush(p) && g.matchesTicket;
}
// The folded bundle is shorter than the full pancake. Keep the tool rail,
// the next pan and the ticket strip outside this direct pickup area.
export function onFold(p) {
    return Math.abs(p.x - 640) <= 125 && Math.abs(p.y - 503) <= 69;
}
// The bag has to touch the pancake. Interpolate at the crease so an angled
// throw to a guest is judged on the folding part of its path only.
export function sweepFold(p, from, to) {
    if (!Number.isFinite(from.x + from.y + to.x + to.y))
        return false;
    const edge = foldTarget.y, end = edge - 92;
    const cross = (y) => from.x + (to.x - from.x) * (from.y - y) / (from.y - to.y || 1);
    if (p.stage === 'flipped') {
        if (!insideGriddle(to.x, to.y) || to.y > edge || from.y < edge || to.y >= from.y)
            return false;
        if (!p.beginFold(cross(edge), edge))
            return false;
    }
    if (!p.foldDragging)
        return false;
    if (to.y <= end && from.y > end)
        return p.pullFold(cross(end), end);
    return p.pullFold(to.x, to.y);
}
const stations = {
    batter: { x: 18, y: 330, w: 148, h: 130 }, sweet: { x: 174, y: 370, w: 89, h: 81 }, chili: { x: 274, y: 370, w: 89, h: 81 },
    scallion: { x: 17, y: 469, w: 174, h: 67 }, cilantro: { x: 17, y: 543, w: 174, h: 65 }, sesame: { x: 17, y: 615, w: 174, h: 64 },
    egg: { x: 202, y: 466, w: 162, h: 107 }, crisp: { x: 203, y: 579, w: 157, h: 51 }, pork: { x: 203, y: 637, w: 157, h: 49 },
    chicken: { x: 944, y: 329, w: 314, h: 69 }, ham: { x: 944, y: 403, w: 314, h: 65 }, sausage: { x: 944, y: 473, w: 314, h: 65 },
    lettuce: { x: 944, y: 543, w: 314, h: 67 }, youtiao: { x: 944, y: 615, w: 314, h: 67 },
};
export function stationRect(index) { return stations[foods[index][0]]; }
// Require a deliberate entry into the other tray, not a tremor on its rim.
export function inHerbTray(food, x, y, box = stations[food]) {
    const u = (x - box.x) / box.w, v = (y - box.y) / box.h;
    return u >= .12 && u <= .88 && v >= .14 && v <= .86;
}
// Swiping up a wet, unfinished order paints the bottom instead of sealing
// the pancake with food still missing. The fold tool is always available.
export function brushBeforeFold(g) {
    const p = g.cooking;
    return p.stage === 'flipped' && !!p.activeSauce && p.sauce < 1 && !canSweep(g);
}
export function pullToGuest(p, from, to) {
    const grab = p.foldGrab;
    if (!grab)
        return false;
    const crease = grab.y - 92;
    if (from.y > crease && to.y < crease) {
        const x = from.x + (to.x - from.x) * (from.y - crease) / (from.y - to.y);
        return p.pullFold(x, crease);
    }
    return p.pullFold(to.x, to.y);
}
export const ticketSpace = { x: 386, y: 329, w: 508, h: 59 };
export const toolIds = ['scrape', 'flip', 'fold', 'bag', 'discard'];
export function toolRect(index) { return { x: 369 + index * 111, y: 631, w: 101, h: 51 }; }
// The last wet edges are the actual unpainted sectors. Never advance the
// dough from the hint, or assume the remaining two sectors are adjacent.
export function batterGaps(p) {
    if (p.stage !== 'batter' || p.spread < 14 / 16)
        return [];
    const gaps = [];
    p.batterSectors.forEach((painted, i) => { if (!painted)
        gaps.push(i); });
    return gaps;
}
// A short, skippable demonstration in the same coordinate system as input.
// These points are only drawn. They never enter the player's stroke history.
export function idleGesture(g, seconds, action = nextAction(g)) {
    if (!Number.isFinite(seconds) || seconds < 2.4 || !g.started || g.ended || g.paused)
        return null;
    const t = (seconds - 2.4) % 6;
    if (t >= 1.85)
        return null;
    const p = g.cooking, held = p.heldEgg, path = [];
    let duration = 1.38;
    const point = (x, y) => path.push({ x, y });
    if (held) {
        if (held.phase === 'held') {
            point(640, 490);
            point(640, 504);
        }
        else {
            point(held.x, held.y - 19);
            point(held.x + (held.x > 650 ? -89 : 89), held.y - 19);
        }
    }
    else if (action.focus.includes('flip') && g.catchAvailable && p.canFlip(g.requiredEggs) && !action.focus.includes('scrape')) {
        duration = 1.02;
        point(414, 505);
        point(640, 505);
        point(447, 505);
    }
    else if (action.focus.includes('fold:edge')) {
        point(foldTarget.x, foldTarget.y);
        point(foldTarget.x, foldTarget.y - 110);
    }
    else if (action.focus.includes('scrape')) {
        const gap = p.gapTarget;
        if (p.stage === 'batter') {
            const first = Math.max(0, p.batterSectors.indexOf(false)), small = batterGaps(p).length > 0;
            const angle = (first + .5) * Math.PI / 8;
            const steps = small ? 6 : 32;
            for (let i = 0; i <= steps; i++) {
                const a = angle + (small ? (i - 3) * .115 : i * Math.PI / 16);
                point(640 + 143 * Math.cos(a), 505 + 62 * Math.sin(a));
            }
        }
        else if (gap) {
            point(640 + (gap.x - 640) * .55, 502 + (gap.y - 502) * .55);
            point(gap.x, gap.y);
        }
        else if (p.stage === 'egg' && p.eggLayers.length && p.eggSpread < 1) {
            const egg = p.eggLayers.reduce((a, b) => a.spread <= b.spread ? a : b);
            point(egg.x, egg.y);
            for (const [width, height] of [[145, 63], [73, 32]]) {
                for (let i = 0; i <= 24; i++) {
                    const a = i * Math.PI / 12;
                    point(640 + Math.cos(a) * width, 502 + Math.sin(a) * height);
                }
            }
            point(640, 502);
        }
        else if (p.stage === 'flipped' && p.activeSauce) {
            point(510, 458);
            point(770, 458);
            point(813, 488);
            point(467, 488);
            point(469, 518);
            point(811, 518);
            point(766, 548);
            point(514, 548);
        }
    }
    if (path.length < 2)
        return null;
    const opacity = Math.min(1, t * 6, (1.85 - t) * 4);
    return { path, progress: Math.min(1, Math.max(0, (t - .16) / duration)), opacity };
}
export function nextAction(g, turn, queued = false) {
    if (g.soldOut) {
        const zh = getLanguage() === 'zh';
        return { step: 4, key: zh ? '正在结账' : 'Counting the till', detail: (zh ? '今日实收 ¥' : 'Today’s takings ¥') + g.money, focus: [], progress: 1 };
    }
    if (g.tutorial)
        return tutorialAction(g);
    if (turn?.live(g))
        return { step: 2, key: '回铲接饼', detail: turn.reached ? '别松手，拉回起手的锅边' : '保持按住，往饼心划', focus: [], progress: 0 };
    const p = g.cooking, c = g.target;
    if (p.heldEgg)
        return eggAction(g, 2);
    if (g.started && !g.ended && !c && (p.stage === 'empty' || p.stage === 'egg')) {
        const reserved = g.customers[0];
        return { step: p.stage === 'empty' ? 1 : 2, key: reserved ? '订单在另一口锅' : '等客人到摊',
            detail: reserved ? '点客人，回到接单的锅' : '客人来了再看订单加蛋', focus: reserved ? ['customer:' + reserved.id] : [], progress: 0 };
    }
    if (c && g.missedEgg && p.doneness !== 'charred') {
        const change = g.customers.length > 1;
        return { step: p.stage === 'flipped' ? 3 : 4, key: '翻面后不能补蛋', detail: p.stage === 'bagged' ? '点对的客人交餐，错单会折价' : change ? '点回原来的客人，或重做' : '可折价出餐，或点两次丢弃',
            focus: [], progress: 0 };
    }
    if (c && !g.guidedOrder && !g.rush && (p.stage === 'flipped' || p.stage === 'egg' && p.canFlip(g.requiredEggs))) {
        const flip = p.stage === 'egg', focus = flip ? ['flip'] : ['fold:edge'];
        if (p.doneness === 'charred')
            return { step: 3, key: '饼糊透了', detail: '点两次丢弃，重新摊一张', focus: ['discard'], progress: 0 };
        if (g.fixedExtra && !g.extraFilling && isPlain(c.recipe))
            return { step: flip ? 2 : 3, key: '白饼多放了料',
                detail: flip ? '可翻面折价卖，或点两次丢弃' : '可折价出餐，或点两次丢弃', focus, progress: 1 };
        if (p.doneness === 'scorched' && (flip || isPlain(c.recipe)))
            return { step: flip ? 2 : 3, key: '边缘焦了',
                detail: flip ? '快翻面，焦边没有小费' : '趁热出餐，焦边没有小费', focus, progress: 1 };
    }
    if (p.stage === 'empty') {
        if (!g.inventory.stock.batter && !g.rush)
            return { step: 1, key: '面糊用完了', detail: g.inventory.refill ? '补货车正在路上' : '点右侧老板补货', focus: ['boss'], progress: 0 };
        const move = g.openingMove;
        const pour = circleToPour(g);
        if (c && pour && g.catchAvailable && isPlain(c.recipe)) {
            return { step: 1, key: '白饼 · 回铲接饼', detail: '只摊面糊，翻面时试试回铲', focus: ['food:batter'], progress: 0 };
        }
        if (c?.special && pour)
            return { step: 1, key: c.special === 'egg' ? '招牌 · 双蛋同摊' : '招牌 · 双脆咔嚓',
                detail: c.special === 'egg' ? '绕圈起饼，两蛋一起摊满 +¥1' : '绕圈起饼，双脆一划放齐 +¥1', focus: ['food:batter'], progress: 0 };
        const [key, detail] = !pour ? ['倒入面糊', '从面糊壶拖到铁板，顺势绕圈'] :
            move === 'herbs' ? ['第 2 张 · 双料连撒', '摊好蛋，从葱花划到香菜'] :
                move === 'sweep' ? ['第 3 张 · 一笔出餐', '别放香菜，饼底上划递给老李'] :
                    move === 'eggs' ? ['第 4 张 · 双蛋同摊', '先打两颗蛋，再一起摊满'] :
                        ['摊开煎饼', '直接在锅里绕圈，也能从壶起手'];
        return { step: 1, key, detail, focus: ['food:batter'], progress: 0 };
    }
    if (p.stage === 'batter' && rotorWorking(g))
        return { step: 1, key: '自动摊开中', detail: '旋转刮板正在绕圈，可先接单或补货', focus: [], progress: p.spread };
    if (batterGaps(p).length)
        return { step: 1, key: '补齐饼边', detail: '沿发亮的缺口补一划', focus: ['scrape'], progress: p.spread };
    if (p.stage === 'batter')
        return { step: 1, key: '摊开煎饼', detail: '按住铁板绕圈移动，让面糊铺满', focus: ['scrape'], progress: p.spread };
    if (p.stage === 'egg') {
        if ((g.openingMove === 'eggs' || c?.special === 'egg') && g.needsEgg && p.eggSpread === 0)
            return {
                step: 2, key: p.eggLayers.length ? '再来一颗蛋' : '双蛋同摊', detail: '先打两颗蛋，再一起摊满', focus: ['food:egg'], progress: 0
            };
        if (c && !g.requiredEggs && !p.ingredients.egg) {
            return g.flipperActive ?
                { step: 2, key: '无蛋自动翻面', detail: '这单不加蛋，摊匀就会翻面', focus: [], progress: 1 } :
                { step: 2, key: '不用加蛋', detail: g.catchAvailable ? '锅边划到饼心，拉回接住 +¥2' : '从饼侧向内一铲，或点铲子翻面', focus: ['flip'], progress: 1 };
        }
        if (g.flipperActive && c) {
            if (g.needsEgg)
                return { step: 2, key: '按订单加蛋', detail: '摊匀所有鸡蛋后自动翻面', focus: ['food:egg'], progress: 0 };
            return { step: 2, key: '摊匀后自动翻面', detail: '从蛋黄开始拖动，小料翻面后也能加', focus: ['scrape'], progress: p.eggSpread };
        }
        if (g.needsEgg)
            return { step: 2, key: '按订单加蛋', detail: g.openingMove === 'herbs' ? '蛋拖到饼心，横拉开壳再划回来' : '点蛋盘拿蛋，饼面敲开，横拉蛋壳', focus: ['food:egg'], progress: 0 };
        if (p.eggLayers.length && p.eggSpread < 1) {
            const ready = p.canFlip(g.requiredEggs);
            return { step: 2, key: '抹匀鸡蛋', detail: ready ? '可以翻面了，补满蛋液有奖' : '从蛋黄起手，向饼边一圈圈摊开', focus: ready ? ['scrape', 'flip'] : ['scrape'], progress: p.eggSpread };
        }
        if (wantsHerbPair(g))
            return { step: 2, key: '双料连撒', detail: '从葱花划到香菜，也能分开点', focus: ['food:scallion', 'food:cilantro'], progress: 1 };
        const herbs = foods.filter(([id]) => ['scallion', 'sesame', 'cilantro'].includes(id) && (c?.recipe[id] || 0) > (p.ingredients[id] || 0)).map(([id]) => 'food:' + id);
        return herbs.length ? { step: 2, key: '撒上小料', detail: '现在撒煎出香味，翻面后也能加', focus: herbs, progress: 1 } :
            { step: 2, key: '可以翻面了', detail: g.catchAvailable ? '锅边划到饼心，拉回接住 +¥2' : '从饼侧向内一铲，或点铲子翻面', focus: ['flip'], progress: 1 };
    }
    if (p.stage === 'flipped') {
        const extra = g.extraFilling;
        if (extra)
            return { step: 3, key: '夹走多放的料', detail: '点小票里的红色食材，可取下一份', focus: ['order:' + extra], progress: 0 };
        if (c && isPlain(c.recipe) && !p.ingredients.egg) {
            if (g.protectRaw && canSweep(g) && p.doneness === 'raw')
                return { step: 3, key: '一笔出餐', detail: '饼底上划到客人，熟了自动递出', focus: ['fold:edge', 'bag'], progress: 0 };
            return p.doneness === 'raw' ?
                { step: 3, key: '白饼还没熟', detail: '等饼面变金黄再装袋，生饼不收钱', focus: [], progress: 0 } :
                { step: 3, key: '白饼可以折了', detail: '不用加料，从饼底向上折', focus: ['fold', 'fold:edge'], progress: 0 };
        }
        const needed = foods.filter(([id]) => id !== 'batter' && (c?.recipe[id] || 0) > (p.ingredients[id] || 0)).map(([id]) => 'food:' + id);
        const missing = missingBrush(p);
        if (missing && missing !== p.activeSauce && p.strokes.some(m => m.sauce === p.activeSauce)) {
            return { step: 3, key: '换一把酱刷', detail: missing === 'sweet' ? '点甜酱碗换刷，不会多加酱' : '点辣酱碗换刷，不会多加酱', focus: ['food:' + missing, 'order:' + missing], progress: p.sauce };
        }
        if (p.activeSauce && (missing || p.sauce < .65)) {
            if (p.sauce === 1 && missing)
                return { step: 3, key: '刷匀酱料', detail: '两种酱各刷一笔就能拿满涂奖励', focus: ['scrape'], progress: p.sauce };
            return sauceBrushAction(p.sauce, 3);
        }
        if (wantsHerbPair(g))
            return { step: 3, key: '双料连撒', detail: '从葱花划到香菜，也能分开点', focus: needed, progress: 0 };
        if (c?.recipe.crisp === 2 && !g.rush && !g.tutorial && needed.includes('food:crisp') &&
            needed.every(k => k === 'food:crisp') && !p.ingredients.crisp && g.inventory.stock.crisp >= 2) {
            return { step: 3, key: '双脆咔嚓', detail: getLanguage() === 'zh' ? '拖' + foodLabel('crisp', g.profile.mode === 'tianjin') + '到饼心，再横划' : 'Drag to center, then swipe across', focus: needed, progress: 0 };
        }
        if (!needed.length && canSweep(g) && g.openingMove === 'sweep') {
            return { step: 3, key: '一笔出餐', detail: '从饼底向上划到老李，松手递出', focus: ['fold:edge'], progress: 0 };
        }
        if (!needed.length && canSweep(g) && (!p.activeSauce || p.sauce === 1) && (g.rush || g.served)) {
            return { step: 3, key: '向上折饼', detail: '从饼底上划到客人，或用纸袋递出', focus: ['fold:edge', 'bag'], progress: 0 };
        }
        return { step: 3, key: needed.length ? '补齐订单配料' : '向上折饼', detail: needed.length ? '发光的食材是这张订单还缺的' : p.activeSauce && p.sauce < 1 ? '可直接上折，也能补满酱面拿奖励' : '按住饼的下沿，向上拖拢', focus: needed.length ? needed : ['fold', 'fold:edge'], progress: 0 };
    }
    const missed = g.foldOmissions;
    if (missed.length && !p.foldDragging) {
        const id = missed[0], name = foodLabel(id, g.profile.mode === 'tianjin'), zh = getLanguage() === 'zh';
        if (missed.some(food => !g.inventory.stock[food])) {
            if (g.rush)
                return { step: 3, key: '还缺配料', detail: '食材用完了，点两次丢弃重做', focus: ['discard'], progress: 0 };
            return { step: 3, key: '还缺配料', detail: g.inventory.refill ? '补货车正在路上' : '点右侧老板补货', focus: ['boss'], progress: 0 };
        }
        return { step: 3, key: '还缺配料', detail: zh ? '点' + name + '，展开补上' : 'Tap ' + name + ' to unfold and add it',
            focus: [...missed.map(food => 'food:' + food), 'fold'], progress: 0 };
    }
    if (p.stage === 'folding')
        return foldAction(g);
    if (g.canPressFold)
        return { step: 4, key: queued ? '熟了自动递出' : '再烙一会儿',
            detail: queued ? '按住饼身，加快烙熟' : '按住饼身加热，上拖给客人', focus: [], progress: p.heat / cookTimes.ready };
    if (p.stage === 'folded' && g.protectRaw && p.doneness === 'raw')
        return queued ?
            { ...waitForHeat(g), detail: '熟了自动递出' } : waitForHeat(g);
    if (p.stage === 'folded')
        return { step: 4, key: p.foldTime < .22 ? '正在折叠' : '装进纸袋', detail: p.foldTime < .22 ? '稍等一下，热煎饼马上包好' : g.canCarryFold ? '直接把饼拖给客人，或点纸袋' : '点击纸袋，或把纸袋拖给顾客', focus: p.foldTime < .22 ? [] : ['bag'], progress: Math.min(1, p.foldTime / .22) };
    return { step: 5, key: '交给这位顾客', detail: '点击橙色名牌的顾客交餐', focus: g.target ? ['customer:' + g.target.id] : [], progress: 1 };
}
export function ingredientStatus(g, id) { const expected = g.target?.recipe[id] || 0, actual = g.cooking.ingredients[id] || 0; return actual > expected ? 'extra' : actual >= expected && expected > 0 ? 'done' : 'needed'; }
// Both layouts reserve two lines for requests. Keep quantities next to the
// food even on tickets with two special requests and an extra topping.
// C02. Each short ticket reads its own pan and guest. In particular the
// background egg, sauce and heat checks must not call active-pan getters.
function panNextStep(p, c, tianjin, zh) {
    const words = (cn, en, compact = en) => ({ state: zh ? cn : en, short: zh ? cn : compact, need: undefined });
    const ingredient = (id, n = 1) => {
        const label = foodLabel(id, tianjin);
        const full = n > 1 ? label + ' ×' + n : label;
        const brief = zh ? full : id === 'scallion' ? 'Onion' : id === 'sweet' ? 'Sweet' : id === 'chili' ? 'Chili' :
            id === 'egg' && n > 1 ? '2 eggs' : id === 'crisp' && n > 1 ? '2 pcs' : full;
        return { state: full, short: brief, need: id };
    };
    if (p.stage === 'empty')
        return ingredient('batter');
    if (p.stage === 'batter')
        return words('摊糊', 'Spread');
    const missing = (id) => (c.recipe[id] || 0) - (p.ingredients[id] || 0);
    const eggs = missing('egg');
    if (p.stage === 'egg') {
        if (p.heldEgg)
            return p.heldEgg.phase === 'held' ? words('敲开', 'Crack') : words('拉壳', 'Pull');
        if (eggs > 0)
            return ingredient('egg', eggs);
        if (eggs < 0)
            return words('多蛋', 'Extra egg', 'Extra');
        if (p.ingredients.egg && p.eggSpread < 1)
            return words('抹蛋', 'Spread egg', 'Spread');
        return words('翻面', 'Flip');
    }
    if (p.stage === 'bagged')
        return words('交餐', 'Serve');
    if (eggs !== 0)
        return words('换单', 'Reassign', 'Swap');
    if (p.stage === 'flipped' && p.activeSauce && (p.sauce < .65 || missingBrush(p)))
        return words('刷匀', 'Brush');
    for (const [id] of foods) {
        const n = missing(id);
        if (id !== 'batter' && n > 0)
            return ingredient(id, n);
    }
    if (foods.some(([id]) => missing(id) < 0))
        return words('多料', 'Extra');
    if (p.stage === 'folded')
        return p.doneness === 'raw' ? words('烙熟', 'Heat') : words('装袋', 'Pack');
    return words('折叠', 'Fold');
}
export function panTicketView(g) {
    const zh = getLanguage() === 'zh';
    return g.panTickets().map(({ index, pan: p, customer: c, preview, departed }) => {
        const guest = c?.regular ? regularName(c.regular.id, zh) : c ? (zh ? ['学生', '骑手', '老李'] : ['Student', 'Rider', 'Mr Li'])[c.look] : '';
        const number = index + 1;
        const name = (zh ? '锅' : 'Pan ') + number;
        const heat = p.stage !== 'empty' && p.stage !== 'bagged' && p.heat >= p.scorchAt - 8;
        const hazard = !heat ? '' : p.doneness === 'charred' ? (zh ? '糊透' : 'Burnt') : p.doneness === 'scorched' ? (zh ? '焦边' : 'Scorched') : (zh ? '快焦' : 'Hot!');
        const reroute = departed || !c && p.stage !== 'empty';
        const waiting = reroute ? (zh ? '待改派' : 'Reassign') : (zh ? '等客' : 'Wait');
        const step = c ? panNextStep(p, c, g.profile.mode === 'tianjin', zh) : { state: waiting, short: reroute && !zh ? 'Swap' : waiting, need: undefined };
        const state = hazard || step.state, short = hazard ? (hazard === 'Scorched' ? 'Scorch' : hazard) : step.short;
        const diet = c?.noCilantro ? (zh ? '不加香菜' : 'No cilantro') : '';
        const changed = departed ? (zh ? '客人离开，需改派' : 'Guest left, check the new order') : '';
        const label = [name, changed, c ? guest + ' #' + c.id : '', diet, hazard, step.state].filter(Boolean).join(' · ');
        return { index, number, name, guest, id: c?.id, look: c?.look, preview, state, short, need: step.need,
            heat, reroute, label, selected: index === g.activePan };
    });
}
export function ticketHeader(g, zh) {
    const target = g.target;
    const r = target.recipe, added = g.cooking.ingredients;
    const doubleEgg = r.egg === 2, crisps = r.crisp || 0;
    const eggText = doubleEgg ? (zh ? '双蛋' : crisps > 1 ? '2 eggs' : 'Double egg') : '';
    const crispText = crisps < 2 ? '' : zh ? (crisps === 2 ? '双脆' : '三脆') : crisps === 2 && !doubleEgg ? 'Double crisp' : crisps + ' crisps';
    const avoid = target.noCilantro && !g.tutorial;
    let missing = 0, extra = 0;
    for (const [id] of foods) {
        if (id === 'batter')
            continue;
        const diff = (r[id] || 0) - (added[id] || 0);
        if (diff > 0)
            missing += diff;
        if (diff < 0)
            extra -= diff;
    }
    if (isPlain(r))
        return { top: zh ? '白饼一张' : 'Plain', bottom: extra ? (zh ? '多放 ' + extra + ' 份' : extra + ' extra') : (zh ? '不加蛋和料' : 'No toppings'), alert: true };
    const top = [!r.egg ? (zh ? '不要鸡蛋' : 'No egg') : eggText, crispText].filter(Boolean).join(' + ') || (zh ? '当前订单' : 'Order');
    const bottom = avoid ? (zh ? '不要香菜' : 'No cilantro') : extra ? (zh ? '多放 ' + extra + ' 份' : extra + ' extra') : missing ? (zh ? '还缺 ' + missing + ' 份' : missing + ' to add') : (zh ? '配料已齐' : 'All set');
    return { top, bottom, alert: avoid || extra > 0 || !r.egg };
}
export function ticketMark(g, id) {
    const count = g.cooking.ingredients[id] || 0, need = g.target?.recipe[id] || 0;
    return count > need ? '! +' + (count - need) : count === need ? '✓ ' + count + '/' + need : count + '/' + need;
}
function waitForHeat(g) { return { step: g.tutorial ? 10 : 4, key: '再烙一会儿', detail: '等饼面金黄就能装袋', focus: [], progress: Math.min(1, g.cooking.heat / cookTimes.ready) }; }
export function toolEnabled(g, id) { const p = g.cooking; if (p.heldEgg)
    return id === 'discard'; return id === 'discard' ? p.stage !== 'empty' : id === 'scrape' ? ['batter', 'egg', 'flipped'].includes(p.stage) : id === 'flip' ? p.canFlip(g.requiredEggs, g.tutorial) : id === 'fold' ? (['folding', 'folded'].includes(p.stage) || p.canFold()) : id === 'bag' ? p.stage === 'folded' && p.foldTime >= .22 && !(g.protectRaw && p.doneness === 'raw') : true; }
export function customerX(index, shop) { return shop ? 373 + index * 137 : 445 + index * 190; }
export function eggAction(g, step) { const egg = g.cooking.heldEgg; return { step, key: egg.phase === 'held' ? '敲开鸡蛋' : '拉开蛋壳', detail: egg.phase === 'held' ? '点饼面中央敲蛋，再按住向两侧拉开' : '按住蛋壳，向左或右拉开', focus: [egg.phase === 'held' ? 'egg:crack' : 'egg:open'], progress: 0 }; }
export function sauceBrushAction(progress, step) { return { step, key: '刷匀酱料', detail: step === 7 ? '上中下横刷，刷满整张饼' : '横刷补空白，刷满有奖，随时可收手', focus: ['scrape'], progress }; }
export function foldAction(g) { return { step: g.tutorial ? 9 : 4, key: '向上折饼', detail: '按住饼的下沿，向上拖拢', focus: ['fold:edge'], progress: g.cooking.foldProgress }; }
const tutorialSteps = [
    ['倒入面糊', '点击面糊壶，开始制作', 'food:batter'],
    ['摊开煎饼', '沿铁板上的环形轨道拖动，补齐亮点附近的缺口', 'scrape'],
    ['拿一颗鸡蛋', '点击蛋盘拿一颗鸡蛋', 'food:egg'],
    ['抹匀鸡蛋', '从蛋黄开始拖动，把蛋液涂到整张饼', 'scrape'],
    ['可以翻面了', '点击铲子，把煎饼翻过来', 'flip'],
    ['加一份甜面酱', '点甜面酱，先把酱放到饼上', 'food:sweet'],
    ['刷匀酱料', '上中下横刷，刷满整张饼', 'scrape'],
    ['放入果篦儿', '点击脆片托盘，加一片果篦儿', 'food:crisp'],
    ['向上折饼', '按住饼的下沿，向上拖拢', 'fold'],
    ['装进纸袋', '点击纸袋，或把纸袋拖给顾客', 'bag'],
    ['交给这位顾客', '点击橙色名牌的顾客交餐', 'customer'],
];
export const tutorialStepCount = tutorialSteps.length;
export function tutorialAction(g) {
    const p = g.cooking;
    if (p.heldEgg)
        return eggAction(g, 3);
    if (p.stage === 'folding')
        return foldAction(g);
    if (p.stage === 'folded' && p.doneness === 'raw')
        return waitForHeat(g);
    const indexByStage = {
        empty: 0,
        batter: 1,
        egg: !p.ingredients.egg ? 2 : p.eggSpread < 1 ? 3 : 4,
        flipped: !p.ingredients.sweet ? 5 : p.sauce < 1 ? 6 : !p.ingredients.crisp ? 7 : 8,
        folded: 9,
        bagged: 10,
    };
    const i = indexByStage[p.stage];
    if (i === 6)
        return sauceBrushAction(p.sauce, 7);
    if (i === 7 && g.profile.mode === 'classic')
        return { step: 8, key: '放入薄脆', detail: '点击薄脆托盘，加一片薄脆', focus: ['food:crisp'], progress: 0 };
    const [key, detail, target] = tutorialSteps[i];
    const focus = target === 'customer' ? (g.target ? ['customer:' + g.target.id] : []) : target === 'fold' ? ['fold', 'fold:edge'] : [target];
    const progress = i === 1 ? p.spread : i === 3 ? p.eggSpread : 0;
    return { step: i + 1, key, detail, focus: p.stage === 'folded' && p.foldTime < .22 ? [] : focus, progress };
}
export function tutorialAllows(g, id) { return !g.tutorial || (id === 'scrape' && g.cooking.stage === 'flipped' && !!g.cooking.ingredients.sweet) || (id === 'fold' && ['folding', 'folded'].includes(g.cooking.stage)) || (id === 'food:egg' && !!g.cooking.heldEgg) || ['discard', 'boss'].includes(id) || tutorialAction(g).focus.includes(id); }
// Let each of the first four guests say what changed. The itemized ticket
// remains the authoritative list of all ingredients.
export function openingRequest(g, zh) {
    if (!g.guidedOrder || !g.target)
        return '';
    const order = g.target.recipe;
    if (order.egg === 2)
        return zh ? '双蛋加葱！' : 'Two eggs + scallions';
    if (order.cilantro)
        return zh ? '葱花香菜都要！' : 'Both herbs, please!';
    if (order.scallion)
        return zh ? '葱花，别放香菜' : 'No cilantro!';
    return g.profile.mode === 'tianjin' ? (zh ? '单蛋甜酱果篦儿' : 'Egg, sweet, guobier') : (zh ? '单蛋甜酱加薄脆' : 'Egg, sweet, crisp');
}
export function restockStatus(g, zh) {
    const low = g.availableFoods.filter(([id]) => g.inventory.stock[id] <= 2).length;
    if (low)
        return zh ? '补货 · ' + low + ' 种不足' : 'Restock · ' + low + ' low';
    if (g.availableFoods.some(([id]) => g.inventory.stock[id] < stockCapacity(id)))
        return zh ? '点我补货' : 'Tap to restock';
    return '';
}
export function restockPhase(remaining) { return remaining <= 0 ? 'ready' : remaining > 3.7 ? 'fetch' : remaining > 2.5 ? 'carry' : 'pour'; }
export function clawGeometry(g, phoneTray, reduced = false, impact = false) {
    const th = g.theft;
    if (!th || g.ended)
        return null;
    const ci = g.customers.findIndex(c => c.id === th.customer);
    if (ci < 0)
        return null;
    const tray = phoneTray ?? stationRect(foods.findIndex(f => f[0] === th.food));
    const { x: tx, y: ty } = stockContact(th.food, th.gripStock ?? g.inventory.stock[th.food], tray);
    const right = tx > (phoneTray ? 360 : 640);
    const sx = phoneTray ? (right ? 710 : 10) : customerX(ci, g.profile.shop) + (right ? 38 : -38);
    const sy = phoneTray ? Math.max(882, ty - 84) : 265;
    const at = th.interceptedAt ?? th.remaining;
    const recoil = th.slapped && !impact ? Math.max(0, 1 - th.remaining / .65) : 0;
    const extension = reduced ? 1 : (th.reach ?? theftReach(at)) * (1 - recoil);
    const ease = (t) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
    // A pivot along the back of the counter lets even a long reach go around
    // the ticket and iron. The phone has its own short reach within the tray area.
    const pivot = phoneTray ? sx + (right ? -28 : 28) : right ? 956 : 329;
    const bend = phoneTray ? .26 : Math.min(.68, .39 + Math.abs(pivot - sx) / 1900);
    const arm = ease(extension / bend), tip = ease((extension - bend + .16) / (1 - bend + .16));
    const bx = sx + (pivot - sx) * arm, by = sy + (phoneTray ? 4 : 41) * arm;
    const up = reduced ? 0 : 16 * ease((at - 1.52) / .37) + 30 * ease((gripAt - at) / .33);
    const kick = reduced ? 0 : Math.sin(Math.PI * recoil * 4) * (1 - recoil) ** 2;
    const hx = bx + (tx - pivot) * tip + kick * (right ? 8 : -8) * extension;
    const hy = by + (ty - (phoneTray ? sy + 4 : 306) - up) * tip - 17 * kick;
    return { sx, sy, bx, by, hx, hy, tx, ty, extension };
}
