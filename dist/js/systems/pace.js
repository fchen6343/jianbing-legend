const paceLimit = 32; // A 90-second shift at four seconds per pancake fits easily.
const paceMilestones = [150, 350, 550, 750];
const tenths = (seconds) => Math.round(seconds * 10 + 1e-8);
function validPaceScore(score) {
    return Number.isSafeInteger(score) && score >= 0 && score <= paceLimit * 224;
}
function validSplit(row, previous) {
    if (!Array.isArray(row) || row.length !== 2)
        return false;
    const [time, points] = row;
    if (!validPaceScore(points))
        return false;
    const gain = points - (previous?.[1] ?? 0);
    return Number.isInteger(time) && time > (previous?.[0] ?? 0) && time <= 900 &&
        (gain === 0 || gain >= 100 && gain <= 224);
}
function readSplits(mode, best, raw) {
    if (!best || !raw || raw.length > 1024)
        return [];
    try {
        const saved = JSON.parse(raw);
        if (saved?.v !== 1 || saved.mode !== mode)
            return [];
        const rows = saved.splits;
        if (!Array.isArray(rows) || !rows.length || rows.length > paceLimit)
            return [];
        for (let i = 0; i < rows.length; i++)
            if (!validSplit(rows[i], rows[i - 1]))
                return [];
        // A stale trail (e.g. the score saved but quota blocked the second write)
        // must never be presented as a comparison against the new personal best.
        return rows[rows.length - 1][1] === best ? rows : [];
    }
    catch {
        return [];
    }
}
export class Pace {
    constructor(mode, bestScore = 0, raw = null) {
        this.mode = mode;
        this.splits = [];
        this.best = validPaceScore(bestScore) ? bestScore : 0;
        this.previous = readSplits(mode, this.best, raw);
    }
    record(orders, score, elapsed) {
        if (orders !== this.splits.length + 1 || orders > paceLimit || !Number.isFinite(elapsed) || elapsed > 90)
            return false;
        const split = [tenths(elapsed), score];
        if (!validSplit(split, this.splits[orders - 2]))
            return false;
        this.splits.push(split);
        return true;
    }
    // Compare the next handoff to the elapsed time of that same ticket in
    // the best run. Waiting and retries use the same clock as the score.
    chase(orders, elapsed) {
        const row = this.previous[orders];
        if (!row || orders !== this.splits.length || !Number.isFinite(elapsed) || elapsed < 0 || elapsed > 90)
            return null;
        const now = tenths(elapsed);
        if (now < (this.splits[orders - 1]?.[0] ?? 0))
            return null;
        const [time, score] = row;
        const missed = score === (this.previous[orders - 1]?.[1] ?? 0);
        return { seconds: (time - now) / 10, missed };
    }
    get firstMiss() {
        return this.splits.findIndex(([, score], i) => score === (this.splits[i - 1]?.[1] ?? 0)) + 1;
    }
    // Positive values mean faster or more points at the same handoff.
    get delta() {
        const i = this.splits.length - 1, prior = this.previous[i];
        if (!prior)
            return null;
        const [time, score] = this.splits[i];
        return { seconds: (prior[0] - time) / 10, points: score - prior[1] };
    }
    get score() { return this.splits[this.splits.length - 1]?.[1] ?? 0; }
    get goal() {
        const score = this.score;
        // A single fully coated order reaches the first milestone. Favor a
        // nearer personal best when it is within reach. All bonuses are even.
        const milestone = paceMilestones.find(n => n > score) ?? 250 * (1 + Math.floor(score / 250));
        const beat = 2 * (Math.floor(this.best / 2) + 1);
        const personal = this.best > 0 && score <= this.best && beat <= milestone;
        const target = personal ? beat : milestone;
        return { target, remaining: target - score, personal };
    }
    finish(closedEarly, latestBest = this.best) {
        if (closedEarly || !this.score || !validPaceScore(latestBest) || this.score < Math.max(this.best, latestBest))
            return null;
        // A tie can fill in missing splits for a score-only save, but must not
        // replace a known trail or one that another tab just set.
        if (this.score === this.best && this.previous.length)
            return null;
        if (this.score === latestBest && latestBest > this.best)
            return null;
        return JSON.stringify({ v: 1, mode: this.mode, splits: this.splits });
    }
}
// The best score and its splits live outside the campaign profile. A failed
// write can be retried at the next finish without losing the better run.
export class RushRecord {
    constructor(mode, storage) {
        this.storage = storage;
        this.best = 0;
        this.trail = null;
        this.sessionOnly = false;
        this.dirtyTrail = false;
        this.scoreKey = 'jianbing-legend:rush:' + mode;
        this.trailKey = 'jianbing-legend:pace:' + mode;
        this.refresh();
    }
    refresh() {
        try {
            const store = this.storage();
            const value = Number(store.getItem(this.scoreKey));
            if (!validPaceScore(value))
                return 0;
            if (value > this.best) {
                this.best = value;
                this.trail = null;
                this.dirtyTrail = false;
            }
            if (value === this.best) {
                this.sessionOnly = false;
                if (!this.dirtyTrail)
                    this.trail = store.getItem(this.trailKey);
            }
            return value;
        }
        catch {
            return null;
        }
    }
    finish(score, pace) {
        if (!validPaceScore(score))
            return false;
        const stored = this.refresh(), isRecord = score > this.best;
        const splits = pace?.finish(false, this.best);
        if (isRecord) {
            this.best = score;
            this.sessionOnly = true;
            this.trail = null;
            this.dirtyTrail = false;
        }
        if (splits && score === this.best && !this.dirtyTrail) {
            this.trail = splits;
            this.dirtyTrail = true;
        }
        // If reading failed, we cannot rule out a higher score in another tab.
        if (stored === null || !this.best)
            return isRecord;
        try {
            const store = this.storage();
            if (this.sessionOnly && stored < this.best)
                store.setItem(this.scoreKey, String(this.best));
            if (Number(store.getItem(this.scoreKey)) !== this.best)
                return isRecord;
            this.sessionOnly = false;
            if (this.trail && this.dirtyTrail) {
                store.setItem(this.trailKey, this.trail);
                this.dirtyTrail = false;
            }
        }
        catch { /* Keep pending records in memory while storage is unavailable. */ }
        return isRecord;
    }
}
