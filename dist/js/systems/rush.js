// The same tickets on each retry make a personal best comparable. First try
// sauce and egg separately, then combine both on a standard pancake.
const rushOpening = [
    { sweet: 1, crisp: 1 },
    { egg: 1, scallion: 1 },
    { egg: 1, sweet: 1, crisp: 1 },
];
// Alternate a challenge with a lighter order, including across the loop.
// Both menus ask for the same number of portions and the same brush/egg work.
function rushMenu(mode) {
    const classic = mode === 'classic';
    return [
        { sweet: 1, chili: 1, youtiao: 1 },
        classic ? { egg: 1, ham: 1 } : { egg: 1, youtiao: 1 },
        { egg: 2, sweet: 1, scallion: 1, crisp: 1 },
        classic ? { chili: 1, chicken: 1 } : { chili: 1, crisp: 1 },
        { egg: 1, sweet: 1, chili: 1, scallion: 1, youtiao: 1 },
        classic ? { egg: 1, sesame: 1, lettuce: 1 } : { egg: 1, cilantro: 1, crisp: 1 },
        { egg: 2, sweet: 1, chili: 1, crisp: 1 },
        classic ? { sweet: 1, pork: 1, lettuce: 1 } : { sweet: 1, scallion: 1, youtiao: 1 },
        { egg: 2, cilantro: 1, chili: 1, youtiao: 1 },
        classic ? { egg: 1, sweet: 1, sausage: 1 } : { egg: 1, sweet: 1, youtiao: 1 },
    ];
}
export class RushRun {
    constructor(mode) {
        this.duration = 90;
        this.score = 0;
        this.orders = 0;
        this.correct = 0;
        this.perfect = 0;
        this.chain = 0;
        this.bestChain = 0;
        this.menu = rushMenu(mode);
    }
    ticketAt(number) {
        const index = number - rushOpening.length;
        const ticket = index < 0 ? rushOpening[number] : this.menu[index % this.menu.length];
        return { batter: 1, ...ticket };
    }
    nextRecipe() { return this.ticketAt(this.orders); }
    peekNext() { return this.ticketAt(this.orders + 1); }
    // Use the identical value for the live display and the final score.
    speedBonus(seconds) {
        const saved = Number.isFinite(seconds) && seconds >= 0 ? Math.floor(18 - seconds + 1e-6) : 0;
        return Math.max(0, Math.min(12, saved)) * 2;
    }
    // Only the service clock decides when the run ends. Pauses must be excluded
    // from seconds. One delivery consumes one ticket, even on a miss.
    deliver(correct, full, seconds) {
        this.orders++;
        if (!correct) {
            this.chain = 0;
            return 0;
        }
        this.correct++;
        if (full)
            this.perfect++;
        this.chain++;
        this.bestChain = Math.max(this.bestChain, this.chain);
        const combo = Math.min(5, this.chain - 1) * 10;
        // Full coating is worth more than the entire speed bonus.
        const earned = 100 + (full ? 50 : 0) + combo + this.speedBonus(seconds);
        this.score += earned;
        return earned;
    }
}
const rushCalls = [
    ['一摊，二翻，三开饭！', 'Spread, flip, dig in!'],
    ['锅边儿响，满街香！', 'Hear that sizzle!'],
    ['出锅喽，趁热走！', 'Hot off the griddle!'],
    ['饼一叠，香一街！', 'Fold it up, serve it hot!'],
    ['手一抬，下一位来！', 'Next up, step right up!'],
    ['拿稳喽，烫手哟！', 'Careful, it’s hot!'],
];
export function rushCall(chain, zh) {
    if (!Number.isInteger(chain) || chain < 1)
        return '';
    return rushCalls[(chain - 1) % rushCalls.length][zh ? 0 : 1];
}
