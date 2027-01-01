import { ServiceRoster } from './roster.js';
import { photoJob } from './route.js';
import { StoryShift, servicePlan, specialRecipe } from './neighborhood.js';
export const regularIds = ['wang', 'li', 'mei'];
export function freshRegulars() { return { stamps: 0, lastStampDay: 0, last: {} }; }
const regularOutcomes = ['ready', 'wrong', 'raw', 'scorched', 'charred', 'left'];
function parseRegulars(value, day) {
    const book = freshRegulars();
    const validDay = (d) => Number.isInteger(d) && d >= 1 && d <= day;
    if (!value || typeof value !== 'object')
        return { book, intact: false };
    const { stamps, lastStampDay, today, last } = value;
    let intact = !!last && typeof last === 'object' && !Array.isArray(last);
    if (typeof lastStampDay === 'number' && (validDay(lastStampDay) || lastStampDay === 0)) {
        book.lastStampDay = lastStampDay;
        if (typeof stamps === 'number' && Number.isInteger(stamps) && stamps >= 0 && stamps <= lastStampDay)
            book.stamps = stamps;
        else
            intact = false;
    }
    else
        intact = false;
    if (today && validDay(today.day) && regularIds.includes(today.id) && typeof today.extra === 'boolean') {
        book.today = { day: today.day, id: today.id, extra: today.extra };
    }
    else if (today !== undefined || book.lastStampDay > 0)
        intact = false;
    for (const id of regularIds) {
        const entry = last?.[id];
        if (entry && validDay(entry.day) && regularOutcomes.includes(entry.outcome)) {
            book.last[id] = { day: entry.day, outcome: entry.outcome };
        }
        else if (entry !== undefined)
            intact = false;
    }
    return { book, intact };
}
export function readRegulars(value, day) { return parseRegulars(value, day).book; }
export function validRegulars(value, day) { return parseRegulars(value, day).intact; }
const regularGuests = [[], ['wang', 'mei', 'li', 'wang'], ['li'], ['wang', 'mei', 'li'], ['li', 'wang'], ['li', 'wang', 'mei'], []];
function remainingRegulars(profile) {
    const { core, start } = servicePlan(profile);
    return regularGuests[profile.story.step].filter((_, slot) => slot >= start && slot < start + core && !(profile.story.served & (1 << slot)));
}
export function dailySeat(p) {
    const plan = servicePlan(p), photo = photoJob(p, plan);
    let reserved;
    for (let i = plan.core; i < plan.total; i++) {
        if (plan.bits & 1 << i)
            continue;
        if (plan.phase === 2)
            return { place: i, recipe: { batter: 1 } };
        if ((plan.phase === 3 && i === 1) || (plan.phase === 7 && i === 3)) {
            reserved ?? (reserved = { place: i, recipe: specialRecipe(p.story.signature), id: 'mei' });
        }
        else if (i === photo?.seat && photo.recipe) {
            reserved ?? (reserved = { place: i, recipe: photo.recipe, id: photo.look === 2 ? 'li' : photo.look === 1 ? 'wang' : 'mei' });
        }
        else {
            const original = plan.phase === 3 ? 2 : plan.core;
            if (i !== original || plan.origin !== p.days && plan.phase !== 7) {
                return { place: i, recipe: new ServiceRoster(p).recipe(i) };
            }
            return { place: i };
        }
    }
    return reserved;
}
export function regularPlan(profile, day = profile.days) {
    const book = profile.regulars;
    if (book.today?.day === day)
        return book.today;
    const preferred = regularIds[(day - 1) % regularIds.length], remaining = remainingRegulars(profile);
    const id = remaining.includes(preferred) ? preferred : remaining[0] ?? dailySeat(profile)?.id ?? preferred;
    return { day, id, extra: book.last[id]?.outcome === 'ready' };
}
function regularOrder(plan) {
    const recipe = { batter: 1, egg: 1, sweet: 1 };
    if (plan.id === 'mei')
        recipe.youtiao = 1;
    else
        recipe.crisp = 1;
    if (plan.id === 'li' || (plan.id === 'wang' && plan.extra))
        recipe.scallion = 1;
    if (plan.extra && plan.id === 'mei')
        recipe.cilantro = 1;
    if (plan.extra && plan.id === 'li')
        recipe.crisp = 2;
    return recipe;
}
export function dailyRecipe(profile) {
    const plan = regularPlan(profile), { step, served } = profile.story;
    if (profile.regulars.lastStampDay === plan.day)
        return;
    const { start, core } = servicePlan(profile);
    const slot = regularGuests[step].findIndex((id, i) => i >= start && i < start + core && id === plan.id && !(served & (1 << i)));
    if (slot >= 0)
        return new StoryShift(profile.story).ticket(slot).recipe;
    const seat = dailySeat(profile);
    if (seat)
        return seat.recipe ?? regularOrder(plan);
}
export function regularTicket(profile, plan, slot, queue) {
    if (profile.days !== plan.day)
        return;
    const { day } = plan, book = profile.regulars;
    const id = slot === undefined ? plan.id : regularGuests[profile.story.step][slot];
    const daily = plan.id === id && book.lastStampDay < day;
    if (!id || queue.some(c => c.regular?.id === id))
        return;
    if (slot === undefined) {
        if (!daily || remainingRegulars(profile).includes(id))
            return;
    }
    else if (profile.story.step === 1 && slot === 3 && !daily)
        return;
    const visit = { day, id, daily, previous: book.last[id] };
    const look = { wang: 1, li: 2, mei: 0 }[id];
    return { visit, look, recipe: slot === undefined ? dailySeat(profile)?.recipe ?? regularOrder(plan) : undefined };
}
export function recordRegular(profile, plan, visit, outcome) {
    const { day } = plan, book = profile.regulars;
    if (day !== profile.days || visit && visit.day !== day)
        return;
    if (book.today?.day !== day)
        book.today = { ...plan };
    if (!visit)
        return;
    const { id, daily } = visit;
    const earned = daily && id === book.today.id && outcome === 'ready' && book.lastStampDay < day;
    if (earned) {
        book.lastStampDay = day;
        book.stamps++;
    }
    book.last[id] = { day, outcome };
    const badge = earned && book.stamps % 3 === 0 ? book.stamps / 3 : 0;
    return { id, day, daily, outcome, earned, stamps: book.stamps, badge };
}
export function regularName(id, zh) {
    return (zh ? { wang: '小王', li: '老李', mei: '小美' } : { wang: 'Wang', li: 'Mr Li', mei: 'Mei' })[id];
}
const regularRemarks = {
    ready: ['火候正好', 'Just right'], wrong: ['配料有误', 'Wrong toppings'], raw: ['饼还没熟', 'Undercooked'],
    scorched: ['火候偏大', 'Overdone'], charred: ['饼烤焦了', 'Burnt'], left: ['没等到饼', 'Left hungry']
};
export function regularMemory(profile, id, zh) {
    const last = profile.regulars.last[id];
    if (!last)
        return zh ? '还没遇见' : 'Not met yet';
    return (zh ? '第 ' + last.day + ' 天' : 'Day ' + last.day) + ' · ' + regularRemarks[last.outcome][zh ? 0 : 1];
}
export function regularLine(visit, zh) {
    const { id, previous } = visit;
    if (!previous)
        return (zh ? { wang: '赶早班，带着走！', li: '我爱吃脆的。', mei: '我拍一下再吃！' } :
            { wang: 'Off to work!', li: 'I love a crunch.', mei: 'Photo first!' })[id];
    if (previous.outcome === 'ready')
        return (zh ? { wang: '上回那张，赶上车了！', li: '上回火候正好！', mei: '上回那张真上镜！' } :
            { wang: 'Made my bus last time!', li: 'Perfect heat last time!', mei: 'Loved that last photo!' })[id];
    if (previous.outcome === 'left')
        return zh ? '上回没等到，这次呢？' : 'Had to run last time!';
    if (previous.outcome === 'wrong')
        return zh ? '上回配料没对上。' : 'Check my toppings!';
    if (previous.outcome === 'raw')
        return zh ? '上回还差点火候。' : 'Cook it through this time.';
    return zh ? '上回有点焦，火小些。' : 'Less heat this time!';
}
export function regularBadge(index, zh) {
    if (!Number.isInteger(index) || index < 1)
        return '';
    const names = zh ? ['早班之星', '金脆老友', '街坊招牌'] : ['Early Bird', 'Golden Crisp', 'Local Legend'];
    const tier = Math.ceil(index / names.length);
    return names[(index - 1) % names.length] + (tier > 1 ? ' ' + tier : '');
}
export function regularReply(receipt, zh) {
    if (receipt.badge)
        return (zh ? '新徽章 · ' : 'Badge · ') + regularBadge(receipt.badge, zh);
    if (receipt.earned)
        return zh ? '街坊印章 +1' : 'Stamp +1';
    if (receipt.outcome !== 'ready')
        return regularRemarks[receipt.outcome][zh ? 0 : 1];
    return (zh ? { wang: '上班去啦！', li: '下回还来！', mei: '拍好啦！' } : { wang: 'Off to work!', li: 'I’ll be back!', mei: 'Got the shot!' })[receipt.id];
}
export function regularCard(profile, zh, day = profile.days) {
    const { id } = regularPlan(profile, day);
    const { stamps, lastStampDay, last } = profile.regulars, done = lastStampDay === day;
    const count = done && stamps > 0 && stamps % 3 === 0 ? 3 : stamps % 3;
    const line = done ? (zh ? '今天的印章已收好！' : 'Stamp collected!') : regularLine({ id, day, daily: true, previous: last[id] }, zh);
    return { id, name: regularName(id, zh), line, done, stamps, progress: (zh ? '街坊印章 ' : 'Stamps ') + count + '/3', badge: regularBadge(Math.floor(stamps / 3), zh) };
}
