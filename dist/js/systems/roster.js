import { OrderDeck } from './orders.js';
import { servicePlan, StoryShift, specialRecipe } from './neighborhood.js';
// A reserved place belongs to an order until it is accepted. Retrying,
// switching pans or reloading must never replace it with an easier menu.
export class ServiceRoster {
    constructor(profile) {
        this.profile = profile;
        this.tickets = [];
        this.plan = servicePlan(profile);
        this.bits = this.plan.bits;
        // Restore the day's walk-ins without advancing the game's visual or
        // theft random stream. Rebuilding the menu doesn't change a save.
        let seed = (Math.imul(this.plan.origin, 7919) + this.plan.phase * 233 + 197) >>> 0;
        const deck = new OrderDeck(() => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; });
        const chapter = new StoryShift(profile.story);
        for (let i = 0; i < this.plan.total; i++) {
            const slot = this.storySlot(i);
            const recipe = slot !== undefined ? chapter.ticket(slot).recipe : this.isPlain(i) ? { batter: 1 } :
                this.isSpecial(i) ? specialRecipe(profile.story.signature) : deck.next(this.plan.origin, profile.mode);
            if (slot !== undefined || this.isPlain(i) || this.isSpecial(i))
                deck.remember(recipe);
            this.tickets.push(recipe);
        }
    }
    get total() { return this.plan.total; }
    get done() { let n = 0; for (let m = this.bits; m; m >>>= 1)
        n += m & 1; return n; }
    get left() { return this.total - this.done; }
    get complete() { return this.left === 0; }
    get opening() { return this.plan.phase <= 2; }
    get firstDay() { return this.plan.phase === 1; }
    get suppressTheft() { return this.opening; }
    get totalLabel() { return this.done + '/' + this.total; }
    storySlot(index) {
        return index < this.plan.core ? this.plan.start + index : undefined;
    }
    isPlain(index) { return this.plan.phase === 2 && index === 2; }
    isSpecial(index) { return this.plan.phase === 3 && index === 1 || this.plan.phase === 7 && index === 3; }
    next(queue) {
        if (this.opening && queue.length)
            return;
        for (let i = 0; i < this.total; i++) {
            if (!(this.bits & (1 << i)) && !queue.some(c => c.place === i))
                return i;
        }
    }
    recipe(index) { return { ...this.tickets[index] }; }
    record(c) {
        const i = c.place;
        if (i === undefined || i < 0 || i >= this.total)
            return;
        this.bits |= 1 << i;
        // The v1 story mask still owns its original tickets. Store only new
        // positions, so an old partial shift can be continued as-is.
        if (i >= this.plan.core)
            this.profile.counter = { day: this.profile.days, phase: this.plan.phase, extra: this.bits & this.plan.extraMask, origin: this.plan.origin };
    }
}
