export const stampLevels = [3, 5, 10];
// A saved record owns all stamps up to that level. Only a new crossing
// earns the animation, without another wallet credit or a new save field.
export function streakStamp(streak, record) {
    return streak > record ? stampLevels.find(level => level === streak) ?? 0 : 0;
}
export function stampName(level, zh) {
    switch (level) {
        case 3: return zh ? '初露锋芒' : 'Rising Star';
        case 5: return zh ? '街坊好评' : 'Local Favorite';
        case 10: return zh ? '金牌摊主' : 'Golden Chef';
        default: return '';
    }
}
const deductionLabels = {
    wrong: ['错单', 'wrong order'], cold: ['放凉', 'cold'],
    scorched: ['焦边', 'scorched'], raw: ['生饼', 'raw'], charred: ['糊透', 'burnt']
};
export function moveTip(move) { return move === 'catch' ? 2 : 1; }
export function moveLabel(move, zh) {
    const names = { herbs: ['双料连撒', 'Herb swipe'], sweep: ['一笔出餐', 'Fold & serve'], eggs: ['双蛋同摊', 'Twin eggs'], catch: ['回铲接饼', 'Flip catch'] };
    return names[move][zh ? 0 : 1];
}
// Deductions change the base first. A full spread is a bonus, never a repair bill.
export function priceOrder({ base, correct, taste, warmth, charring, streak, full = false, practice, move, special }) {
    if (practice)
        return { base: 0, deductions: [], tip: 0, craft: 0, earned: 0, practice: true };
    const deductions = [];
    let price = base;
    const reduceTo = (reason, next) => {
        if (next < price)
            deductions.push({ reason, amount: price - next });
        price = next;
    };
    if (taste.doneness === 'raw' || taste.doneness === 'charred') {
        reduceTo(taste.doneness, 0);
    }
    else {
        if (!correct)
            reduceTo('wrong', 3);
        else
            reduceTo('cold', Math.round(base * (.8 + .2 * warmth / 100)));
        const normalPrice = price;
        if (taste.doneness === 'scorched')
            reduceTo('scorched', Math.max(1, Math.round(normalPrice * (.78 - .35 * charring))));
    }
    const clean = correct && taste.doneness === 'ready';
    const craft = clean && full ? 1 : 0;
    const tip = clean ? Math.min(5, Math.max(0, streak - 1)) : 0;
    // A trick is credited only when the matching ticket is served cleanly.
    const bill = { base, deductions, tip, craft, earned: price + tip + craft, practice: false };
    if (clean && special) {
        bill.special = special;
        bill.earned++;
    }
    if (clean && move) {
        bill.move = move;
        bill.earned += moveTip(move);
    }
    return bill;
}
export function receiptParts(bill, zh) {
    const { base, deductions, tip, craft, earned, practice, move, special } = bill;
    const paid = (zh ? '实收 ¥' : 'Paid ¥') + earned;
    if (practice)
        return { paid: zh ? '练习 · 不计收入' : 'Practice · No earnings', parts: [], tricks: [] };
    if (!deductions.length && !tip && !craft && !move && !special)
        return { paid, parts: [], tricks: [] };
    const parts = [(zh ? '原价 ¥' : '¥') + base];
    for (const { reason, amount } of deductions) {
        const label = deductionLabels[reason][zh ? 0 : 1];
        parts.push(zh ? label + '−' + amount : '−' + amount + ' ' + label);
    }
    if (craft)
        parts.push(zh ? '手艺+1' : '+1 skill');
    if (tip)
        parts.push(zh ? '小费+' + tip : '+' + tip + ' tip');
    const tricks = [];
    if (special)
        tricks.push(zh ? (special === 'egg' ? '双蛋同摊+1' : '双脆咔嚓+1') : '+1 special');
    if (move)
        tricks.push(zh ? moveLabel(move, true) + '+' + moveTip(move) : '+' + moveTip(move) + ' ' + moveLabel(move, false));
    return { paid, parts, tricks };
}
export function receiptLine(reaction, zh) {
    const { paid, parts, tricks } = receiptParts(reaction.receipt, zh);
    return parts.length ? [...parts, ...tricks].join(' ') + ' = ¥' + reaction.receipt.earned : paid;
}
