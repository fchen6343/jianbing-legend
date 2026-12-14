import { rotorWorking } from './systems/equipment.js';
import { foods, theftReach, foldTarget } from './systems/game.js';
export { foldTarget };
// Use the same projection for the zoomed-in griddle and pointer coordinates.
export const trialView = { x: 332, y: 322, w: 640, h: 360 };
export function trialPoint(u, v) {
    return { x: trialView.x + u * trialView.w, y: trialView.y + v * trialView.h };
}
export const griddle = { x: 640, y: 505, rx: 205, ry: 94 };
export function insideGriddle(x, y) { return ((x - griddle.x) / griddle.rx) ** 2 + ((y - griddle.y) / griddle.ry) ** 2 <= 1; }
const stations = {
    batter: { x: 18, y: 330, w: 148, h: 130 }, sweet: { x: 174, y: 370, w: 89, h: 81 }, chili: { x: 274, y: 370, w: 89, h: 81 },
    scallion: { x: 17, y: 469, w: 174, h: 67 }, cilantro: { x: 17, y: 543, w: 174, h: 65 }, sesame: { x: 17, y: 615, w: 174, h: 64 },
    egg: { x: 202, y: 466, w: 162, h: 107 }, crisp: { x: 203, y: 579, w: 157, h: 51 }, pork: { x: 203, y: 637, w: 157, h: 49 },
    chicken: { x: 944, y: 329, w: 314, h: 69 }, ham: { x: 944, y: 403, w: 314, h: 65 }, sausage: { x: 944, y: 473, w: 314, h: 65 },
    lettuce: { x: 944, y: 543, w: 314, h: 67 }, youtiao: { x: 944, y: 615, w: 314, h: 67 },
};
export function stationRect(index) { return stations[foods[index][0]]; }
export const ticketSpace = { x: 386, y: 329, w: 508, h: 59 };
export const toolIds = ['scrape', 'flip', 'fold', 'bag', 'discard'];
export function toolRect(index) { return { x: 369 + index * 111, y: 631, w: 101, h: 51 }; }
export function nextAction(g) {
    if (g.tutorial)
        return tutorialAction(g);
    const p = g.cooking, c = g.target;
    if (p.heldEgg)
        return eggAction(g, 2);
    if (p.stage === 'empty')
        return { step: 1, key: '倒入面糊', detail: '点击面糊壶，开始制作', focus: ['food:batter'], progress: 0 };
    if (p.stage === 'batter' && rotorWorking(g))
        return { step: 1, key: '自动摊开中', detail: '旋转刮板正在绕圈，可先接单或补货', focus: [], progress: p.spread };
    if (p.stage === 'batter')
        return { step: 1, key: '摊开煎饼', detail: '按住铁板绕圈移动，让面糊铺满', focus: ['scrape'], progress: p.spread };
    if (p.stage === 'egg') {
        if (g.flipperActive && c) {
            if (g.needsEgg)
                return { step: 2, key: '按订单加蛋', detail: '摊匀所有鸡蛋后自动翻面', focus: ['food:egg'], progress: 0 };
            return { step: 2, key: '摊匀后自动翻面', detail: '从蛋黄开始拖动，小料翻面后也能加', focus: ['scrape'], progress: p.eggSpread };
        }
        const needed = foods.filter(([id]) => ['egg', 'scallion', 'sesame', 'cilantro'].includes(id) && (c?.recipe[id] || 0) > (p.ingredients[id] || 0)).map(([id]) => 'food:' + id);
        if (!needed.length && p.eggSpread < 1)
            return { step: 2, key: '抹匀鸡蛋', detail: '从蛋黄开始拖动，把蛋液涂到整张饼', focus: ['scrape'], progress: p.eggSpread };
        return { step: 2, key: needed.length ? '加入蛋与小料' : '可以翻面了', detail: needed.length ? '按订单加入鸡蛋和小料' : '点击铲子，把煎饼翻过来', focus: needed.length ? needed : ['flip'], progress: 0 };
    }
    if (p.stage === 'flipped') {
        const needed = foods.filter(([id]) => id !== 'batter' && (c?.recipe[id] || 0) > (p.ingredients[id] || 0)).map(([id]) => 'food:' + id);
        const brush = Boolean(p.ingredients.sweet || p.ingredients.chili) && p.brushTravel < 35;
        if (brush)
            return sauceBrushAction(Math.min(1, p.brushTravel / 35), 3);
        return { step: 3, key: needed.length ? '补齐订单配料' : '向上折饼', detail: needed.length ? '发光的食材是这张订单还缺的' : '按住饼的下沿，向上拖拢', focus: needed.length ? needed : ['fold', 'fold:edge'], progress: 0 };
    }
    if (p.stage === 'folding')
        return foldAction(g);
    if (p.stage === 'folded')
        return { step: 4, key: p.foldTime < .22 ? '正在折叠' : '装进纸袋', detail: p.foldTime < .22 ? '稍等一下，热煎饼马上包好' : '点击纸袋，准备交给顾客', focus: p.foldTime < .22 ? [] : ['bag'], progress: Math.min(1, p.foldTime / .22) };
    return { step: 5, key: '交给这位顾客', detail: '点击橙色名牌的顾客交餐', focus: g.target ? ['customer:' + g.target.id] : [], progress: 1 };
}
export function ingredientStatus(g, id) { const expected = g.target?.recipe[id] || 0, actual = g.cooking.ingredients[id] || 0; return actual > expected ? 'extra' : actual >= expected && expected > 0 ? 'done' : 'needed'; }
// Both layouts reserve two lines for requests. Keep quantities next to the
// food even on tickets with two special requests and an extra topping.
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
    const top = [eggText, crispText].filter(Boolean).join(' + ') || (zh ? '当前订单' : 'Order');
    const bottom = avoid ? (zh ? '不要香菜' : 'No cilantro') : extra ? (zh ? '多放 ' + extra + ' 份' : extra + ' extra') : missing ? (zh ? '还缺 ' + missing + ' 份' : missing + ' to add') : (zh ? '配料已齐' : 'All set');
    return { top, bottom, alert: avoid || extra > 0 };
}
export function ticketMark(g, id) {
    const count = g.cooking.ingredients[id] || 0, need = g.target?.recipe[id] || 0;
    return count > need ? '! +' + (count - need) : count === need ? '✓ ' + count + '/' + need : count + '/' + need;
}
export function toolEnabled(g, id) { const p = g.cooking; if (p.heldEgg)
    return id === 'discard'; return id === 'discard' ? p.stage !== 'empty' : id === 'scrape' ? ['batter', 'egg', 'flipped'].includes(p.stage) : id === 'flip' ? p.canFlip(g.target?.recipe.egg) : id === 'fold' ? (['folding', 'folded'].includes(p.stage) || p.canFold()) : id === 'bag' ? p.stage === 'folded' && p.foldTime >= .22 : true; }
export function customerX(index, shop) { return shop ? 373 + index * 137 : 445 + index * 190; }
export function eggAction(g, step) { const egg = g.cooking.heldEgg; return { step, key: egg.phase === 'held' ? '敲开鸡蛋' : '拉开蛋壳', detail: egg.phase === 'held' ? '点饼面中央敲蛋，再按住向两侧拉开' : '按住蛋壳，向左或右拉开', focus: [egg.phase === 'held' ? 'egg:crack' : 'egg:open'], progress: 0 }; }
export function sauceBrushAction(progress, step) { return { step, key: '刷匀酱料', detail: '拖动刷酱，刷到喜欢的浓淡就收手', focus: ['scrape'], progress }; }
export function foldAction(g) { return { step: g.tutorial ? 9 : 4, key: '向上折饼', detail: '按住饼的下沿，向上拖拢', focus: ['fold:edge'], progress: g.cooking.foldProgress }; }
const tutorialSteps = [
    ['倒入面糊', '点击面糊壶，开始制作', 'food:batter'],
    ['摊开煎饼', '沿铁板上的环形轨道拖动，补齐亮点附近的缺口', 'scrape'],
    ['拿一颗鸡蛋', '点击蛋盘拿一颗鸡蛋', 'food:egg'],
    ['抹匀鸡蛋', '从蛋黄开始拖动，把蛋液涂到整张饼', 'scrape'],
    ['可以翻面了', '点击铲子，把煎饼翻过来', 'flip'],
    ['加一份甜面酱', '点甜面酱，先把酱放到饼上', 'food:sweet'],
    ['刷匀酱料', '拖动刷酱，刷到喜欢的浓淡就收手', 'scrape'],
    ['放入果篦儿', '点击脆片托盘，加一片果篦儿', 'food:crisp'],
    ['向上折饼', '按住饼的下沿，向上拖拢', 'fold'],
    ['装进纸袋', '点击纸袋，准备交给顾客', 'bag'],
    ['交给这位顾客', '点击橙色名牌的顾客交餐', 'customer'],
];
export const tutorialStepCount = tutorialSteps.length;
export function tutorialAction(g) {
    const p = g.cooking;
    if (p.heldEgg)
        return eggAction(g, 3);
    if (p.stage === 'folding')
        return foldAction(g);
    const indexByStage = {
        empty: 0,
        batter: 1,
        egg: !p.ingredients.egg ? 2 : p.eggSpread < 1 ? 3 : 4,
        flipped: !p.ingredients.sweet ? 5 : p.brushTravel < 35 ? 6 : !p.ingredients.crisp ? 7 : 8,
        folded: 9,
        bagged: 10,
    };
    const i = indexByStage[p.stage];
    if (i === 6)
        return sauceBrushAction(Math.min(1, p.brushTravel / 35), 7);
    const [key, detail, target] = tutorialSteps[i];
    const focus = target === 'customer' ? (g.target ? ['customer:' + g.target.id] : []) : target === 'fold' ? ['fold', 'fold:edge'] : [target];
    const progress = i === 1 ? p.spread : i === 3 ? p.eggSpread : 0;
    return { step: i + 1, key, detail, focus: p.stage === 'folded' && p.foldTime < .22 ? [] : focus, progress };
}
export function tutorialAllows(g, id) { return !g.tutorial || (id === 'scrape' && g.cooking.stage === 'flipped' && !!g.cooking.ingredients.sweet) || (id === 'fold' && ['folding', 'folded'].includes(g.cooking.stage)) || (id === 'food:egg' && !!g.cooking.heldEgg) || ['discard', 'boss'].includes(id) || tutorialAction(g).focus.includes(id); }
export function restockPhase(remaining) { return remaining <= 0 ? 'ready' : remaining > 3.7 ? 'fetch' : remaining > 2.5 ? 'carry' : 'pour'; }
export function clawGeometry(g) { const th = g.theft; if (!th)
    return null; const ci = g.customers.findIndex(c => c.id === th.customer), sx = customerX(Math.max(0, ci), g.profile.shop), sy = 286, r = stationRect(foods.findIndex(f => f[0] === th.food)); const extension = th.slapped ? Math.max(0, th.remaining / .65) * (th.reach ?? 1) : theftReach(th.remaining), e = extension * extension * (3 - 2 * extension); return { sx, sy, hx: sx + (r.x + r.w / 2 - sx) * e, hy: sy + (r.y + r.h / 2 - sy) * e, extension }; }
