export function canChooseSpecial(s) {
    return (s.step === 2 || s.step === 4) && s.served === 0;
}
export function openingRecipe(slot) {
    const recipe = { batter: 1, egg: slot === 3 ? 2 : 1, sweet: 1, crisp: 1 };
    if (slot >= 1)
        recipe.scallion = 1;
    if (slot === 1)
        recipe.cilantro = 1;
    return recipe;
}
export function specialRecipe(signature) {
    return { batter: 1, egg: 1, sweet: 1, crisp: 1, [signature]: 2 };
}
const storySizes = [0, 4, 1, 3, 2, 3, 0];
export function readNeighborhood(value) {
    const rawStep = value?.step, rawMask = value?.served;
    const valid = typeof rawStep === 'number' && Number.isInteger(rawStep) && rawStep >= 1 && rawStep <= 6;
    const step = valid ? rawStep : 1;
    const limit = 1 << storySizes[step];
    let served = valid && typeof rawMask === 'number' && Number.isInteger(rawMask) && rawMask >= 0 && rawMask < limit ? rawMask : 0;
    if (step === 1 && ((served + 1) & served) !== 0)
        served = 0; // the opening tickets are sequential
    return { step, served, signature: value?.signature === 'egg' ? 'egg' : 'crisp' };
}
export function storyCount(s) {
    let count = 0;
    for (let bits = s.served; bits; bits = bits >>> 1)
        count += bits & 1;
    return count;
}
export function storyTitle(s, zh) {
    const names = zh ? ['', '第一笔生意', '老李的老样子', '早高峰', '招牌试吃', '街坊团单', '街坊招牌'] :
        ['', 'First orders', 'Mr Li returns', 'Morning rush', 'Taste test', 'Group order', 'House special'];
    return names[s.step];
}
export function storySignature(s, zh) {
    return s.signature === 'egg' ? (zh ? '双蛋' : 'Double egg') : (zh ? '双脆' : 'Double crisp');
}
export function storyProgress(s, zh) {
    const label = storyTitle(s, zh);
    return s.step === 6 ? label + ' · ' + storySignature(s, zh) : label + '  ' + storyCount(s) + '/' + storySizes[s.step];
}
export function storyIntro(s, zh) {
    const special = storySignature(s, zh);
    const cn = ['', '做好四张入门单。攒够 12 元就能买保温台。', '老李要葱花薄脆，不加香菜。同事想试你的招牌，选哪款？', '三位街坊赶早班，认准标着早班的订单。', '选一款招牌，做给两位街坊尝尝。', '老李带了两位朋友来！三份' + special + '，小料各不相同。', '街坊记住了你的' + special + '饼。接下来，自由经营。'];
    const en = ['', 'Serve four starter tickets. ¥12 buys a warmer.', 'Mr Li wants scallions and a crisp. Pick a special for his friend!', 'Serve the three rush tickets before work.', 'Pick a special for two neighbors to taste.', 'Three ' + special.toLowerCase() + ' orders, each with different toppings.', 'Your ' + special.toLowerCase() + ' is a local favorite. Keep cooking!'];
    if (s.step === 4 && storyCount(s) === 1)
        return zh ? '再做一份' + special + '，让第二位街坊尝尝。' : 'Make one more ' + special.toLowerCase() + ' for the second taster.';
    if (s.step <= 5 && storyCount(s) === storySizes[s.step])
        return zh ? '目标完成！收摊后开启下一段。' : 'Goal met! Close to move on.';
    return (zh ? cn : en)[s.step];
}
export function storyGuest(step, slot, zh) {
    if (step === 1)
        return slot === 2 ? (zh ? '老李' : 'Mr Li') : '';
    if (step === 2)
        return zh ? '老李 · 老样子' : 'Mr Li · Usual';
    const tag = (zh ? ['', '', '', '早班', '试吃', '团单'] : ['', '', '', 'Rush', 'Taste', 'Group'])[step];
    if (step === 5 && slot === 0)
        return zh ? '团单 1 · 老李' : 'Group 1 · Li';
    return tag + ' ' + (slot + 1);
}
export class StoryShift {
    constructor(state) {
        this.state = state;
        this.settled = false;
        this.step = state.step;
        this.mask = state.served;
        this.required = storySizes[this.step];
    }
    get complete() { return this.required > 0 && this.mask === (1 << this.required) - 1; }
    get rush() { return this.step === 3 && !this.complete; }
    nextSlot(queue) {
        for (let slot = 0; slot < this.required; slot++) {
            if (!(this.mask & (1 << slot)) && !queue.some(c => c.storySlot === slot))
                return slot;
        }
        return undefined;
    }
    ticket(slot) {
        if (this.step === 1)
            return { recipe: openingRecipe(slot), look: [1, 0, 2, 1][slot] };
        const base = this.step >= 4 ? specialRecipe(this.state.signature) : { batter: 1, egg: 1, sweet: 1, crisp: 1 };
        const look = [2, 1, 0][slot];
        if (this.step === 2)
            return { recipe: { ...base, scallion: 1 }, look: 2 };
        if (this.step === 3) {
            const orders = [{ ...base, scallion: 1 }, { ...base, egg: 2, cilantro: 1 }, { batter: 1, egg: 1, sweet: 1, chili: 1, youtiao: 1 }];
            return { recipe: orders[slot], look: [1, 0, 2][slot] };
        }
        if (slot === 0)
            base.scallion = 1;
        if (slot === 1)
            base.cilantro = 1;
        if (slot === 2)
            base.chili = 1;
        return { recipe: base, look };
    }
    record(c) {
        const slot = c.storySlot;
        if (this.settled || slot === undefined || slot < 0 || slot >= this.required)
            return;
        this.mask |= 1 << slot;
        this.state.served = this.mask;
    }
    settle() {
        if (this.settled || !this.complete || this.state.step !== this.step)
            return false;
        this.settled = true;
        this.state.step++;
        this.state.served = 0;
        return true;
    }
    report(zh) {
        if (!this.complete)
            return zh ? '还有订单没完成，下次继续。' : 'Finish the remaining orders next shift.';
        const special = storySignature(this.state, zh);
        const cn = ['', '老李说明早还来。', '老李把你的摊子推荐给了早班同事。', '早班客人想尝尝你的招牌。', '两位街坊都选中了' + special + '！', '三份都送到啦！' + special + '成了街坊招牌。'];
        const en = ['', 'Mr Li will be back tomorrow.', 'Mr Li has told the morning crew.', 'The crew wants to try your special.', 'Both tasters picked ' + special.toLowerCase() + '!', 'All three served! ' + special + ' is your signature.'];
        return (zh ? cn : en)[this.step];
    }
}
export function servicePlan(p) {
    const { step, served } = p.story;
    const phase = step === 1 ? (served < 3 ? 1 : 2) : step + 1;
    const start = phase === 2 ? 2 : 0;
    const core = step === 1 ? 2 : storySizes[step];
    const save = p.counter;
    const origin = save?.phase === phase && save.day === p.days && Number.isInteger(save.origin) && save.origin >= 1 && save.origin <= p.days ? save.origin : p.days;
    const total = phase < 7 ? phase + 1 : 6 + (origin - 1) % 3;
    const coreMask = (1 << core) - 1, extraMask = ((1 << total) - 1) & ~coreMask;
    const extra = save?.phase === phase && save.day === p.days && Number.isInteger(save.extra) && save.extra >= 0 &&
        save.extra <= extraMask && !(save.extra & coreMask) ? save.extra : 0;
    let bits = ((served >>> start) & coreMask) | extra;
    // A fully settled snapshot always has the next day. Damaged extra
    // fields cannot auto-complete a day, pay it twice or strand the player.
    if (bits === (1 << total) - 1)
        bits &= coreMask;
    let done = 0;
    for (let m = bits; m; m >>>= 1)
        done += m & 1;
    return { phase, total, start, core, bits, extraMask, done, origin };
}
export function serviceTitle(phase, zh) {
    return (zh ? ['', '初来摆摊', '老李的早饭', '招牌首发', '早高峰', '招牌试吃', '街坊团单', '街坊早市'] :
        ['', 'First orders', 'Mr Li returns', 'House special', 'Morning rush', 'Taste test', 'Group order', 'Local market'])[phase];
}
export function serviceIntro(p, zh) {
    const { phase, total, done } = servicePlan(p), n = total - done;
    const prefix = zh ? (done ? '还剩 ' : '今天 ') + n + ' 位，送完自动收摊。' : n + (n === 1 ? ' guest' : ' guests') + (done ? ' left' : '') + '. Auto-close after the last order. ';
    const guide = zh ? ['', '试试从葱花一路滑到香菜。', '给老李一张葱花薄脆，再试双蛋和回铲。', '老李带同事来啦，选一款招牌。', '几位街坊赶早班，看准锅和小票。', '选一款招牌，请街坊尝尝。', '老李带朋友来了，留心各人的小料。', '看看今天谁来吃招牌。'] :
        ['', 'Swipe across both herbs.', 'Try twin eggs and a flip catch.', 'Choose a special for Mr Li’s friend.', 'Watch each ticket.', 'Pick a special.', 'Check the toppings.', 'Look for the starred order.'];
    return prefix + guide[phase];
}
