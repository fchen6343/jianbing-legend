import { claySeam, handoffPose, paintBust } from './clay.js';
import { inHerbTray, serviceBadge, showReview } from '../ui.js';
import { regularReply } from '../systems/regulars.js';
import { stampName, receiptParts } from '../systems/receipt.js';
import { storyProgress, serviceTitle, servicePlan } from '../systems/neighborhood.js';
import { foods, customerComment } from '../systems/game.js';
import { getLanguage, foodLabel, t } from '../i18n.js';
import { coatingReview, coatingStatus, serviceLine, serviceStats, rushGoalText, stationRect, toolRect, toolIds, nextAction, ticketHeader, ticketMark, ingredientStatus, clawGeometry } from '../ui.js';
import { paintClaw, paintDelivery, phoneSlapPoint } from './errands.js';
// Render the same working griddle and guests in a taller arrangement. The inverse
// of each drawing transform sends finger positions into the normal cooking logic.
const guests = { x: 0, y: 82, w: 720, h: 162 };
const streetCrop = { x: 280, y: 102, w: 1000, h: 225 };
const iron = { x: 0, y: 416, w: 720, h: 328 };
const multiPanIron = { x: 0, y: 450, w: 720, h: 294 };
const phoneGriddle = (g) => g.pans.length > 1 ? multiPanIron : iron;
const panCrop = { x: 364, y: 376, w: 552, h: 251 };
const portraitFoods = ['batter', 'egg', 'sweet', 'chili', 'scallion', 'cilantro', 'sesame', 'crisp', 'ham', 'pork', 'sausage', 'chicken', 'lettuce', 'youtiao'];
const touchTools = ['刮板', '铲子 · 翻面', '折叠', '纸袋', '丢弃'];
const skipBox = { x: 549, y: 325, w: 164, h: 79 };
const clawBox = { x: 200, y: 159, w: 320, h: 84 };
function contains(r, x, y) { return x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h; }
function mapPoint(r, source, x, y) {
    return { x: source.x + (x - r.x) * source.w / r.w, y: source.y + (y - r.y) * source.h / r.h };
}
function trayCells(g) {
    const ids = g.profile.mode === 'classic' ? portraitFoods : portraitFoods.filter(id => g.availableFoods.some(([food]) => food === id));
    const columns = ids.length > 8 ? 4 : 2;
    return ids.map((id, i) => {
        const span = columns === 4 && i >= 12 ? 2 : 1, w = 700 / columns * span;
        return { id, x: 10 + (i % columns) * w, y: 852 + Math.floor(i / columns) * 123, w, h: 122 };
    });
}
function phoneFoodRect({ id, x, y, w }) {
    const aspect = id === 'batter' ? 1.14 : id === 'egg' ? 1.56 : id === 'sweet' || id === 'chili' ? 1.12 : 3.3;
    const h = aspect < 2 ? 88 : 80, fw = Math.min(w - 10, h * aspect);
    return { id, x: x + (w - fw) / 2, y: y + 3 + (90 - h) / 2, w: fw, h };
}
export function phoneHerbHit(g, id, x, y) {
    const cell = trayCells(g).find(box => box.id === id);
    return !!cell && inHerbTray(id, x, y, cell);
}
const centerOf = (r) => ({ x: r.x + r.w / 2, y: r.y + r.h / 2 });
// The order strip is not a crop of the wide canvas. Share exact cell bounds
// between painting and taps, including the second row on large tickets.
export function portraitTicketCells(g) {
    const target = g.target, p = g.cooking;
    if (!target)
        return [];
    const items = foods.filter(([id]) => id !== 'batter' && (target.recipe[id] || p.ingredients[id]));
    const one = items.length <= 7, columns = Math.ceil(items.length / (one ? 1 : 2)), cell = Math.min(85, 550 / Math.max(columns, 1));
    return items.map(([id], i) => ({ id, one, cell, x: 151 + i % columns * cell, y: 249 + Math.floor(i / columns) * 39, w: cell - 4, h: one ? 74 : 36 }));
}
export function portraitTicketFood(g, x, y) {
    if (y < 245 || y >= 328)
        return;
    return portraitTicketCells(g).find(r => contains(r, x, y))?.id;
}
// The ticket separates the iron from the street. Extend the iron only for
// the direction and length of the pull. Never use this for a delivery hit.
export function portraitPull(g, x, y) {
    return mapPoint(phoneGriddle(g), panCrop, x, y);
}
export function portraitPoint(g, x, y) {
    if (g.tutorial && contains(skipBox, x, y))
        return { x: 172, y: 259 };
    if (g.theft && !g.ended && !g.swatterActive && !g.theft.slapped) {
        if (contains(clawBox, x, y))
            return phoneSlapPoint;
        if (y >= 850) {
            const tray = trayCells(g).find(r => r.id === g.theft.food);
            const p = tray && clawGeometry(g, phoneFoodRect(tray), !!globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
            if (p && Math.hypot(x - p.hx, y - p.hy) < 31)
                return phoneSlapPoint;
        }
    }
    if (contains(guests, x, y))
        return mapPoint(guests, streetCrop, x, y);
    const area = phoneGriddle(g);
    if (contains(area, x, y))
        return mapPoint(area, panCrop, x, y);
    if (y >= 744 && y < 850 && x >= 0 && x < 720)
        return centerOf(toolRect(Math.floor(x / 144)));
    const cell = trayCells(g).find(r => contains(r, x, y));
    if (cell)
        return centerOf(stationRect(foods.findIndex(([id]) => id === cell.id)));
    return { x: -100, y: -100 };
}
function phoneHeat(p, zh, pressing) {
    if (p.stage === 'empty')
        return '';
    if (p.stage === 'bagged')
        return zh ? '已装袋' : 'Packed';
    if (p.doneness === 'raw')
        return (zh ? '再烙 ' : 'Cook ') + Math.max(.1, p.secondsUntilReady(pressing)).toFixed(1) + 's';
    if (p.doneness === 'charred')
        return zh ? '已糊透' : 'Burnt';
    if (p.doneness === 'scorched')
        return zh ? '焦边' : 'Scorched';
    if (p.scorchAt - p.heat < 8)
        return zh ? '快焦了' : 'Nearly burnt';
    return zh ? '已熟' : 'Ready';
}
export function drawPortrait(canvas, view, g) {
    const c = canvas.getContext('2d'), zh = getLanguage() === 'zh', p = g.cooking;
    const action = nextAction(g, view.returning, view.queued), source = view.canvas;
    const patch = (from, to) => c.drawImage(source, from.x, from.y, from.w, from.h, to.x, to.y, to.w, to.h);
    const box = (x, y, w, h, color, r = 10) => {
        c.beginPath();
        c.roundRect(x, y, w, h, r);
        c.fillStyle = color;
        c.fill();
    };
    const label = (s, x, y, size, w, ink = '#fff2d2', align = 'center') => {
        c.font = '600 ' + size + 'px system-ui,sans-serif';
        c.textAlign = align;
        c.fillStyle = ink;
        c.fillText(t(s), x, y, w);
    };
    c.fillStyle = '#4c3022';
    c.fillRect(0, 0, 720, 1360);
    const stats = serviceStats(g, action.step, zh);
    if (g.rush)
        stats[0][0] = rushGoalText(g, zh);
    else if (g.roster)
        stats[0][0] = serviceTitle(g.roster.plan.phase, zh) + ' ' + g.roster.totalLabel;
    else if (g.story)
        stats[0][0] = storyProgress(g.profile.story, zh);
    stats.forEach(([title, value], i) => {
        const last = i === 1 && g.roster && g.roster.left <= 1;
        if (last)
            box(212, 5, 195, 71, '#ffe199', 14);
        label(title, 107 + 202 * i, 29, 20, 185, last ? '#8e3918' : '#f5c885');
        label(value, 107 + 202 * i, 65, 32, 186, last ? '#66280e' : i === 1 && !g.tutorial && g.time < 15 ? '#ffa080' : '#fff2d2');
    });
    patch(streetCrop, guests);
    if (g.theft && !g.ended && !g.swatterActive) {
        box(clawBox.x, clawBox.y, clawBox.w, clawBox.h, g.theft.slapped ? '#44673e' : '#ae4225');
        view.ctx = c;
        try {
            view.foodArt(g.theft.food, 210, 174, 58, 51);
        }
        finally {
            view.ctx = source.getContext('2d');
        }
        label(g.theft.slapped ? '夹子收好啦' : '快点夹子！ ' + g.theft.remaining.toFixed(1), 392, 212, 27, 234);
    }
    else if (g.reaction && showReview(g)) {
        const r = g.reaction;
        const title = r.regular?.earned ? regularReply(r.regular, zh) :
            r.shout || customerComment(r.customer, r.actual, r.taste);
        const review = [title, coatingReview(r, zh)].filter(Boolean).join(' · ');
        if (g.rush) {
            // The next ticket ends at y=199. Briefly use the speed tag's row
            // for the last handoff, leaving both faces and the preview in sight.
            const split = !r.points ? 407 : r.craft.full ? 248 : 339;
            box(0, 201, 720, 44, r.points ? '#1e4d40' : '#763925', 0);
            label(review, 14, 231, 22, split - 26, '#ffdf98', 'left');
            box(split, 210, 2, 26, '#ffefc577', 0);
            label(serviceLine(g, r, zh), 706, 231, 22, 694 - split, '#fffaee', 'right');
        }
        else if (g.customers.length <= 1) {
            // During the first orders the street between the guest and the stall
            // owner is empty. Keep their faces, order and restock status visible.
            const badge = serviceBadge(g, r, zh);
            const { paid, parts, tricks } = receiptParts(r.receipt, zh);
            // Four short baselines instead of squeezing a long formula into one.
            // The faces on either side stay clear, including at 320 CSS pixels.
            box(203, 90, 365, 144, '#fff1d9fa', 15);
            paintBust(c, view.neighbors, r.customer.look, handoffPose(r), 248, 97, 79, 80);
            label(review, 423, 119, 21, 267, '#70321c');
            label(paid, tricks.length ? 355 : 425, 154, r.receipt.practice ? 22 : 28, tricks.length ? 135 : 267, '#1f5540');
            if (tricks.length)
                label(tricks[0], 493, 152, 21, 130, '#91391b');
            label(parts.join('  '), 386, 190, 22, 344, '#4b3926');
            if (badge || tricks[1])
                label([tricks[1], badge].filter(Boolean).join(' · '), 386, 220, 22, 346, '#963618');
        }
        else {
            // A crowded queue needs its faces, orders and the restock button free.
            const { paid, parts, tricks } = receiptParts(r.receipt, zh);
            box(0, 82, 720, 40, '#fff2dafa', 0);
            label(paid, 12, 111, 27, 141, '#214f3a', 'left');
            label([...parts, ...tricks].join(' '), 164, 110, 22, 402, '#724423', 'left');
            const reward = r.regular?.earned ? regularReply(r.regular, zh) : r.goalHit ? (zh ? '✓ 目标达成' : '✓ Goal met') : r.stamp ? '★ ' + stampName(r.stamp, zh) : r.bonus ? '+' + r.bonus + (zh ? ' 连单分' : ' combo pts') : '';
            if (reward)
                label(reward, 643, 110, 21, 137, '#993a1d');
        }
    }
    // Leave the order strip visible as a customer reacts and the next order arrives.
    box(0, 245, 720, 83, '#fff1d5', 0);
    if (g.soldOut && g.profile.days > g.regularDay) {
        const next = servicePlan(g.profile);
        label((zh ? '明天 · ' : 'Tomorrow · ') + serviceTitle(next.phase, zh) + ' · ' + next.total + (zh ? ' 位' : ' guests'), 360, 296, 28, 652, '#315d42');
    }
    else if (g.target) {
        const cells = portraitTicketCells(g);
        if (!cells.length)
            label(zh ? '摊匀  ›  翻面  ›  折饼递出' : 'Spread  ›  Flip  ›  Fold and serve', 428, 296, 26, 524, '#876134');
        const header = ticketHeader(g, zh);
        label(header.top, 76, 278, 24, 137, '#65422e');
        label(header.bottom, 76, 310, 22, 137, header.alert ? '#a23823' : '#365d3c');
        const saved = view.ctx;
        view.ctx = c;
        try {
            cells.forEach(({ id, x, y, cell, one }) => {
                const state = ingredientStatus(g, id);
                box(x, y, cell - 4, one ? 74 : 36, state === 'extra' ? '#ffc8b1' : state === 'done' ? '#cce3b2' : '#efdfbb');
                if (state === 'extra' && g.canLiftExtra(id))
                    view.focusRing({ x: x + 3, y: y + 3, w: cell - 10, h: one ? 68 : 30 }, '#c95128');
                if (p.stage === 'flipped' && p.activeSauce === id)
                    box(x + 6, y + 2, cell - 16, 5, id === 'chili' ? '#c1391c' : '#6b3820', 2);
                if (state === 'needed')
                    box(x + 4, y + 4, 7, 7, '#bd6018', 3);
                if (one)
                    view.foodArt(id, x + cell / 2 - 24, y + 1, 44, 45);
                else
                    view.foodArt(id, x + 2, y + 1, cell * .42, 33);
                label(ticketMark(g, id), x + cell * (one ? .47 : .68), y + (one ? 67 : 26), one ? 22 : 18, cell * (one ? .9 : .5), state === 'extra' ? '#973321' : '#314a2f');
            });
        }
        finally {
            view.ctx = saved;
        }
    }
    const status = phoneHeat(p, zh, view.pressing), coat = coatingStatus(p, zh), sauce = coat?.text;
    const warning = p.heat >= p.scorchAt - 8;
    const width = g.tutorial ? 518 : 684;
    const firstPour = g.rush && !g.rushLive && p.stage === 'empty';
    const detail = firstPour ? (zh ? '按下面糊壶开表，拖到锅里绕一圈' : 'Press the jug to start, then circle the griddle') :
        view.toastAge > 0 && view.toast && (!g.tutorial || view.toastAge > 1.2) ? view.toast : action.detail;
    label(detail, 18, 362, 24, width, '#fff1d2', 'left');
    const prompt = firstPour ? (view.toastAge > 0 && view.toast === g.message ? view.toast :
        zh ? '做对 +100 · 涂满 +50 · 连单加分' : 'Correct +100 · Full +50 · Chain bonus') : t(action.key);
    label([prompt, status, sauce].filter(Boolean).join('  ·  '), 18, 396, 22, width, warning ? '#ffab75' : '#f4c581', 'left');
    if (g.tutorial) {
        box(554, 338, 153, 62, '#7c4f36');
        label('跳过教程', 630, 378, 21, 137);
    }
    if (coat && coat.value > 0) {
        box(18, 405, width - 8, 5, '#866146', 2);
        box(18, 405, (width - 8) * coat.value, 5, coat.value === 1 ? '#a9e39f' : '#f4c581', 2);
    }
    patch(panCrop, phoneGriddle(g));
    box(0, 744, 720, 106, '#452b1d', 0);
    const desktop = view.ctx;
    view.ctx = c;
    try {
        toolIds.forEach((id, i) => {
            const r = toolRect(i), left = i * 144;
            if (action.focus.includes(id))
                box(left + 4, 747, 136, 99, '#85522d');
            c.save();
            c.translate(left + 72, 781);
            c.scale(1.24, 1.18);
            c.translate(-r.x - 52, -r.y - 26);
            view.drawTool(g, i, r);
            c.restore();
            label(id === 'fold' && ['folding', 'folded'].includes(p.stage) ? '展开煎饼' : touchTools[i], left + 72, 838, 21, 131);
        });
    }
    finally {
        view.ctx = desktop;
    }
    const wood = view.background, seam = Math.round(wood.naturalHeight * claySeam);
    c.drawImage(wood, 0, seam, wood.naturalWidth, wood.naturalHeight - seam, 0, 850, 720, 510);
    c.fillStyle = '#50261147';
    c.fillRect(0, 850, 720, 510);
    const trays = trayCells(g), rects = trays.map(phoneFoodRect);
    for (const [i, cell] of trays.entries()) {
        const { id, x, y, w } = cell, focus = action.focus.includes('food:' + id);
        if (focus)
            box(x + 3, y + 1, w - 6, 119, '#ffcb6daa', 16);
        view.drawPhoneFood(c, g, id, rects[i], focus);
        const empty = !g.inventory.stock[id];
        const plaque = Math.min(w - 14, 164);
        box(x + (w - plaque) / 2, y + 92, plaque, 28, focus ? '#ffde92' : '#472719e5', 12);
        label(empty ? (zh ? '补货' : 'Restock') : foodLabel(id, g.profile.mode === 'tianjin'), x + w / 2, y + 114, 21, plaque - 10, focus ? '#50311c' : empty ? '#ffc9ad' : '#fff4da');
    }
    if (action.key === '双料连撒' && !g.paused)
        view.drawHerbLink(c, trays.filter(r => r.id === 'scallion' || r.id === 'cilantro'));
    if (g.theft || g.inventory.refill || g.inventory.delivery) {
        c.save();
        c.beginPath();
        c.rect(0, 850, 720, 510);
        c.clip();
        view.ctx = c;
        try {
            paintDelivery(view, g, rects);
            const target = rects.find(r => r.id === g.theft?.food);
            if (target)
                paintClaw(view, g, target);
        }
        finally {
            view.ctx = desktop;
            c.restore();
        }
    }
}
