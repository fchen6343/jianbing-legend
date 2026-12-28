import { kitchenPrices, warmerCost } from './equipment.js';
import { storyCount } from './neighborhood.js';
// Estimate in quarter-yuan increments. Opening stock and free restocks
// aren't purchases. Only a portion actually leaving a tray has a cost.
export const portionCosts = {
    batter: 1, egg: 1, scallion: .25, cilantro: .25, sesame: .25, sweet: .5, chili: .5,
    crisp: .75, ham: 1.5, pork: 2, sausage: 1.5, lettuce: .5, chicken: 2, youtiao: 1
};
function ledgerEntry(kind, portions, pan) {
    let cost = 0, units = 0;
    for (const id of Object.keys(portions)) {
        const n = portions[id] || 0;
        units += n;
        if (kind !== 'refill' && kind !== 'gift')
            cost += n * portionCosts[id];
    }
    return { kind, portions, units, cost, income: 0, tip: 0, late: false,
        burnt: pan?.doneness === 'scorched' || pan?.doneness === 'charred' };
}
// A pan owns its actual debits until its food is sold, removed or discarded.
// Reading the account snapshots unfinished pans without consuming them.
export class ShiftLedger {
    constructor() {
        this.open = new Map();
        this.events = [];
    }
    take(id, n, source) {
        if (n <= 0)
            return;
        if (!source || source === 'theft') {
            this.events.push(ledgerEntry(source === 'theft' ? 'stolen' : 'discarded', { [id]: n }));
            return;
        }
        const stock = this.open.get(source) ?? {};
        stock[id] = (stock[id] || 0) + n;
        this.open.set(source, stock);
    }
    remove(pan, id) {
        const stock = this.open.get(pan);
        if (!stock?.[id])
            return;
        if (stock[id] === 1)
            delete stock[id];
        else
            stock[id]--;
        this.events.push(ledgerEntry('removed', { [id]: 1 }));
    }
    discard(pan) {
        const stock = this.open.get(pan);
        if (stock)
            this.events.push(ledgerEntry('discarded', stock, pan));
        this.open.delete(pan);
    }
    serve(pan, bill, late) {
        const event = ledgerEntry(bill.earned ? 'served' : 'refused', this.open.get(pan) ?? {}, pan);
        event.income = bill.earned;
        event.tip = bill.tip;
        event.late = late;
        this.events.push(event);
        this.open.delete(pan);
    }
    restock(delivered) {
        const event = ledgerEntry('refill', delivered);
        if (event.units)
            this.events.push(event);
    }
    gift(id) {
        this.events.push({ ...ledgerEntry('gift', {}), gift: id, units: 1 });
    }
    snapshot() {
        return [...this.events.map(e => ({ ...e, portions: { ...e.portions } })),
            ...Array.from(this.open, ([pan, parts]) => ledgerEntry('unfinished', { ...parts }, pan))];
    }
}
const goalCodes = ['theft', 'burnt', 'cold', 'first', 'check', 'pace', 'spread', 'streak'];
export function readGoal(value) {
    if (!value || typeof value !== 'object')
        return;
    const { code, count } = value;
    if (!goalCodes.includes(code) || !Number.isSafeInteger(count) || count < 1 || count > 100000)
        return;
    if (code === 'burnt' && count < 2)
        return;
    return { code, count };
}
// Five correct handoffs already fit a busy short shift. Challenge a best
// below that, without asking for a longer and longer day every evening.
export const chainGoal = (best) => Math.max(2, Math.min(5, best + 1));
function goalFor(p, record, zh) {
    const { code, count: n } = record;
    const say = (a, b) => zh ? a : b;
    const offer = (id, label, reason) => {
        if (id === 'warmer' ? p.warmerOwned : id !== 'practice' && p.kitchenOwned.includes(id))
            return null;
        const cost = id === 'practice' ? 0 : id === 'warmer' ? warmerCost : kitchenPrices[id];
        return { ...record, id, label, reason, cost, shortfall: Math.max(0, cost - p.wallet) };
    };
    switch (code) {
        case 'theft': return offer('swatter', say('自动苍蝇拍', 'Auto swatter'), say('夹子偷走了 ' + n + ' 份食材。', 'Portions stolen by tongs: ' + n + '.'));
        case 'burnt': return offer('heavyPlate', say('厚底匀热锅', 'Heavy griddle'), say(n + ' 张饼烙焦了。', n + ' pancakes scorched.'));
        case 'cold': return offer('warmer', say('保温台', 'Warming tray'), say(n + ' 张饼装袋后放凉了。', 'Orders that cooled in the bag: ' + n + '.'));
        case 'first': return offer('practice', say('练成第一张饼', 'Practice one order'), say('这次还没交餐，先练一张。', 'No handoffs yet. Try one in practice.'));
        case 'check': return offer('practice', say('看小票做对一张', 'Match one ticket'), say('有 ' + n + ' 张没做好，折饼前核对一次。', 'Check the ticket before folding. Missed orders: ' + n + '.'));
        case 'pace': return offer('practice', say('练一次趁热交餐', 'Practice a quick handoff'), say(n + ' 位客人没等到热饼。', 'Guests who missed a hot order: ' + n + '.'));
        case 'spread': return offer('practice', say('按单满涂一张', 'Fully coat one order'), say('有 ' + n + ' 张没涂满。按小票把需要的蛋和酱涂匀，拿手艺奖。', 'Incomplete coats on ' + n + ' orders. Cover the requested layers for a bonus.'));
        case 'streak': {
            const target = chainGoal(n);
            return offer('practice', say('连做对 ' + target + ' 张', 'Serve ' + target + ' in a row'), say('上次最高连对 ' + n + ' 张。这次挑战连续 ' + target + ' 张，配料和火候都要对。', 'Previous best: ' + n + '. Match ' + target + ' orders in a row at the right heat.'));
        }
    }
}
// Only the evidence is saved. Prices, language, affordability and ownership
// are evaluated again whenever the player opens the stall.
export function savedGoal(p, zh) {
    const record = readGoal(p.tomorrow);
    return record ? goalFor(p, record, zh) : null;
}
export function saveGoal(p, goal) {
    if (!goal) {
        delete p.tomorrow;
        return true;
    }
    const record = readGoal(goal);
    if (!record || goalFor(p, record, true)?.id !== goal.id)
        return false;
    p.tomorrow = record;
    return true;
}
// Only a real service may tick off a cooking goal. A rejected plate,
// a result screen, practice and a replay cannot award progress.
export function checkCookingGoal(g, clean) {
    if (!clean || g.tutorial || g.rush || !g.started || g.ended || !g.profile.tomorrow)
        return;
    const goal = savedGoal(g.profile, true);
    if (!goal || goal.id !== 'practice')
        return;
    if (goal.code === 'streak' && g.dayStreak < chainGoal(goal.count))
        return;
    if (goal.code === 'pace' && g.servingWarmth < 100)
        return;
    if (goal.code === 'spread' && !g.reaction?.craft.full)
        return;
    delete g.profile.tomorrow;
    return { code: goal.code, count: goal.count };
}
export function cookingGoalLine(g, zh) {
    if (g.tutorial || g.rush)
        return '';
    const won = g.goalWon && goalFor(g.profile, g.goalWon, zh);
    if (won)
        return (zh ? '✓ 已达成 · ' : '✓ Achieved · ') + won.label;
    const goal = savedGoal(g.profile, zh);
    if (!goal)
        return '';
    if (goal.code === 'streak')
        return (zh ? '目标 · 连对 ' : 'Goal · Streak ') + g.dayStreak + '/' + chainGoal(goal.count);
    return (zh ? '目标 · ' : 'Goal · ') + goal.label;
}
export function closingReport(g, zh) {
    const business = !g.tutorial && !g.rush;
    const entries = business ? g.ledger.snapshot() : [];
    let income = 0, tips = 0, servedCost = 0, wasteCost = 0, theftCost = 0, freeRefills = 0, refillUnits = 0, gifts = 0;
    let theftUnits = 0, wasteUnits = 0, burnt = 0, late = 0;
    for (const entry of entries) {
        income += entry.income;
        tips += entry.tip;
        if (entry.late)
            late++;
        if (entry.burnt)
            burnt++;
        switch (entry.kind) {
            case 'served':
                servedCost += entry.cost;
                break;
            case 'stolen':
                theftCost += entry.cost;
                theftUnits += entry.units;
                break;
            case 'refill':
                freeRefills++;
                refillUnits += entry.units;
                break;
            case 'gift':
                gifts += entry.units;
                break;
            default:
                wasteCost += entry.cost;
                wasteUnits += entry.units;
        }
    }
    const cost = servedCost + wasteCost + theftCost, profit = income - cost;
    const say = (a, b) => zh ? a : b;
    const served = business ? g.served : 0, clean = business ? g.cleanServed : 0, lost = business ? g.lost : 0;
    const threshold = g.story?.step === 1 ? 75 : 80;
    const required = g.roster?.total ?? g.story?.required ?? 3;
    // StoryShift holds the original day's mask even after settlement moves
    // the permanent story to the next step. Free play uses a repeatable target.
    const done = g.roster ? g.roster.done : g.story ? (g.story.complete ? required : storyCount(g.profile.story)) : Math.min(required, clean);
    const stars = [
        { id: 'accuracy', label: say('做对', 'Accuracy'), earned: served > 0 && clean * 100 >= threshold * served,
            detail: clean + '/' + served + say(' 张做对，需 ', ' correct, need ') + threshold + '%' },
        { id: 'onTime', label: say('准时', 'On time'), earned: served > 0 && !lost && !late,
            detail: served || lost ? say('等走 ' + lost + ' 人，放凉 ' + late + ' 张', lost + ' left, ' + late + ' cooled') :
                say('至少交一张热饼', 'Serve one hot order') },
        { id: 'goal', label: say('今日目标', 'Daily goal'), earned: business && done >= required,
            detail: (g.roster ? say('今日客单 ', 'Orders ') : g.story ? say('街坊订单 ', 'Story orders ') : say('自由经营做对 ', 'Free play, correct ')) + done + '/' + required },
    ];
    const starCount = stars.filter(star => star.earned).length;
    const pick = (code, count) => goalFor(g.profile, { code, count }, zh);
    // Keep the exact challenge that the player chose, including its target.
    // Recalculating from a shorter shift can silently turn a saved five into three.
    let goal = business ? savedGoal(g.profile, zh) : null;
    if (business && !goal) {
        if (burnt >= 2)
            goal = pick('burnt', burnt);
        if (!goal && theftUnits)
            goal = pick('theft', theftUnits);
        if (!goal && late)
            goal = pick('cold', late);
        if (!goal)
            goal = lost + late ? pick('pace', lost + late) : served === 0 ? pick('first', 1) :
                served > clean ? pick('check', served - clean) : g.crafted < g.coatingOrders ? pick('spread', g.coatingOrders - g.crafted) : pick('streak', Math.max(1, g.bestDayStreak));
    }
    const lines = [
        { label: say('实收（含小费）', 'Income incl. tips'), value: '¥' + income },
        { label: say('其中小费', 'Tips included'), value: '¥' + tips },
        { label: say('出餐耗材', 'Food served'), value: '¥' + servedCost },
        { label: say('报废及未完锅', 'Waste and unfinished'), value: '¥' + wasteCost },
        { label: say('失窃', 'Theft'), value: '¥' + theftCost },
        { label: say('免费补货', 'Free restocks'), value: freeRefills + say(' 次 · ', ' trips · ') + refillUnits + say(' 份', ' portions') },
        { label: say('节日赠礼', 'Festival gifts'), value: String(gifts) },
        { label: say('试算净利', 'Estimated profit'), value: '¥' + profit },
    ];
    return { income, tips, servedCost, wasteCost, theftCost, cost, profit, freeRefills, refillUnits, gifts,
        theftUnits, wasteUnits, burnt, late, entries, stars, starCount, goal, lines };
}
