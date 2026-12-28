import { DoughSurface, rollLid, wingArc, tuckPose, followFold, flapProfile } from './flex.js';
import { paintBust, customerPose, handoffPose, claySeam, claySprite } from './clay.js';
import { moveLabel } from '../systems/receipt.js';
import { regularName, regularLine, regularReply } from '../systems/regulars.js';
import { firstView, circleToPour } from '../systems/first.js';
import { batterGaps, showReview, serviceBadge, brushBeforeFold, rushGoalText, canSweep, idleGesture, openingRequest, restockStatus, FlipReturn, nextReward } from '../ui.js';
import { storyProgress, storyGuest } from '../systems/neighborhood.js';
import { drawFixture } from './workshop.js';
import { CounterStock, drawProp, drawIron } from './counter.js';
import { coatingStamp, pancakeFace, eggNeighbors } from '../systems/game.js';
import { charm, patienceMultiplier } from '../systems/progress.js';
import { rotorWorking } from '../systems/equipment.js';
import { t, getLanguage, foodLabel } from '../i18n.js';
import { foods, eggAreas, cookTimes, customerComment, swatAt, isPlain } from '../systems/game.js';
import { coatingReview, coatingStatus, serviceLine, serviceStats, trialView, stationRect, ticketSpace, toolRect, toolIds, nextAction, ticketHeader, ticketMark, ingredientStatus, toolEnabled, customerX, restockPhase, clawGeometry, foldTarget, tutorialStepCount, insideGriddle } from '../ui.js';
const herbStyles = {
    scallion: { w: 14, h: 10, flight: .166, settle: .132 },
    cilantro: { w: 21, h: 15, flight: .25, settle: .078 },
    sesame: { w: 7.7, h: 4.6, flight: .143, settle: .158 },
};
const herbs = Object.keys(herbStyles);
const sprinkleTime = .235;
function pinchPoint(u) {
    // The fingers travel over the back half of the iron, clear of the order.
    const swing = Math.sin(Math.PI * u);
    return { x: 489 + 302 * u, y: 444 - 15 * swing + 2.5 * Math.sin(4 * Math.PI * u), floor: 505 - 13 * swing };
}
// A pinch covers all four quarters. Choose the sparsest of several candidate
// spots, including previous pinches, instead of stamping concentric rings.
function scatterPlan(id) {
    let seed = (herbs.indexOf(id) + 1) * 7933;
    const random = () => { seed = seed * 16807 % 2147483647; return seed / 2147483647; };
    const used = [];
    const portions = Array.from({ length: 5 }, () => Array.from({ length: 25 }, (_, i) => {
        const quadrant = (i - 1) % 4;
        let x = 0, y = 0, best = -1;
        for (let j = 0; j < 7; j++) {
            const a = (quadrant + random()) * Math.PI / 2;
            const r = i === 0 ? .04 + .105 * random() : i <= 4 ? .86 + .08 * random() : Math.sqrt(.038 + .82 * random());
            const px = Math.cos(a) * r, py = Math.sin(a) * r;
            let space = 4;
            for (const point of used)
                space = Math.min(space, (point.x - px) ** 2 + (point.y - py) ** 2);
            if (space > best) {
                best = space;
                x = px;
                y = py;
            }
        }
        used.push({ x, y });
        const u = Math.min(1, Math.max(0, .5 + .46 * x + .10 * (random() - .5)));
        const angle = (random() - .5) * (id === 'scallion' ? .94 : 3.1), size = .78 + .36 * random(), spin = (random() < .5 ? -1 : 1) * (.65 + .35 * random());
        // A paired swipe releases both herbs at once. The green rings fall ahead
        // of the leaves, even if both trays were touched in the same frame.
        const release = Math.min(1, Math.max(0, (u - .14) / .76));
        const flight = herbStyles[id].flight + .022 * (size - .74) + .012 * (y + 1) * .5;
        return { x: 640 + 190 * x, y: 502 + 79 * y, angle, size, spin, flight, delay: sprinkleTime * release, origin: pinchPoint(release) };
    }).sort((a, b) => a.delay - b.delay));
    // Every added portion releases its first piece immediately, even if all
    // of that portion's sampled positions fall a little right of the rim.
    for (const pieces of portions) {
        const earliest = pieces[0].delay;
        if (earliest > 0)
            for (const piece of pieces) {
                piece.delay -= earliest;
                piece.origin = pinchPoint(piece.delay / sprinkleTime);
            }
    }
    return portions;
}
const herbPlans = new Map();
export function herbScatter(id, portion) {
    if (!herbPlans.has(id))
        herbPlans.set(id, scatterPlan(id));
    return herbPlans.get(id)[portion];
}
// The second skip is shorter and lower. Landing exactly on the ground at
// both contacts keeps the shadow attached even at a low frame rate.
function rebound(t, second) {
    const u = t < .66 ? t / .66 : (t - .66) / .34;
    return 4 * u * (1 - u) * (t < .66 ? 1 : second);
}
export function herbMotion(id, p, age) {
    const { origin, flight, spin } = p, settle = herbStyles[id].settle;
    if (age >= flight + settle)
        return { x: p.x, y: p.y, floor: p.y, lift: 0, angle: p.angle, width: 1, height: 1, back: false };
    const t = Math.max(0, Math.min(1, age / flight)), air = 1 - t;
    const landing = Math.max(0, (age - flight) / settle), drag = 1 - easeFold(landing);
    const arc = 4 * t * air, hop = rebound(landing, id === 'sesame' ? .35 : id === 'scallion' ? .18 : .04);
    const leaf = id === 'cilantro', seed = id === 'sesame';
    const flutter = leaf ? Math.sin(3 * Math.PI * t) * arc : 0;
    const slide = seed ? 8 : leaf ? 2 : 5;
    const x = origin.x * air + p.x * t + spin * (arc * (seed ? 21 : leaf ? 6 : 12) + flutter * 9 - t * drag * slide);
    const floor = origin.floor * air + p.y * t + spin * arc * 6;
    const lift = (origin.floor - origin.y) * air + arc * ((seed ? 26 : leaf ? 17 : 21) + 6 * spin)
        + flutter * 3 + hop * (seed ? 7 : leaf ? 1.8 : 4.8);
    // The hollow scallion rolls on its edge, the light leaf rocks back and
    // forth and the narrower seed turns end over end before its two skips.
    const roll = leaf ? Math.cos(5.1 * air + flutter * .95) : Math.cos(air * (seed ? 8.6 : 5.9) * spin);
    const angle = p.angle + spin * ((leaf ? 2.65 : seed ? 7.4 : 3.9) * air + flutter * .68 + (leaf ? .16 : seed ? 1.28 : 1.02) * drag);
    const scale = 1 + .28 * lift / 74;
    return { x, y: floor - lift, floor, lift, angle, width: scale,
        height: scale * ((leaf ? .22 : .37) + (leaf ? .78 : .63) * Math.abs(roll)), back: roll < 0 };
}
// Stagger adjacent lanes so the scored sausages stay visible on either side
// of the center stick. Each triple is the local center and tilt of one slice.
const fillingLanes = {
    ham: { points: [[-98, -19, -.24], [0, -22, -.025], [97, -19, .23]], w: 73, h: 27 },
    pork: { points: [[-101, 26, .07], [5, 24, -.11], [105, 27, -.06]], w: 65, h: 22 },
    sausage: { points: [[-139, 6, -.20], [-31, 13, .08], [139, 7, .18]], w: 61, h: 20 },
    chicken: { points: [[-81, 43, .13], [3, 47, -.05], [84, 42, -.16]], w: 64, h: 23 },
    lettuce: { points: [[-104, -36, -.16], [-53, -42, .07], [0, -39, -.11], [54, -41, .15], [105, -37, -.06]], w: 66, h: 36 },
    crisp: { points: [[-85, -1, .09], [4, -2, -.09], [86, 1, .13]], w: 61, h: 32 },
};
const pieceCuts = {
    ham: { tilt: .22, edge: [[6, 457], [19, 444], [104, 403], [120, 398], [131, 400], [142, 414], [145, 430], [139, 450], [119, 475], [79, 499], [69, 501], [48, 482], [18, 480], [8, 473]] },
    pork: { tilt: .38, edge: [[231, 520], [249, 509], [269, 505], [298, 490], [328, 478], [351, 460], [372, 447], [385, 448], [396, 457], [397, 475], [386, 492], [356, 503], [325, 519], [292, 531], [268, 545], [246, 550], [234, 544]] },
    sausage: { tilt: .66, edge: [[464, 523], [469, 510], [489, 491], [520, 471], [544, 454], [565, 443], [580, 443], [594, 450], [594, 468], [580, 487], [544, 514], [511, 540], [491, 548], [479, 548], [467, 542]] },
    chicken: { tilt: -.70, edge: [[9, 667], [22, 640], [30, 632], [45, 633], [55, 642], [66, 645], [78, 657], [94, 663], [107, 678], [119, 682], [131, 699], [145, 713], [152, 733], [148, 743], [133, 751], [114, 747], [95, 737], [81, 723], [66, 716], [49, 704], [36, 699], [22, 682]] },
    lettuce: { tilt: .57, edge: [[658, 541], [669, 523], [681, 493], [697, 467], [714, 447], [730, 432], [744, 425], [749, 419], [759, 424], [765, 416], [776, 420], [778, 431], [785, 433], [789, 443], [786, 453], [794, 460], [789, 469], [793, 480], [785, 487], [785, 497], [773, 504], [763, 503], [758, 516], [742, 522], [728, 524], [710, 538], [694, 541], [684, 555], [673, 555]] },
    crisp: { tilt: .18, edge: [[603, 245], [755, 201], [769, 204], [794, 306], [784, 317], [764, 322], [750, 333], [744, 350], [624, 384], [613, 367]] },
    youtiao: { tilt: 1.08, edge: [[207, 750], [207, 690], [307, 543], [326, 531], [348, 534], [360, 549], [374, 542], [390, 550], [391, 578], [305, 767], [289, 776], [250, 770], [247, 760], [225, 762]] },
    scallion: { tilt: 0, edge: [[474, 161], [477, 155], [484, 151], [493, 151], [501, 155], [505, 163], [505, 174], [502, 179], [494, 183], [482, 182], [476, 178], [474, 172]] },
    cilantro: { tilt: .3, edge: [[612, 94], [614, 83], [620, 81], [618, 72], [624, 67], [634, 67], [632, 61], [642, 57], [651, 62], [656, 73], [663, 68], [670, 74], [670, 87], [679, 92], [687, 103], [677, 100], [664, 97], [656, 102], [646, 95], [637, 100], [627, 95], [621, 97]] },
    sesame: { tilt: 0, edge: [[93, 342], [101, 341], [108, 343], [110, 347], [105, 351], [98, 352], [92, 348]] },
};
function easeFold(value) { const u = Math.max(0, Math.min(1, value)); return u * u * (3 - 2 * u); }
export function packingPose(time, thickness = 0) {
    const t = Math.max(0, Math.min(.7, time)), full = Math.max(0, Math.min(1, thickness / 32));
    const lift = easeFold(t / .32), arc = Math.sin(Math.PI * lift), align = easeFold(t / .26);
    const unfold = easeFold((t - .045) / .255), insert = easeFold((t - .32) / .224);
    // The bottom buckles on impact. The creases relax a beat later than the food.
    const press = Math.sin(Math.PI * easeFold((t - .465) / .15));
    const rebound = Math.sin(Math.PI * easeFold((t - .551) / .149));
    const compression = press - .31 * rebound, opening = unfold * (1 - .25 * insert + .13 * compression);
    return {
        centerX: 640 - 10 * lift - 21 * arc + 2 * compression, centerY: 502 - 74 * lift + (63 - 6 * full) * insert + 4 * compression,
        scale: 1 - .394 * lift, tilt: -.155 * arc + .095 * lift - .105 * insert + .04 * compression,
        blade: easeFold(t / .085) * (1 - easeFold((t - .34) / .11)),
        bagX: 630 + 40 * (1 - align), bagY: 571 - 107 * lift + 4 * compression,
        angle: .29 * (1 - align) - .022 * align + .042 * compression,
        opacity: easeFold((t - .015) / .115), opening, insert, compression,
        width: .5 + (.55 + .034 * full) * unfold + .05 * compression,
        height: .2 + .8 * lift - .105 * compression, lipDrop: (12 + 4 * full) * opening + 2 * compression
    };
}
export function parcelPose(age, start, hand, held, scale, packed) {
    const time = Math.max(0, age), t = Math.min(1, time / (held ? .265 : .425));
    const ease = easeFold(t / .87), arc = Math.sin(Math.PI * ease), side = Math.sign(hand.x - start.x);
    const shrink = easeFold(t / .95);
    return {
        x: start.x + (hand.x - start.x) * ease + side * arc * (held ? 4 : 14),
        y: start.y + (hand.y - start.y) * ease - arc * (held ? 12 : 58) + 4 * Math.sin(Math.PI * easeFold((t - .76) / .24)),
        tilt: (held ? -.075 : 0) * (1 - ease) + side * (.16 * arc + .048 * ease),
        size: scale * (1 - shrink) + .345 * shrink,
        wrap: Math.min(.7, Math.max(0, packed) + time * 1.95),
        opacity: 1 - easeFold((t - .71) / .29)
    };
}
// Both lips meet at the gussets. The far one peels away first, while the
// front dips over the warm roll. The little teeth stay attached to the paper.
function paperRim(c, pose, front) {
    const arch = front ? 6 + pose.lipDrop : 3 - 18 * pose.opening;
    const half = front ? 72 : 72 - 5 * pose.opening;
    c.beginPath();
    for (let i = 0; i <= 32; i++) {
        const x = i / 16 - 1, y = 15 + arch * (1 - x * x) + (i % 2 ? 2.7 : 0);
        if (i)
            c.lineTo(x * half, y);
        else
            c.moveTo(x * half, y);
    }
}
const fillingOrder = ['lettuce', 'ham', 'pork', 'chicken', 'sausage', 'crisp', 'youtiao'];
const landingDelay = (id) => id === 'lettuce' ? .12 : .073;
function placeFilling(id, portion) {
    const offset = [0, 14, -18, 8, -8][portion];
    if (id === 'youtiao')
        return [{ x: 640 + offset * .8, y: 502 + [0, 23, -24, 39, -39][portion],
                w: 169, h: 22, angle: offset * .004, mirror: false, variant: 0 }];
    const { points, w, h } = fillingLanes[id];
    return points.map(([dx, dy, tilt], i) => {
        // The first row stays where it landed. The second fans out on the other
        // side, and ingredients already close to the center need a wider step.
        const across = portion % 2 === 1;
        const row = id === 'crisp' ? dy + [0, 27, -27, 44, -44][portion] :
            id === 'sausage' ? dy + [0, -26, 20, -43, 36][portion] : dy * [1, -1, .39, -.48, .74][portion];
        const shade = 1 + .04 * Math.sin(i * 7 + portion * 3);
        const width = w * shade, height = h * shade, angle = tilt * (across ? -1 : 1) + offset * .004;
        // Reserve room for the tilted corners on the curved edge.
        const hMax = Math.abs(Math.sin(angle)) * width / 2 + height / 2;
        const wMax = Math.abs(Math.sin(angle)) * height / 2 + width / 2;
        const end = 201 * Math.sqrt(1 - ((Math.abs(row) + hMax) / 87) ** 2) - wMax;
        const x = 640 + Math.max(-end, Math.min(end, dx + offset));
        return { x, y: 502 + row, w: width, h: height, angle, mirror: id === 'lettuce' ? x < 640 : across, variant: (i + portion) % 3 };
    });
}
const fillingPlans = new Map(fillingOrder.map(id => [id, Array.from({ length: 5 }, (_, i) => placeFilling(id, i))]));
export function fillingPieces(id, portion) { return fillingPlans.get(id)[portion]; }
// A thin cutlet lands almost flat. Ham and leaves drape, a cylinder
// rolls, and a rigid wafer rocks briefly on its snapped corner.
const drops = {
    ham: { flight: .218, settle: .17, rise: 54, hop: 2.3, slide: 5, bend: 9, tilt: .38, squash: .16 },
    pork: { flight: .184, settle: .135, rise: 50, hop: 1.4, slide: 4, bend: 4, tilt: .22, squash: .10 },
    sausage: { flight: .19, settle: .21, rise: 56, hop: 4.6, slide: 13, bend: 0, tilt: .32, squash: .14 },
    chicken: { flight: .17, settle: .12, rise: 47, hop: 1.7, slide: 3, bend: 0, tilt: .19, squash: .065 },
    lettuce: { flight: .26, settle: .16, rise: 56, hop: 2.5, slide: 4, bend: 8, tilt: .39, squash: .085 },
    crisp: { flight: .22, settle: .18, rise: 56, hop: 7.4, slide: 6, bend: 0, tilt: .54, squash: .018 },
    youtiao: { flight: .21, settle: .2, rise: 58, hop: 4.5, slide: 5, bend: 4.5, tilt: .135, squash: .19 },
};
export function fillingMotion(id, p, age) {
    const d = drops[id];
    if (age >= d.flight + d.settle)
        return { x: p.x, y: p.y, floor: p.y, lift: 0, angle: p.angle, width: 1, height: 1, bend: 0 };
    const t = Math.max(0, Math.min(1, age / d.flight)), air = 1 - t, arc = 4 * t * air;
    const landing = Math.max(0, (age - d.flight) / d.settle), drag = 1 - easeFold(landing);
    const leaf = id === 'lettuce', wafer = id === 'crisp', roll = id === 'sausage';
    const side = id === 'pork' || wafer ? -1 : 1, spin = p.variant === 1 ? -side : side;
    const flutter = leaf ? arc * Math.sin(3 * Math.PI * t) : 0;
    const hop = rebound(landing, wafer ? .31 : roll ? .22 : .11);
    const impact = Math.sin(Math.PI * Math.min(1, landing * 3.6));
    const drift = side * Math.min(61, 239 - (p.x - 640) * side - p.w / 2);
    const x = p.x + air * drift + side * d.slide * t * drag + spin * flutter * 11;
    const floor = 496 * air + p.y * t;
    const lift = d.rise * air + arc * (leaf ? 13 : wafer ? 18 : 16) + d.hop * hop;
    const rock = drag * Math.cos(landing * Math.PI * 2.6);
    const angle = p.angle + spin * (d.tilt * air + (wafer ? .19 : roll ? .075 : .045) * rock + .16 * flutter);
    const bend = d.bend * (air * (.62 + .38 * Math.sin(Math.PI * t)) + flutter * .45 - .56 * impact + .24 * hop);
    const tilt = wafer ? Math.abs(Math.cos(4.75 * air)) : leaf ? Math.abs(Math.cos(3 * air + flutter * .8)) : 1;
    const width = 1 + .10 * air + d.squash * .4 * impact;
    const height = (.24 + .76 * tilt) * (1 + .22 * air - d.squash * impact + (roll ? .14 * hop : 0));
    return { x, y: floor - lift, floor, lift, angle, width, height, bend };
}
// Keep the same pieces and horizontal spacing when the wings tuck in. A second
// youtiao adds height along the middle, lettuce lifts the ends, a wafer stays thin.
const layerThickness = { lettuce: 4, ham: 3, pork: 5, chicken: 7, sausage: 8, crisp: 5, youtiao: 12 };
export function wrapContour(p) {
    const layers = fillingOrder.flatMap(id => {
        const count = (p.ingredients[id] || 0) - (p.underside[id] || 0);
        return Array.from({ length: count }, (_, n) => fillingPieces(id, n).map(piece => {
            const dx = piece.x - 640;
            const x = 640 + Math.sign(dx) * Math.min(Math.abs(dx), 208 - Math.abs(dx)) * .87;
            // Let a second stick sit on its own visible line rather than hiding it under the first.
            const yOffset = id === 'youtiao' ? (piece.y - 502 - (count === 2 ? 11.5 : 0)) * (count > 2 ? .26 : .39) : (piece.y - 502) * .18;
            return { ...piece, id, x, yOffset };
        })).flat();
    });
    const edge = Array.from({ length: 17 }, (_, i) => {
        const x = 536 + 13 * i, arch = 1 - ((x - 640) / 104) ** 2;
        let volume = 0;
        for (const layer of layers) {
            const d = Math.abs(x - layer.x) / (layer.w * .49 + 23);
            volume += layerThickness[layer.id] * (1 - easeFold((d - .48) / .52));
        }
        const depth = 3 + 28 * (1 - Math.exp(-volume / 28));
        const crest = 433 - 13 * arch - .46 * depth;
        return { x, depth, crest, lip: crest + 1 + .77 * depth, seam: 502 + arch * (2 + .49 * depth) };
    });
    return { layers, edge, thickness: edge.reduce((sum, e) => sum + e.depth, 0) / edge.length };
}
function foldRidge(ctx, points, key, move = true) {
    const first = points[0], last = points[points.length - 1];
    if (move)
        ctx.moveTo(first.x, first[key]);
    else
        ctx.lineTo(first.x, first[key]);
    for (let i = 1; i < points.length - 1; i++) {
        const a = points[i], b = points[i + 1];
        ctx.quadraticCurveTo(a.x, a[key], (a.x + b.x) / 2, (a[key] + b[key]) / 2);
    }
    ctx.lineTo(last.x, last[key]);
}
const sauceShades = {
    sweet: ['#8b3716', '#6a2610', '#4c190a'],
    chili: ['#d43c16', '#b6230e', '#8b190a'],
};
// Fixed hot spots keep expanding bubbles anchored to the dough across frames.
const batterBubbles = Array.from({ length: 24 }, (_, i) => {
    const a = i * 2.39996, r = Math.sqrt((i + .5) / 24);
    return { x: 640 + Math.cos(a) * 182 * r, y: 502 + Math.sin(a) * 77 * r, r: 3.5 + (i * 7 % 5), phase: i * .618, period: 1.05 + (i % 5) * .18 };
});
function coatingSurface() {
    const surface = document.createElement('canvas');
    surface.width = 410;
    surface.height = 184;
    return surface;
}
// Pigment is opaque in this small mask; its translucency is applied once at
// composition. Even slow, densely sampled strokes leave an even layer.
function depositCoating(c, stamp, color, complete) {
    c.fillStyle = color;
    c.beginPath();
    c.ellipse(stamp.x - 435, stamp.y - 410, stamp.rx, stamp.ry, 0, 0, Math.PI * 2);
    c.fill();
    if (complete) {
        // Fill the last pinholes behind existing paint. Never tint earlier colors.
        c.globalCompositeOperation = 'destination-over';
        c.fillRect(0, 0, 410, 184);
        c.globalCompositeOperation = 'source-over';
    }
}
export class Scene {
    crunch(dish, x) { this.crumbs = { dish, at: this.clock, x }; }
    setBlade(pan, x) {
        this.blade = { pan, side: x < 640 ? -1 : 1, since: this.clock - .3 };
    }
    catchLanded(pan, side) {
        // Unfolding resets the pan's flip animation. The catch itself happens only once.
        this.landing = { pan, side, at: this.clock + Math.max(0, .30 - pan.flippedFor) };
    }
    constructor(canvas, source) {
        this.canvas = canvas;
        this.traceAlpha = 0;
        this.carrying = false;
        this.sweeping = false;
        this.priming = null;
        this.reduced = false;
        this.ringGuide = true;
        this.pressing = false;
        this.queued = false;
        this.lifting = false;
        this.crispAim = null;
        this.returning = null;
        this.idleSeconds = 0;
        this.hits = [];
        this.clock = 0;
        this.pointer = { x: -100, y: -100 };
        this.dragging = false;
        this.toolAngle = 0;
        this.muted = false;
        this.tutorialDone = false;
        this.refillPrevious = 0;
        this.refillFlash = 0;
        this.flipAge = 1;
        this.toast = '';
        this.toastAge = 0;
        this.touchFocus = '';
        this.touchAge = 0;
        this.effects = [];
        this.visibleFold = 0;
        this.creaseAt = -1;
        this.bagDelay = 0;
        this.counter = new CounterStock();
        this.phoneStock = new CounterStock();
        this.pieces = new Map();
        this.crackedEgg = null;
        this.crackTime = -1;
        this.eggPullDirection = new WeakMap();
        this.wetLips = new WeakMap();
        this.eggTexture = new WeakMap();
        this.sauceTexture = new WeakMap();
        this.sauceStamps = {};
        this.ingredientArrivals = new WeakMap();
        this.arrivals = new Map();
        this.departures = [];
        this.previousCustomers = [];
        // A lifted or folding surface only captures the food attached to it.
        this.settleFood = false;
        // The tray art is painted for a heap. At phone scale a single piece
        // needs a readable cut edge and a distinct underside while rolling.
        this.herbFaces = new Map();
        this.ctx = canvas.getContext('2d');
        const picture = (path) => { const img = new Image(); img.src = path; return img; };
        this.market = source?.market ?? picture('./assets/counter-stock.webp');
        this.trayFood = source?.trayFood ?? picture('./assets/tray-food.webp');
        this.background = source?.background ?? picture('./assets/clay-alley.webp');
        this.neighbors = source?.neighbors ?? picture('./assets/clay-neighbors.webp');
        this.foodAtlas = source?.foodAtlas ?? picture('./assets/food-toon.webp');
        this.hands = source?.hands ?? picture('./assets/hands-toon.webp');
        this.kitchen = source?.kitchen ?? picture('./assets/clay-kitchen.webp');
    }
    box(x, y, w, h, color, r = 12) { const c = this.ctx; c.fillStyle = color; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); }
    panel(x, y, w, h, color = '#fff3d9', r = 16) {
        const c = this.ctx;
        c.save();
        const light = parseInt(color.slice(1, 3), 16) > 210;
        c.shadowColor = '#391f13a1';
        c.shadowBlur = 9;
        c.shadowOffsetY = 4;
        this.box(x, y + 2, w, h, light ? '#b98c5d' : '#432014', r);
        c.shadowColor = 'transparent';
        this.box(x, y, w, h, color, r);
        const glaze = c.createLinearGradient(x, y, x + w * .12, y + h);
        glaze.addColorStop(0, '#fff7d729');
        glaze.addColorStop(.35, '#fff5db04');
        glaze.addColorStop(1, '#783b0b12');
        c.fillStyle = glaze;
        c.fill();
        c.lineWidth = 1.5;
        c.strokeStyle = light ? '#fff3d7d4' : '#fedfad72';
        c.beginPath();
        c.roundRect(x + 1, y + 1, w - 2, h - 2, r);
        c.stroke();
        c.restore();
    }
    text(s, x, y, size = 18, color = '#452e25', align = 'center', maxWidth = 1180, bold = false) { const c = this.ctx; c.font = `${bold || size >= 22 ? '600 ' : ''}${size}px system-ui,-apple-system,sans-serif`; c.fillStyle = color; c.textAlign = align; c.fillText(t(s), x, y, maxWidth); }
    ellipse(x, y, rx, ry, color) { const c = this.ctx; c.fillStyle = color; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), 0, 0, Math.PI * 2); c.fill(); }
    path(points, fill, stroke = '#704632', width = 2) { const c = this.ctx; c.beginPath(); points.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); c.fillStyle = fill; c.fill(); c.strokeStyle = stroke; c.lineWidth = width; c.stroke(); }
    hit(id, x, y, w, h) { this.hits.push({ id, x, y, w, h }); }
    hovered(id) { const h = this.hits.find(v => v.id === id); return !!h && this.pointer.x >= h.x && this.pointer.x <= h.x + h.w && this.pointer.y >= h.y && this.pointer.y <= h.y + h.h; }
    sprite(index, x, y, w, h = w) {
        if (index === 20) {
            this.foodArt('youtiao', x, y, w, h);
            return;
        }
        const id = index === 13 ? 'rake' : index === 14 ? 'blade' : index === 17 ? 'pail' : 'coin';
        claySprite(this.ctx, this.kitchen, id, x, y, w, h);
    }
    atlasFood(index, x, y, w, h) { const im = this.foodAtlas; if (!im.complete || !im.naturalWidth)
        return; const cells = [[.02, .025, .235, .22], [.28, .035, .18, .21], [.50, .05, .235, .19], [.75, .03, .24, .21], [.01, .28, .24, .18], [.26, .28, .23, .17], [.50, .28, .23, .17], [.75, .25, .24, .225], [0, .49, .245, .18], [.255, .485, .235, .19], [.50, .48, .235, .19], [.75, .475, .24, .21], [0, .70, .25, .24], [.255, .66, .235, .30], [.50, .685, .24, .26], [.75, .70, .24, .25]]; const [sx, sy, sw, sh] = cells[index], scale = Math.min(w / (sw * im.naturalWidth), h / (sh * im.naturalHeight)), dw = sw * im.naturalWidth * scale, dh = sh * im.naturalHeight * scale; const dx = x + (w - dw) / 2, dy = y + (h - dh) / 2, c = this.ctx; c.save(); if (index === 13) {
        c.beginPath();
        [[.55, 0], [1, 0], [1, .44], [.35, 1], [0, 1], [0, .68]].forEach(([px, py], i) => i ? c.lineTo(dx + px * dw, dy + py * dh) : c.moveTo(dx + px * dw, dy + py * dh));
        c.closePath();
        c.clip();
    } c.drawImage(im, sx * im.naturalWidth, sy * im.naturalHeight, sw * im.naturalWidth, sh * im.naturalHeight, dx, dy, dw, dh); c.restore(); }
    foodArt(id, x, y, w, h) { const index = foods.findIndex(f => f[0] === id); if (index >= 0)
        this.atlasFood(index, x, y, w, h); }
    handArt(index, x, y, w, h) { const im = this.hands; if (!im.complete || !im.naturalWidth)
        return; const ranges = [[0, .36], [.36, .32], [.715, .285]], r = ranges[index]; this.ctx.drawImage(im, r[0] * im.naturalWidth, 0, r[1] * im.naturalWidth, im.naturalHeight, x, y, w, h); }
    person(look, x, y, w = 182, h = 208, pose = 'order') {
        paintBust(this.ctx, this.neighbors, look, pose, x, y, w, h);
    }
    focusRing(r, color = '#ffe29a') { const c = this.ctx; c.save(); c.shadowColor = color; c.shadowBlur = 10; c.strokeStyle = color; c.lineWidth = 2.2; c.beginPath(); c.roundRect(r.x - 3, r.y - 3, r.w + 6, r.h + 6, 12); c.stroke(); c.restore(); }
    crackEgg(p) { this.crackedEgg = p.heldEgg; this.crackTime = this.clock; }
    dropEgg(p, direction) {
        const layer = p.eggLayers[p.eggLayers.length - 1];
        if (layer)
            this.eggPullDirection.set(layer, Math.sign(direction) || 1);
    }
    notify(message, id = '', g) {
        this.toast = message;
        this.toastAge = 2;
        this.touchFocus = id;
        this.touchAge = 1.5;
        if (id === 'flip')
            this.flipAge = 0;
        if (id.startsWith('food:')) {
            const food = id.slice(5);
            if (g && food !== 'batter') {
                const portions = this.ingredientArrivals.get(g.cooking) ?? new Map();
                const times = portions.get(food) ?? [];
                times[(g.cooking.ingredients[food] || 1) - 1] = this.clock;
                portions.set(food, times);
                this.ingredientArrivals.set(g.cooking, portions);
            }
            else {
                const index = foods.findIndex(f => f[0] === food), r = stationRect(index);
                this.effects.push({ kind: 'food', age: 0, life: food === 'batter' ? .68 : .37, x: r.x + r.w / 2, y: r.y + r.h / 2, tx: 640, ty: 496, index: index === 13 ? 20 : index });
            }
        }
        if (id === 'serve' && g) {
            for (let n = 0; n < 5; n++)
                this.effects.push({ kind: 'coin', age: -n * .07, life: .9, x: 640 + n * 13, y: 295, tx: 654, ty: 49, index: 19 });
        }
    }
    drawPhoneFood(c, g, id, r, focus) {
        this.phoneStock.bind(g.inventory);
        const held = id === 'egg' ? g.pans.filter(pan => pan.heldEgg).length : 0;
        this.phoneStock.draw(c, this.market, this.trayFood, id, g.inventory.stock[id] - held, r, this.clock, food => this.servingSprite(food), focus);
    }
    drawTool(g, i, r) {
        const c = this.ctx, p = g.cooking, id = toolIds[i], enabled = toolEnabled(g, id) || id === 'bag' && canSweep(g);
        this.ellipse(r.x + 52, r.y + 49, 31, 4, '#25180f66');
        c.save();
        c.globalAlpha = (enabled || !g.started) ? .98 : .47;
        if (id === 'bag')
            this.atlasFood(15, r.x + 18, r.y - 2, 68, 58);
        else if (id === 'fold') {
            this.path([[r.x + 26, r.y + 7], [r.x + 76, r.y + 7], [r.x + 68, r.y + 44], [r.x + 32, r.y + 44]], '#ecc985', '#a47242', 1.5);
            this.path([[r.x + 26, r.y + 7], [r.x + 53, r.y + 26], [r.x + 76, r.y + 7]], '#f7dba2', '#a47242', 1.5);
            if (['folding', 'folded'].includes(p.stage))
                this.text('↶', r.x + 52, r.y + 34, 27, '#80532e');
        }
        else
            this.sprite([13, 14, 15, 16, 17][i], r.x + 20, r.y - 2, 65, 58);
        c.restore();
    }
    draw(g, dt, portrait = false) {
        const c = this.ctx;
        this.clock += dt;
        this.hits = [];
        this.flipAge += dt;
        this.toastAge = Math.max(0, this.toastAge - dt);
        this.touchAge = Math.max(0, this.touchAge - dt);
        c.clearRect(0, 0, 1280, 720);
        const street = this.background, seam = Math.round(street.naturalHeight * claySeam), counterY = 327;
        const sky = Math.round(seam * .18);
        c.drawImage(street, 0, sky, street.naturalWidth, seam - sky, 0, 0, 1280, counterY);
        const shade = c.createLinearGradient(0, 0, 0, 400);
        shade.addColorStop(0, '#35251b55');
        shade.addColorStop(1, '#6c432000');
        c.fillStyle = shade;
        c.fillRect(0, 0, 1280, 400);
        if (!g.rush)
            this.drawDecor(g, portrait);
        const isChinese = getLanguage() === 'zh';
        this.panel(20, 17, 310, 65, '#452d24ed', 15);
        this.text(g.rush ? (isChinese ? '早市快手' : 'Morning rush') : '煎饼摊传奇', 42, 49, 25, '#ffe4b2', 'left', 268);
        const day = (isChinese ? '第 ' + g.profile.days + ' 天 · ' : 'DAY ' + g.profile.days + ' · ') + (g.story ? storyProgress(g.profile.story, isChinese) : g.profile.mode === 'tianjin' ? t('纯血天津人模式') : t(g.profile.shop ? '街角小店' : '街角煎饼摊'));
        this.text(g.rush ? rushGoalText(g, isChinese) : day, 43, 69, g.rush ? 15 : 12, '#efd2a2', 'left', 260);
        if (g.streak > 1 && !portrait && !g.rush)
            this.text((isChinese ? '连对 ' + g.streak + ' 单 · 连单分 ' + g.bonusPoints : g.streak + ' in a row · ' + g.bonusPoints + ' combo pts'), 42, 113, 13, '#fff1ae', 'left', 232);
        const p = g.cooking;
        if (this.landing && (this.landing.pan !== p || p.stage !== 'flipped' || this.clock - this.landing.at > .85))
            this.landing = undefined;
        const action = nextAction(g, this.returning, this.queued);
        const stats = serviceStats(g, action.step, isChinese).map(([label, value], i) => [label, value, 567 + 149 * i]);
        for (const [label, value, x] of stats) {
            this.panel(x, 19, 136, 60, '#fff2dceF', 13);
            this.text(label, x + 16, 40, 13, '#8c6a4c', 'left', 106);
            this.text(value, x + 16, 66, 23, g.time < 30 && label === '剩余时间' ? '#b34e3a' : '#553529', 'left', x === 567 && !g.rush ? 75 : 106);
            if (x === 567 && !g.rush && !g.tutorial)
                this.sprite(19, x + 93, 35, 34, 34);
        }
        const customers = g.started ? g.customers : ([{ id: -1, look: 0, patience: 100, max: 100 }, { id: -2, look: 1, patience: 100, max: 100 }, { id: -3, look: 2, patience: 100, max: 100 }]);
        for (const old of this.previousCustomers)
            if (!customers.some(v => v.id === old.id)) {
                if (!customers.some((_, i) => customerX(i, g.profile.shop) === old.x))
                    this.departures.push({ look: old.look, x: old.x, age: 0 });
            }
        // The portrait crop starts at y=102. Keep a full row for the canvas fringe above the nameplates.
        const awningOnPhone = portrait && g.profile.equipped.includes('awning');
        const nameY = awningOnPhone ? 125 : 104, nameH = portrait ? 36 : 27, personY = nameY + nameH + 4;
        const guestWidth = g.profile.shop ? 144 : customers.length === 1 ? 251 : 190;
        const hitHalf = g.profile.shop ? 67 : customers.length === 1 ? 107 : 91;
        customers.forEach((v, i) => {
            const x = customerX(i, g.profile.shop), age = (this.arrivals.get(v.id) ?? 0) + dt;
            this.arrivals.set(v.id, age);
            const enter = Math.min(1, age / (g.rush ? .15 : .24)), selected = v.id === g.target?.id;
            const visitor = g.customers.find(customer => customer.id === v.id)?.regular;
            const guest = visitor ? (visitor.daily ? '★ ' : '') + regularName(visitor.id, isChinese) : 'special' in v && v.special && (!('storySlot' in v) || v.storySlot === undefined) ?
                (v.special === 'egg' ? (isChinese ? '招牌双蛋' : 'Twin eggs') : (isChinese ? '招牌双脆' : 'Two crisps')) :
                g.story && 'storySlot' in v && typeof v.storySlot === 'number' ? storyGuest(g.story.step, v.storySlot, getLanguage() === 'zh') : '';
            c.save();
            c.globalAlpha = this.reduced ? 1 : .55 + .45 * enter;
            const active = selected && g.started;
            if (active)
                this.ellipse(x, 305, g.profile.shop ? 65 : 88, 19, '#ffe0a060');
            const who = (isChinese ? ['学生', '骑手', '老李'] : ['Student', 'Rider', 'Mr Li'])[v.look];
            if (portrait) {
                const short = 'special' in v && v.special ?
                    v.special === 'egg' ? (isChinese ? '双蛋' : '2 eggs') : (isChinese ? '双脆' : '2 crisps') :
                    guest ? guest.split(' · ')[0] : active ? (isChinese ? '制作中' : 'Cooking') : who;
                const width = g.profile.shop ? 119 : 143;
                this.panel(x - width / 2, nameY, width, nameH, active ? '#a54325' : '#fff3ddee', 11);
                this.text(short, x, nameY + 27, 27, active ? '#fff8d5' : '#683319', 'center', width - 11, true);
            }
            else if (active) {
                this.panel(x - 70, nameY, 140, nameH, '#b24e30', 9);
                this.text(guest ? '▸ ' + guest : '正在制作', x, nameY + nameH / 2 + 6, 16, '#fff5d6', 'center', 129, true);
            }
            else {
                this.panel(x - 55, nameY, 110, nameH, '#fff1d7e8', 9);
                this.text(guest || who, x, nameY + nameH / 2 + 6, 15, '#74513c', 'center', 100, true);
            }
            const pose = 'recipe' in v ? customerPose(v, p, selected, age, this.reduced) : 'order';
            const waiting = pose === 'order' || pose === 'smell';
            const breathe = this.reduced ? 0 : Math.sin(this.clock * 2.6 + i) * (waiting ? 1.6 : .7);
            const rise = selected && customers.length === 1 ? 7 : 0;
            const lean = !this.reduced && pose === 'watch' ? 4 : 0;
            const top = personY - rise + (this.reduced ? 0 : (1 - enter) * 20) + breathe;
            this.person(v.look, x + lean, top, guestWidth, 331 - personY + rise, pose);
            if (g.started) {
                if (!g.rush) {
                    this.box(x - 53, 320, 106, 5, '#503c2b80', 3);
                    this.box(x - 53, 320, 106 * Math.max(0, v.patience / v.max), 5, v.patience < 30 ? '#c6563f' : '#8ea968', 3);
                    if (v.patience < 25)
                        this.text('!', x + (g.profile.shop ? 54 : 66), personY + 36, 24, '#fff1cc');
                }
                if (g.rush) {
                    const focus = g.cooking.stage === 'bagged', large = portrait ? 1.34 : 1;
                    this.panel(x - 70 * large, 315 - 35 * large, 140 * large, 35 * large, '#2f5146f5', 9);
                    const str = focus ? (isChinese ? '递给我！' : 'Serve here') : g.rushLive ? (isChinese ? '快手 +' : 'Speed +') + g.rushSpeed : (isChinese ? '第 1 单' : 'Order 1');
                    this.text(str, x, 315 - 11 * large, 17 * large, '#ffebbd', 'center', 127 * large);
                }
                else if (g.guidedOrder && selected) {
                    const width = g.profile.shop ? 133 : portrait ? 181 : 162;
                    this.panel(x - width / 2, portrait ? 261 : 269, width, portrait ? 49 : 38, '#fff1d8f5', 10);
                    const deliver = g.cooking.stage === 'bagged' || this.carrying || g.openingMove === 'sweep' && canSweep(g);
                    const words = deliver ? (isChinese ? '递给我！' : 'Serve here') : openingRequest(g, isChinese);
                    this.text(words, x, portrait ? 293 : 294, portrait ? 23 : 18, '#71381b', 'center', width - 12, true);
                }
                else if ('recipe' in v) {
                    const entries = Object.entries(v.recipe).filter(([id]) => id !== 'batter');
                    this.panel(x - 59, 281, 118, 34, '#fff1d8fa', 8);
                    if (!entries.length)
                        this.text(getLanguage() === 'zh' ? '只要白饼' : 'Plain only', x, 304, 15, '#704124', 'center', 108, true);
                    if (entries.length > 3)
                        this.text('+' + (entries.length - 2), x + 39, 304, 16, '#7d4423', 'center', 32, true);
                    entries.slice(0, entries.length > 3 ? 2 : 3).forEach(([id, n], k) => { this.foodArt(id, x - 53 + k * 37, 282, 25, 22); this.text(String(n), x - 25 + k * 37, 308, 9, '#65462e'); });
                }
                this.hit('customer:' + v.id, x - hitHalf, 102, 2 * hitHalf, 224);
                if (selected && (g.cooking.stage === 'bagged' || this.carrying)) {
                    const half = g.profile.shop ? 62 : 84;
                    this.focusRing({ x: x - half, y: personY, w: 2 * half, h: 316 - personY });
                }
            }
            c.restore();
        });
        // A free patch of street, separate from both the plate and the order.
        // On a full counter the compact nameplate and order take priority.
        const visitor = g.target?.regular;
        if (visitor && g.started && !g.ended && !g.theft && !g.rush && !g.tutorial &&
            !(g.reaction && showReview(g)) && g.customers.length <= 2 && !this.carrying) {
            const n = g.customers.length === 2;
            const cx = n ? (g.profile.shop ? 777 : 882) : 776;
            const w = n ? (g.profile.shop ? 280 : 248) : portrait ? 448 : 326, sz = portrait ? 28 : 19;
            const y = portrait ? 153 : 161;
            const who = (visitor.daily ? (isChinese ? '今日单  ·  ' : 'Daily  ·  ') : '') + regularName(visitor.id, isChinese);
            const h = portrait ? 96 : 70;
            this.panel(cx - w / 2, y, w, h, '#fff0cffa', 13);
            this.path([[cx - w / 2 + 17, y + h - 3], [cx - w / 2 + 4, y + h + 10], [cx - w / 2 + 47, y + h - 3]], '#fff0cf', '#fff0cf', 1);
            this.text(who, cx, y + h * .39, sz * .87, '#9e431f', 'center', w - 24, true);
            this.text(regularLine(visitor, isChinese), cx, y + h * .81, sz, '#60341c', 'center', w - 24, true);
        }
        this.previousCustomers = customers.map((v, i) => ({ id: v.id, look: v.look, x: customerX(i, g.profile.shop) }));
        this.departures = this.departures.filter(d => (d.age += dt) < .4);
        for (const d of this.departures) {
            c.save();
            c.globalAlpha = 1 - d.age / .4;
            this.person(d.look, d.x + d.age * 90, personY, guestWidth, 326 - personY);
            c.restore();
        }
        if (g.rush)
            this.drawRushPreview(g, portrait);
        else
            this.drawRestock(g, dt, portrait);
        // The near edge of the same street painting hides the feet of the people behind the counter.
        c.drawImage(street, 0, seam, street.naturalWidth, street.naturalHeight - seam, 0, counterY, 1280, 720 - counterY);
        drawIron(c, this.kitchen);
        if (g.cooking.heavyPlate)
            this.drawHeavyRim();
        this.counter.bind(g.inventory);
        const heldEggs = g.pans.reduce((n, pan) => n + (pan.heldEgg ? 1 : 0), 0);
        for (const [id] of g.availableFoods) {
            const i = foods.findIndex(f => f[0] === id), r = stationRect(i), key = 'food:' + id;
            this.hit(key, r.x, r.y, r.w, r.h);
            const focus = this.hovered(key) || (g.started && !g.ended && action.focus.includes(key));
            const count = g.inventory.stock[id] - (id === 'egg' ? heldEggs : 0);
            if (!portrait)
                this.counter.draw(c, this.market, this.trayFood, id, count, r, this.clock, food => this.servingSprite(food), focus);
        }
        if (!portrait && g.started && !g.ended && p.stage !== 'empty')
            this.drawCookingStatus(p);
        if (circleToPour(g))
            this.drawPourGuide(g);
        if (!portrait && action.key === '双料连撒' && !g.paused)
            this.drawHerbLink(c, ['scallion', 'cilantro'].map(id => stationRect(foods.findIndex(([f]) => f === id))));
        // Keep the heat, input and payment clocks independent of the presentation.
        // On an early release the same sheet can settle back on the iron.
        const packed = p.stage === 'bagged', bent = p.stage === 'folded' || packed;
        const goal = bent ? 1 : p.stage === 'folding' ? p.foldProgress : 0;
        if (this.foldDish !== p) {
            this.visibleFold = packed || p.stage === 'folded' && p.foldTime > .3 ? 1 : 0;
            this.foldDish = p;
            this.creaseAt = -1;
            this.foldFaces = undefined;
        }
        if (this.reduced)
            this.visibleFold = goal;
        if (packed && this.packingDish !== p) {
            this.packingDish = p;
            this.bagDelay = (1 - this.visibleFold) / 3.32;
        }
        const earlier = this.visibleFold;
        this.visibleFold = followFold(earlier, goal, dt, p.foldDragging);
        if (earlier < 1 && this.visibleFold === 1)
            this.creaseAt = this.clock;
        if (this.visibleFold === 0 && !bent && p.stage !== 'folding')
            this.foldFaces = undefined;
        const unfolding = p.stage === 'flipped' && this.visibleFold > 0;
        if (p.stage !== 'empty') {
            c.save();
            const turn = p.stage === 'flipped' ? Math.min(1, p.flippedFor / .38) : 1;
            const ready = action.focus.includes('flip') && p.canFlip(g.requiredEggs, g.tutorial) && !g.flipperActive &&
                (!p.ingredients.egg || p.eggSpread === 1) && (!this.dragging || this.lifting) &&
                (this.lifting || !this.sprinkling(p));
            if (ready && this.blade?.pan !== p)
                this.blade = { pan: p, side: 1, since: this.clock };
            const inFlight = turn < 1 && !this.reduced;
            const contact = this.landing?.pan === p ? this.clock - this.landing.at : -1;
            const springBack = !this.reduced && contact >= 0 && contact < .23 ? Math.sin(contact / .23 * Math.PI) : 0;
            const settle = p.stage === 'flipped' && turn === 1 ? 1 - Math.min(1, (p.flippedFor - .38) / .10) : 0;
            c.translate(640, 505 - 9 * springBack);
            c.scale(1 + .025 * settle, 1 - .08 * settle);
            c.translate(-640, -505);
            if (packed && this.visibleFold >= 1) {
                if (g.warmingActive)
                    this.drawWarmer();
                if (!this.carrying)
                    this.drawFilledBag(p, false, Math.max(0, p.foldTime - this.bagDelay));
            }
            else if (p.stage === 'folding' || bent || unfolding) {
                const rest = this.creaseAt < 0 ? 1 : Math.min(1, (this.clock - this.creaseAt) / .18);
                const spring = this.reduced || this.visibleFold < 1 ? 0 : Math.sin(rest * Math.PI) * (1 - rest);
                c.translate(640, 540);
                c.scale(1 + .047 * spring, 1 - .11 * spring);
                c.translate(-640, -540);
                if (this.pressing && !this.reduced) {
                    c.translate(640, 543);
                    c.scale(1.035, .9);
                    c.translate(-640, -543);
                }
                if (!this.carrying)
                    this.drawWrapped(p, this.visibleFold);
            }
            else if (ready || inFlight)
                this.drawBladeLift(p, ready ? 0 : turn);
            else
                this.drawPancake(p);
            c.restore();
            if (p.stage !== 'bagged')
                this.drawVapour(p);
        }
        if (p.stage === 'bagged' && !g.tutorial && !g.rush && !this.carrying) {
            const temperature = Math.round(g.servingWarmth);
            const zh = getLanguage() === 'zh', warm = g.warmRemaining;
            const heatLabel = warm ? (zh ? '保温 ' + warm + ' 秒' : 'Hot for ' + warm + 's') : (zh ? '温度 ' + temperature + '%' : 'Heat ' + temperature + '%');
            this.panel(718, 551, 153, 29, '#4b3427f3', 8);
            this.text(heatLabel, 794, 571, 16, temperature >= 75 ? '#ffe8ac' : '#ffc6a0', 'center', 141, true);
        }
        if (g.canPressFold && !this.carrying && p.foldTime >= .16)
            this.drawPress(p);
        if (p.stage === 'egg')
            this.drawEggOpening(p, !g.tutorial);
        if (p.stage === 'flipped' && (this.crispAim || this.crumbs?.dish === p))
            this.drawCrunch(p);
        if (this.sweeping && p.stage === 'flipped') {
            c.save();
            c.lineCap = 'round';
            c.setLineDash([7, 8]);
            c.lineWidth = 4;
            c.strokeStyle = '#ffe9ada6';
            c.beginPath();
            c.moveTo(747, 619);
            c.quadraticCurveTo(628, 554, 620, 440);
            c.stroke();
            c.setLineDash([]);
            this.path([[609, 458], [619, 435], [635, 453]], '#ffe28d', '#774430', 2);
            c.restore();
        }
        if (p.stage === 'flipped' && !p.activeSauce) {
            if (this.returning || this.landing?.pan === p)
                this.drawFlipCatch(p);
            else if (p.flippedFor >= .091 && p.flippedFor < .42 && !this.reduced) {
                const u = (p.flippedFor - .091) / .329, side = this.blade?.pan === p ? this.blade.side : 1;
                c.save();
                c.globalAlpha = Math.min(1, u * 6, (1 - u) * 4);
                c.translate(640 + side * (85 + 125 * u), 520 + 40 * u);
                c.scale(side, 1);
                c.rotate(1.32 + .33 * u);
                this.sprite(14, -35, -97, 132, 116);
                c.restore();
            }
        }
        // Tools sit in a single physical rail and reveal names on hover/touch.
        this.panel(362, 627, 561, 57, '#5c3523fa', 12);
        toolIds.forEach((id, i) => {
            const r = toolRect(i);
            this.hit(id, r.x, r.y, r.w, r.h);
            if (portrait)
                return;
            const hover = this.hovered(id);
            this.drawTool(g, i, r);
            if (hover)
                this.focusRing(r);
            if (action.focus.includes(id) && g.started && !g.ended)
                this.focusRing(r, '#e9c780');
        });
        // The selected recipe is a single icon checklist, with the no-cilantro exception explicit.
        if (!portrait && g.target && g.started && !g.ended)
            this.drawTicket(g);
        // A short hand holds telescoping metal sections. Only the tool extends.
        const claw = clawGeometry(g);
        if (g.theft && claw && portrait && !g.swatterActive && !g.theft.slapped)
            this.hit('slap', claw.hx - 38, claw.hy - 29, 76, 70);
        if (g.theft && claw && (!portrait || g.swatterActive)) {
            const th = g.theft, { sx, sy, hx, hy, extension } = claw, angle = Math.atan2(hy - sy, hx - sx), distance = Math.hypot(hx - sx, hy - sy);
            c.save();
            c.translate(sx, sy);
            c.rotate(angle);
            c.lineCap = 'round';
            for (let i = 0; i < 3; i++) {
                const end = distance * (i + 1) / 3;
                c.strokeStyle = '#3f4b48';
                c.lineWidth = 12 - i * 3;
                c.beginPath();
                c.moveTo(i * distance / 3, 0);
                c.lineTo(end, 0);
                c.stroke();
                c.strokeStyle = ['#c8d4ce', '#e3eae3', '#f7f4df'][i];
                c.lineWidth = 7 - i * 2;
                c.beginPath();
                c.moveTo(i * distance / 3, -1);
                c.lineTo(end, -1);
                c.stroke();
            }
            this.box(-13, -10, 37, 20, '#985537', 6);
            this.box(-9, -7, 27, 5, '#d58a55', 3);
            c.translate(distance, 0);
            const jaw = extension > .8 ? 6 : 13;
            c.strokeStyle = th.slapped ? '#e3ac63' : '#4a5d55';
            c.lineWidth = 6;
            for (const sign of [-1, 1]) {
                c.beginPath();
                c.moveTo(-8, sign * 4);
                c.lineTo(13, sign * jaw);
                c.lineTo(24, sign * jaw * .55);
                c.stroke();
            }
            c.strokeStyle = '#dce4d7';
            c.lineWidth = 2;
            for (const sign of [-1, 1]) {
                c.beginPath();
                c.moveTo(-7, sign * 4);
                c.lineTo(13, sign * jaw);
                c.lineTo(24, sign * jaw * .55);
                c.stroke();
            }
            if (!th.slapped && th.remaining < 1.4)
                this.foodArt(th.food, 6, -14, 27, 27);
            c.restore();
            c.save();
            c.translate(sx - 7, sy - 2);
            c.rotate(angle + Math.PI * .2);
            this.handArt(2, -5, -8, 45, 47);
            c.restore();
            if (th.slapped) {
                c.strokeStyle = '#fff1be';
                c.lineWidth = 3;
                for (let j = 0; j < 5; j++) {
                    const a = j * 1.25;
                    c.beginPath();
                    c.moveTo(hx + Math.cos(a) * 25, hy + Math.sin(a) * 25);
                    c.lineTo(hx + Math.cos(a) * 35, hy + Math.sin(a) * 35);
                    c.stroke();
                }
            }
            if (g.swatterActive) {
                // Swing at the hand holding the tongs, clear of the customer's face and the cooking surface.
                const recoil = th.slapped ? 1 - th.remaining / .65 : 0;
                const windup = th.slapped ? 0 : Math.max(0, (th.remaining - swatAt) / (3 - swatAt));
                const lift = windup * windup + Math.sin(recoil * Math.PI * .7);
                c.save();
                c.globalAlpha *= Math.min(1, (1 - windup) * 5, (1 - recoil) * 3);
                c.translate(sx + 10 + lift * 64, sy - 6 - lift * 48);
                c.rotate(-1.1 + windup * .7 - recoil * .5);
                c.scale(.68, .68);
                drawFixture(c, 'swatter', -75, -68, 240, 185);
                c.restore();
                if (th.slapped) {
                    c.save();
                    c.globalAlpha *= 1 - recoil;
                    for (let j = 0; j < 7; j++) {
                        const a = j * Math.PI * 2 / 7, r = 32 + 24 * recoil;
                        c.strokeStyle = j % 2 ? '#ffb242' : '#fff8cf';
                        c.lineWidth = 5;
                        c.lineCap = 'round';
                        c.beginPath();
                        c.moveTo(sx + Math.cos(a) * r, sy + Math.sin(a) * r);
                        c.lineTo(sx + Math.cos(a) * (r + 10), sy + Math.sin(a) * (r + 10));
                        c.stroke();
                    }
                    c.restore();
                }
            }
            else {
                const labelX = Math.max(72, Math.min(1208, hx));
                this.panel(labelX - 70, hy - 56, 140, 23, th.slapped ? '#e2ebc4' : '#ffe3ab', 7);
                this.text(th.slapped ? '夹子收好啦' : '快点夹子！ ' + th.remaining.toFixed(1), labelX, hy - 40, 11, '#663b27', 'center', 132);
                if (!th.slapped) {
                    this.hit('slap', hx - 38, hy - 29, 76, 70);
                    this.hit('slap', sx - 24, sy - 19, 49, 51);
                }
            }
        }
        if (p.stage === 'batter') {
            const auto = rotorWorking(g);
            if (!this.traceAlpha && (this.ringGuide || g.tutorial || auto))
                this.drawBatterRing(p, auto ? p.rotorAngle : undefined);
            if (!auto)
                this.drawWetEdge(p);
        }
        if (this.traceAlpha)
            this.drawFirstTrace(p, this.reduced);
        this.drawRotor(g);
        if (!g.paused && !this.lifting && p.stage === 'egg' && this.blade?.pan === p && toolEnabled(g, 'flip') && !this.dragging) {
            c.save();
            c.lineCap = 'round';
            c.lineJoin = 'round';
            for (const direction of [-1, 1]) {
                const x = 640 + direction * (229 + 4 * Math.cos(this.clock * 5)), y = 503;
                c.beginPath();
                c.moveTo(x + direction * 12, y);
                c.lineTo(x - direction * 13, y);
                c.moveTo(x - direction * 5, y - 8);
                c.lineTo(x - direction * 13, y);
                c.lineTo(x - direction * 5, y + 8);
                c.strokeStyle = '#532914ca';
                c.lineWidth = 8;
                c.stroke();
                c.strokeStyle = '#ffe9ac';
                c.lineWidth = 4;
                c.stroke();
            }
            c.restore();
        }
        const gap = p.gapTarget;
        if (gap && !g.paused && !this.dragging) {
            c.save();
            c.lineWidth = 2;
            c.strokeStyle = '#773d19';
            c.fillStyle = '#ffedaa';
            c.beginPath();
            c.arc(gap.x, gap.y, 5 + Math.sin(this.clock * 4), 0, 2 * Math.PI);
            c.fill();
            c.stroke();
            c.restore();
        }
        this.drawFoldGuide(g, !brushBeforeFold(g) && (action.focus.includes('fold:edge') || (!g.tutorial && p.canFold())));
        const brushing = p.stage === 'flipped' && !!(p.ingredients.sweet || p.ingredients.chili);
        if (brushing && this.dragging && insideGriddle(this.pointer.x, this.pointer.y)) {
            this.drawSauceBrush(this.pointer.x, this.pointer.y, this.toolAngle, p.activeSauce === 'chili' ? '#ae321a' : '#60301e', p);
        }
        const demo = !g.tutorial && (this.traceAlpha || p.stage === 'batter') ? null : idleGesture(g, this.idleSeconds, action);
        if (demo)
            this.drawGesture(demo, brushing ? p.activeSauce : undefined);
        if (this.dragging && !p.heldEgg && ['batter', 'egg'].includes(p.stage)) {
            c.save();
            c.beginPath();
            c.rect(335, 405, 610, 210);
            c.clip();
            c.translate(this.pointer.x, this.pointer.y);
            c.rotate(this.toolAngle * .45);
            this.handArt(0, -55, -37, 205, 187);
            c.restore();
        }
        this.effects = this.effects.filter(f => (f.age += dt) < f.life);
        for (const f of this.effects) {
            if (f.age < 0)
                continue;
            const u = Math.min(1, f.age / f.life), ease = 1 - (1 - u) ** 2, x = f.x + (f.tx - f.x) * ease, y = f.y + (f.ty - f.y) * ease - Math.sin(u * Math.PI) * (f.kind === 'coin' ? 70 : 44);
            c.save();
            c.globalAlpha = f.kind === 'text' ? 1 - u : 1;
            if (f.kind === 'text')
                this.text(f.label || '', x, y, 17, f.color || '#fff');
            else if (f.kind === 'food') {
                const id = f.index === 20 ? 'youtiao' : foods[f.index][0];
                if (id === 'batter') {
                    if (p.stage !== 'batter') {
                        c.restore();
                        return false;
                    }
                    this.drawLadle(f.x, f.y, f.tx, f.ty, u);
                }
                else if (id !== 'egg' || u < .68) {
                    c.translate(x, y);
                    c.rotate(Math.sin(u * Math.PI) * .35);
                    this.foodArt(id, -25, -18, 50, 36);
                }
            }
            else
                this.sprite(f.index, x - 20, y - 20, 40, 40);
            c.restore();
        }
        const hovered = [...this.hits].reverse().find(h => this.pointer.x >= h.x && this.pointer.x < h.x + h.w && this.pointer.y >= h.y && this.pointer.y < h.y + h.h);
        const tip = hovered?.id || (this.touchAge ? this.touchFocus : '');
        const hint = tip.startsWith('food:') || tip.startsWith('order:') ? foodLabel(tip.split(':')[1], g.profile.mode === 'tianjin') :
            tip === 'fold' && ['folding', 'folded'].includes(p.stage) ? '展开煎饼' : ['刮板', '铲子 · 翻面', '折叠', '纸袋', '丢弃'][toolIds.indexOf(tip)];
        const feedback = this.returning ? action.detail : this.toastAge > 0 ? this.toast : hint;
        if (feedback || (!g.tutorial && action.key !== '刷匀酱料')) {
            this.panel(361, 689, 563, 27, '#3c3028ef', 9);
            this.text(feedback || (this.tutorialDone ? action.key : action.detail), 642, 707, 14, '#ffedce', 'center', 533);
            if (!feedback && action.progress > 0 && action.progress < 1)
                this.box(379, 712, 527 * action.progress, 2, '#e6bd78', 1);
        }
        if (!portrait && !g.tutorial && g.started && !g.ended && !g.paused && action.key === '刷匀酱料') {
            this.panel(20, 110, 305, 127, '#fff5dff5', 16);
            this.text(action.key, 40, 143, 22, '#a24a31', 'left', 225, true);
            this.drawInstruction(action.detail, 40, 173);
            this.text(getLanguage() === 'zh' ? '找亮点补空白 · 向上拖饼底收边' : 'Fill the dot · Pull up to fold', 40, 215, 14, '#855632', 'left', 265);
        }
        if (g.rush) {
            this.text(isChinese ? '出餐 ' + g.rush.orders + '  ·  涂满 ' + g.rush.perfect : g.rush.orders + ' served · ' + g.rush.perfect + ' full', 29, 699, 14, '#ffedcc', 'left', 275);
            this.text(isChinese ? '做对 +100 · 涂满 +50 · 连单加分' : 'Correct +100 · Full +50 · Chain bonus', 1248, 704, 14, '#fff3d6', 'right', 280, true);
        }
        else
            this.text('出餐 ' + g.served + '  ·  离开 ' + g.lost, 29, 699, 12, '#ffedcc', 'left', 280);
        if (!g.rush && !g.tutorial && g.profile.events[g.profile.festival] < 6) {
            const total = g.profile.events[g.profile.festival];
            this.text(getLanguage() === 'zh' ? '节日奖励 · 正确出餐 ' + total + '/6' : 'Festival reward · ' + total + '/6 correct', 1248, 704, 15, '#fff3d6', 'right', 280, true);
        }
        if (!portrait && (g.guidedOrder || g.rush || !g.target || g.foldOmissions.length || g.canCarryFold || g.missedEgg || g.target?.special && p.stage !== 'empty' ||
            p.doneness === 'scorched' || p.doneness === 'charred' || g.fixedExtra && g.target && isPlain(g.target.recipe) || g.catchAvailable && (action.focus.includes('flip') || action.key === '一笔出餐')) && !g.tutorial && !g.paused && !g.ended && action.key !== '刷匀酱料') {
            this.panel(20, 124, 305, 96, '#fff4dbf2', 13);
            this.text(action.key, 40, 158, 23, '#973e27', 'left', 263, true);
            this.drawInstruction(action.detail, 40, 184);
        }
        if (portrait && g.tutorial)
            this.hit('skip', 40, 243, 265, 35);
        if (!portrait && g.tutorial && g.started && !g.paused && !g.ended) {
            this.panel(20, 110, 305, 174, '#fff5dff5', 16);
            this.text('实操新手教程', 40, 136, 16, '#6a432b', 'left', 205);
            this.text(`${action.step} / ${tutorialStepCount}`, 304, 136, 14, '#a24a31', 'right', 58);
            this.text(action.key, 40, 169, 24, '#a24a31', 'left', 265, true);
            this.drawInstruction(action.detail, 40, 196);
            if (action.key === '刷匀酱料')
                this.text(getLanguage() === 'zh' ? '补齐亮点，再放' + foodLabel('crisp', g.profile.mode === 'tianjin') : 'Fill the dot, then add a crisp', 40, 231, 14, '#855632', 'left', 265);
            this.box(40, 245, 265, 29, '#f1dfbe', 7);
            this.text('跳过教程', 172, 265, 14, '#803b25');
            this.hit('skip', 40, 243, 265, 35);
            const focus = action.focus[0], h = focus === 'egg:crack' ? { x: 585, y: 464, w: 110, h: 65 } : focus === 'egg:open' && p.heldEgg ? { x: p.heldEgg.x - 55, y: p.heldEgg.y - 60, w: 110, h: 65 } : focus === 'scrape' ? (p.stage === 'batter' || brushing ? undefined : { x: 575, y: 460, w: 130, h: 60 }) : this.hits.find(v => v.id === focus);
            if (h) {
                const x = h.x + h.w / 2, y = h.y - 12 - Math.sin(this.clock * 4) * 4;
                this.path([[x - 10, y - 15], [x + 10, y - 15], [x, y]], '#fff1b5', '#a8662f');
                if (!focus.startsWith('food:') && (focus !== 'fold:edge' || !p.foldDragging))
                    this.focusRing(h);
            }
        }
        if (!portrait && g.reaction && showReview(g) && !g.ended && !g.paused) {
            const reaction = g.reaction, x = customerX(reaction.slot, g.profile.shop);
            c.save();
            c.globalAlpha = Math.min(1, (2.8 - reaction.age) * 3);
            const zh = getLanguage() === 'zh', badge = serviceBadge(g, reaction, zh);
            const noteX = g.rush ? 631 : g.customers.length <= 1 ? 741 : Math.max(485, Math.min(965, x));
            const portraitRoom = !g.rush && g.customers.length <= 1;
            this.panel(noteX - (portraitRoom ? 184 : 157), 149, portraitRoom ? 383 : 314, badge ? 77 : 55, '#fff5dff7', 13);
            if (portraitRoom)
                this.person(reaction.customer.look, noteX - 147, 151, badge ? 72 : 58, badge ? 73 : 52, handoffPose(reaction));
            const messageX = noteX + (portraitRoom ? 42 : 0);
            const title = reaction.regular?.earned ? regularReply(reaction.regular, zh) :
                reaction.shout || customerComment(reaction.customer, reaction.actual, reaction.taste);
            this.text([title, coatingReview(reaction, zh)].filter(Boolean).join(' · '), messageX, 170, 14, '#583b2d', 'center', 294, true);
            this.text(serviceLine(g, reaction, zh), messageX, 192, 14, '#27543d', 'center', 294, true);
            if (badge)
                this.text(badge, messageX, 215, 14, '#a13c1a', 'center', 294, true);
            c.restore();
        }
    }
    drawRotor(g, trial = false) {
        if (!g.profile.rotorOwned || g.tutorial)
            return;
        const c = this.ctx, p = g.cooking, d = p.rotorDeploy, working = rotorWorking(g), angle = p.rotorAngle;
        c.save();
        // A parked mast, hinged arm and radial wooden blade are tied to real machine state.
        const metal = c.createLinearGradient(880, 0, 930, 0);
        metal.addColorStop(0, '#627973');
        metal.addColorStop(.45, '#e5e9da');
        metal.addColorStop(1, '#79948b');
        this.ellipse(903, 580, 35, 9, '#1b2b2544');
        this.box(877, 553, 53, 25, '#496b5d', 8);
        this.box(890, 425, 23, 137, metal, 6);
        this.box(877, 421, 51, 32, '#5c8874', 8);
        this.ellipse(903, 437, 9, 9, '#e0dfb1');
        const cx = 902 + (640 - 902) * d, cy = 442 + (503 - 442) * d;
        c.lineCap = 'round';
        c.strokeStyle = '#3e5a4c';
        c.lineWidth = 17;
        c.beginPath();
        c.moveTo(899, 432);
        c.lineTo(cx, cy - 44);
        c.stroke();
        c.strokeStyle = '#c0d4bd';
        c.lineWidth = 11;
        c.stroke();
        this.ellipse(cx, cy - 44, 10, 8, '#447663');
        this.ellipse(cx, cy - 44, 5, 4, '#e5db9c');
        c.strokeStyle = '#9bb3a2';
        c.lineWidth = 8;
        c.beginPath();
        c.moveTo(cx, cy - 40);
        c.lineTo(cx, cy);
        c.stroke();
        this.ellipse(cx, cy, 9, 5, '#465e4d');
        const bx = cx + Math.cos(angle) * 135 * d, by = cy + Math.sin(angle) * 58 * d, ux = -Math.sin(angle) * 30, uy = Math.cos(angle) * 13;
        c.strokeStyle = '#65442d';
        c.lineWidth = 9;
        c.beginPath();
        c.moveTo(cx, cy);
        c.lineTo(bx, by);
        c.moveTo(bx - ux, by - uy);
        c.lineTo(bx + ux, by + uy);
        c.stroke();
        c.strokeStyle = '#c69256';
        c.lineWidth = 5;
        c.stroke();
        this.ellipse(902, 568, 4, 4, working ? '#dceba0' : g.profile.rotorOn ? '#9cc37b' : '#b7aaa0');
        if (working && !trial) {
            this.panel(767, 581, 163, 23, '#3e6350ef', 7);
            this.text('旋转刮板工作中', 849, 597, 10, '#fff0bd', 'center', 151);
        }
        c.restore();
    }
    drawLadle(sx, sy, tx, ty, u) {
        const c = this.ctx, move = easeFold(Math.min(1, u / .61)), x = sx + (tx - sx) * move, y = sy + (ty - sy - 33) * move - Math.sin(move * Math.PI) * 56;
        const pour = easeFold((u - .56) / .35), tilt = pour * .9;
        c.save();
        c.globalAlpha = Math.min(1, (1 - u) * 9);
        c.translate(x, y);
        if (pour > 0 && pour < 1) {
            c.beginPath();
            c.moveTo(8, 0);
            c.quadraticCurveTo(10, 16, 3, 34);
            c.lineWidth = 2 + 4 * Math.sin(pour * Math.PI);
            c.strokeStyle = '#f2d498';
            c.lineCap = 'round';
            c.stroke();
        }
        c.rotate(tilt);
        c.beginPath();
        c.moveTo(-2, -1);
        c.lineTo(-31, -26);
        c.lineCap = 'round';
        c.strokeStyle = '#604730';
        c.lineWidth = 6;
        c.stroke();
        c.strokeStyle = '#c69a67';
        c.lineWidth = 3;
        c.stroke();
        this.ellipse(0, 0, 12, 6, '#6d6a5b');
        this.ellipse(0, -2, 11, 4, pour > .85 ? '#aaa28c' : '#f3d69e');
        c.restore();
    }
    drawTicket(g) {
        const target = g.target, p = g.cooking, items = foods.filter(([id]) => id !== 'batter' && (target.recipe[id] || p.ingredients[id]));
        const r = ticketSpace, rows = items.length > 7 ? 2 : 1, columns = Math.ceil(items.length / rows);
        const zh = getLanguage() === 'zh', header = ticketHeader(g, zh);
        if (!items.length) {
            this.panel(465, r.y, 350, r.h, '#fff3ddf8', 11);
            this.text(header.top, 520, r.y + 24, 16, '#63361d', 'center', 95, true);
            this.text(header.bottom, 520, r.y + 45, 14, '#a13d2a', 'center', 95, true);
            this.text(zh ? '摊匀  ›  翻面  ›  折饼递出' : 'Spread  ›  Flip  ›  Fold and serve', 683, r.y + 35, 16, '#815026', 'center', 215, true);
            return;
        }
        const tagWidth = zh ? 94 : 116;
        const cell = Math.min(55, (r.w - tagWidth - 14) / Math.max(1, columns)), w = tagWidth + cell * columns + 14, x = r.x + (r.w - w) / 2;
        this.panel(x, r.y, w, r.h, '#fff3ddf8', 10);
        this.text(header.top, x + 11, r.y + 25, 15, '#63361d', 'left', tagWidth - 16, true);
        this.text(header.bottom, x + 11, r.y + 45, 14, header.alert ? '#a13d2a' : '#365d3c', 'left', tagWidth - 16, true);
        items.forEach(([id], i) => {
            const status = ingredientStatus(g, id), left = x + tagWidth + (i % columns) * cell, top = r.y + 5 + Math.floor(i / columns) * 25;
            const color = status === 'extra' ? '#a53c22' : '#355236', height = rows === 1 ? 47 : 23;
            this.hit('order:' + id, left, top, cell - 3, height);
            this.box(left, top, cell - 3, height, status === 'done' ? '#e3eacb' : status === 'extra' ? '#f5d4c6' : '#eee1c3', 7);
            if (status === 'extra' && g.canLiftExtra(id))
                this.focusRing({ x: left + 2, y: top + 2, w: cell - 7, h: height - 4 }, '#c95128');
            if (p.stage === 'flipped' && p.activeSauce === id)
                this.box(left + 4, top + 1, cell - 11, 3, id === 'chili' ? '#c1391c' : '#6b3820', 2);
            if (status === 'needed')
                this.box(left + 3, top + 3, 5, 5, '#bd6018', 2);
            if (rows === 1) {
                this.foodArt(id, left + (cell - 31) / 2, top + 1, 28, 27);
                this.text(ticketMark(g, id), left + (cell - 3) / 2, top + 42, 13, color);
            }
            else {
                this.foodArt(id, left + 2, top + 1, cell * .45, 21);
                this.text(ticketMark(g, id), left + cell * .7, top + 16, 12, color, 'center', cell * .45);
            }
        });
    }
    preparePlate(refresh) {
        if (this.plate)
            return;
        const photo = new Image();
        this.plate = photo;
        photo.decoding = 'async';
        photo.fetchPriority = 'low';
        photo.src = './assets/clay-plate.webp';
        photo.decode().then(refresh, () => {
            // Optional art. Keep the street and the regulars visible offline.
            if (this.plate === photo)
                this.plate = undefined;
        });
    }
    drawLobby(night, interactive = false) {
        const c = this.ctx;
        this.hits = [];
        c.clearRect(0, 0, 1280, 720);
        const narrow = globalThis.matchMedia?.('(orientation:portrait)').matches;
        const photo = this.plate, ready = !!(photo?.complete && photo.naturalWidth);
        const welcome = interactive || !!narrow && !night;
        const horizon = welcome ? (narrow ? 204 : 303) : narrow ? 203 : 534;
        const street = this.background, seam = Math.round(street.naturalHeight * claySeam);
        if (welcome || !ready) {
            c.drawImage(street, 0, 0, street.naturalWidth, seam, 0, 0, 1280, horizon);
        }
        else
            c.drawImage(this.background, 0, 0, 1280, 720);
        const shade = c.createLinearGradient(0, 0, 1170, 120);
        shade.addColorStop(0, night ? '#202a2bf9' : '#39281efa');
        shade.addColorStop(.45, night ? '#27302ce9' : '#453025eb');
        shade.addColorStop(1, night ? '#28323b81' : '#75452a24');
        if (welcome) {
            const y = narrow ? 9 : 57, size = narrow ? 197 : 248;
            this.person(0, narrow ? 1130 : 1140, y + 15, size - 24, size - 13, interactive ? 'order' : 'happy');
            this.person(2, narrow ? 748 : 710, y + 5, size - 3, size, interactive ? 'watch' : 'happy');
            this.person(1, narrow ? 942 : 928, y, size, size + 4, 'watch');
            c.drawImage(street, 0, seam, street.naturalWidth, street.naturalHeight - seam, 0, horizon, 1280, 720 - horizon);
            if (!narrow) {
                const vignette = c.createLinearGradient(200, 0, 734, 0);
                vignette.addColorStop(0, '#2e180ddd');
                vignette.addColorStop(.57, '#341b0cba');
                vignette.addColorStop(1, '#32190900');
                c.fillStyle = vignette;
                c.fillRect(0, 0, 1280, 720);
            }
            if (interactive || !ready)
                return;
        }
        else {
            if (!ready) {
                // Even with the optional plate missing, anchor their elbows behind
                // the counter. Never leave cropped busts floating against the sky.
                const size = narrow ? 211 : 239, y = horizon - size + 9;
                this.person(2, 820, y, size, size, 'happy');
                this.person(0, 1045, y + 5, size, size, 'happy');
                c.drawImage(street, 0, seam, street.naturalWidth, street.naturalHeight - seam, 0, horizon, 1280, 720 - horizon);
            }
            c.fillStyle = shade;
            c.fillRect(0, 0, 1280, 720);
        }
        if (ready && photo) {
            const x = narrow ? 931 : 935, w = narrow ? (night ? 328 : 416) : 468;
            const y = narrow ? (night ? 5 : 217) : 310, h = w * 2 / 3;
            c.save();
            c.translate(x, y);
            this.ellipse(0, h * .82, w * .39, h * .1, '#21110b80');
            c.shadowColor = '#23140bb5';
            c.shadowBlur = 18;
            c.shadowOffsetY = 10;
            c.drawImage(photo, -w / 2, 0, w, h);
            c.restore();
        }
    }
    drawFirstPan(p, dt, reduced) {
        const c = this.ctx;
        this.clock += dt;
        c.clearRect(0, 0, this.canvas.width, this.canvas.height);
        c.save();
        c.translate(-firstView.x, -firstView.y);
        drawIron(c, this.kitchen);
        this.drawPancake(p);
        if (this.traceAlpha)
            this.drawFirstTrace(p, reduced);
        else if (p.stage === 'batter' && this.ringGuide)
            this.drawBatterRing(p);
        this.drawWetEdge(p, reduced);
        c.restore();
    }
    drawWetEdge(p, reduced = this.reduced) {
        const gaps = batterGaps(p);
        if (!gaps.length)
            return;
        // Glints sit on the exposed iron inside the actual indentation. They
        // remain visible with the ring hidden, even on a small touch screen.
        const c = this.ctx, light = reduced ? .82 : .76 + .21 * Math.sin(this.clock * 6);
        c.save();
        c.lineCap = 'round';
        for (const sector of gaps) {
            const a = (sector + .5) * Math.PI / 8;
            c.beginPath();
            c.ellipse(640, 502, 173, 75, 0, a - .115, a + .115);
            c.lineWidth = 13;
            c.strokeStyle = '#74390eac';
            c.stroke();
            c.globalAlpha = light;
            c.lineWidth = 8;
            c.strokeStyle = '#ffce5a';
            c.stroke();
            c.globalAlpha = 1;
            this.ellipse(640 + Math.cos(a) * 173, 502 + Math.sin(a) * 75, 5, 4, '#fff8c3');
        }
        c.restore();
    }
    // Only a new stall gets the moving, dashed path. Each section follows
    // its actual coverage bit, so tracing backwards works without guessing.
    drawFirstTrace(p, reduced) {
        const c = this.ctx, a = reduced ? -.31 : this.clock * 2.63;
        c.save();
        c.lineCap = 'round';
        c.globalAlpha *= this.traceAlpha;
        for (let i = 0; i < 16; i++) {
            const filled = p.batterSectors[i];
            c.beginPath();
            c.ellipse(640, 505, 144, 63, 0, i * Math.PI / 8 + .047, (i + 1) * Math.PI / 8 - .047);
            c.lineWidth = 9;
            c.strokeStyle = filled ? '#7138117a' : '#5127059c';
            c.stroke();
            c.lineWidth = 4.5;
            c.strokeStyle = filled ? '#6aa252' : '#fff4c4';
            c.stroke();
        }
        if (!this.dragging && !p.spread && !this.priming) {
            c.beginPath();
            c.ellipse(640, 505, 144, 63, 0, a - .97, a);
            c.lineWidth = 6;
            c.strokeStyle = '#ffb83d';
            c.stroke();
            const x = 640 + 144 * Math.cos(a), y = 505 + 63 * Math.sin(a);
            this.ellipse(x, y, 12, 12, '#7d360b');
            this.ellipse(x, y, 8.5, 8.5, '#fff5bf');
            c.globalAlpha *= .79;
            this.handArt(0, x - 29, y - 21, 108, 98);
        }
        c.restore();
    }
    drawBatterRing(p, rotor) {
        const c = this.ctx;
        c.save();
        c.lineWidth = 2.2;
        c.beginPath();
        c.ellipse(640, 505, 146, 65, 0, 0, Math.PI * 2);
        c.strokeStyle = '#ffe9b570';
        c.stroke();
        c.lineWidth = 4;
        for (let i = 0; i < 16; i++) {
            if (!p.batterSectors[i])
                continue;
            c.strokeStyle = '#a7c679';
            c.beginPath();
            c.ellipse(640, 505, 146, 65, 0, i * Math.PI / 8 + .035, (i + 1) * Math.PI / 8 - .035);
            c.stroke();
        }
        if (rotor !== undefined || !batterGaps(p).length) {
            const a = rotor ?? (p.batterSectors.indexOf(false) + .5) * Math.PI / 8;
            this.ellipse(640 + Math.cos(a) * 146, 505 + Math.sin(a) * 65, 6, 6, '#fff5c1');
            c.strokeStyle = '#795339';
            c.lineWidth = 2;
            c.stroke();
        }
        c.restore();
    }
    drawWorkshop(g, dt) {
        // Match the cooktop in service, enlarged for the trial. Hints and controls are live HTML.
        const c = this.ctx, p = g.cooking, wood = this.background;
        this.clock += dt;
        const seam = Math.round(wood.naturalHeight * claySeam);
        c.drawImage(wood, 0, seam, wood.naturalWidth, wood.naturalHeight - seam, 0, 0, c.canvas.width, c.canvas.height);
        c.save();
        c.scale(c.canvas.width / trialView.w, c.canvas.height / trialView.h);
        c.translate(-trialView.x, -trialView.y);
        drawIron(c, this.kitchen);
        if (p.stage !== 'empty')
            this.drawPancake(p);
        if (g.profile.rotorOn)
            this.drawRotor(g, true);
        else if (p.stage === 'batter') {
            if (this.dragging)
                this.handArt(0, this.pointer.x - 55, this.pointer.y - 37, 205, 187);
            else {
                const a = this.clock * 1.55;
                c.beginPath();
                c.ellipse(640, 505, 138, 58, 0, a - 1.7, a);
                c.lineCap = 'round';
                c.strokeStyle = '#ffdf96';
                c.lineWidth = 4;
                c.stroke();
                this.ellipse(640 + Math.cos(a) * 138, 505 + Math.sin(a) * 58, 7, 7, '#fff5d6');
            }
        }
        c.restore();
    }
    drawInstruction(message, x, y) {
        const c = this.ctx, value = t(message), english = getLanguage() === 'en';
        const parts = english ? value.split(' ') : Array.from(value), sep = english ? ' ' : '';
        c.font = '600 16px system-ui,-apple-system,sans-serif';
        let line = '', row = 0;
        for (const part of parts) {
            const next = line ? line + sep + part : part;
            if (line && c.measureText(next).width > 263) {
                this.text(line, x, y + row++ * 20, 16, '#59412f', 'left', 263, true);
                line = part;
            }
            else
                line = next;
        }
        if (line)
            this.text(line, x, y + row * 20, 16, '#59412f', 'left', 263, true);
    }
    drawGesture({ path, opacity, progress }, sauce) {
        const c = this.ctx, origin = path[0];
        const lengths = path.slice(1).map((pt, i) => Math.hypot(pt.x - path[i].x, pt.y - path[i].y));
        let run = progress * lengths.reduce((total, n) => total + n, 0);
        let x = origin.x, y = origin.y;
        c.save();
        c.globalAlpha = .82 * opacity;
        c.lineCap = 'round';
        c.lineJoin = 'round';
        c.beginPath();
        c.moveTo(x, y);
        for (let i = 0; i < lengths.length; i++) {
            const a = path[i], b = path[i + 1], k = Math.min(1, run / (lengths[i] || 1));
            x = a.x + (b.x - a.x) * k;
            y = a.y + (b.y - a.y) * k;
            c.lineTo(x, y);
            run -= lengths[i];
            if (run <= 0)
                break;
        }
        c.setLineDash([4, 9]);
        c.strokeStyle = '#763912';
        c.lineWidth = 6;
        c.stroke();
        c.strokeStyle = '#ffe691';
        c.lineWidth = 3;
        c.stroke();
        c.setLineDash([]);
        this.ellipse(origin.x, origin.y, 7, 7, '#89471e');
        this.ellipse(origin.x, origin.y, 4, 4, '#ffdc79');
        if (sauce)
            this.drawSauceBrush(x, y, .16, sauce === 'chili' ? '#ae321a' : '#60301e');
        else {
            this.ellipse(x, y, 16, 16, '#ffe8ab88');
            this.ellipse(x, y, 10, 10, '#fff9df');
            c.strokeStyle = '#863a15';
            c.lineWidth = 3;
            c.stroke();
        }
        c.restore();
    }
    drawSauceBrush(x, y, tilt, tip, p) {
        const c = this.ctx, angle = -.6 + tilt * .55;
        this.ellipse(x, y + 4, 21, 5, '#25180e32');
        c.save();
        c.translate(x, y);
        c.rotate(angle);
        this.box(-6, -65, 12, 48, '#683519', 6);
        this.box(-5, -64, 10, 46, '#a9602d', 5);
        this.box(-4, -60, 3, 35, '#e9a65a', 2);
        this.ellipse(0, -58, 2.1, 2.1, '#59331e');
        this.box(-11, -25, 22, 13, '#695544', 3);
        this.box(-10, -24, 20, 11, '#d0c8aa', 2);
        this.box(-8, -23, 5, 10, '#fff0d1', 2);
        this.box(-10, -20, 20, 2, '#978667', 1);
        // Splayed bristles bend against the drag. The tips carry a small glossy bead.
        const bend = -tilt * 7;
        c.lineCap = 'round';
        for (let i = -5; i <= 5; i++) {
            const end = i * 2.55 + bend, yEnd = 4 - .065 * i * i + Math.sin(i * 4) * .6;
            c.beginPath();
            c.moveTo(i * 1.8, -12);
            c.quadraticCurveTo(i * 2, -4, end, yEnd);
            c.lineWidth = 3.3;
            c.strokeStyle = i % 2 ? '#d5a565' : '#edcb8b';
            c.stroke();
            c.beginPath();
            c.moveTo(i * 2.2 + bend * .48, -3 + Math.cos(i));
            c.lineTo(end, yEnd);
            c.lineWidth = 3.6;
            c.strokeStyle = tip;
            c.stroke();
        }
        this.ellipse(-4 + bend, 1, 4, .9, '#ffd48d9c');
        c.restore();
    }
    makeSauceStamp(hot) {
        const stamp = document.createElement('canvas');
        stamp.width = 48;
        stamp.height = 28;
        const tip = stamp.getContext('2d');
        tip.scale(1, 28 / 48);
        const glaze = tip.createRadialGradient(24, 24, 1, 24, 24, 24);
        glaze.addColorStop(0, hot ? '#b7371e' : '#5c301b');
        glaze.addColorStop(.72, hot ? '#ad3b23cc' : '#6c3820cc');
        glaze.addColorStop(1, '#9b552500');
        tip.fillStyle = glaze;
        tip.fillRect(0, 0, 48, 48);
        return stamp;
    }
    drawSauce(p) {
        var _a, _b;
        const c = this.ctx, face = pancakeFace;
        c.save();
        c.beginPath();
        c.ellipse(face.x, face.y, face.rx, face.ry, 0, 0, Math.PI * 2);
        c.clip();
        for (const kind of ['sweet', 'chili']) {
            const pool = p.saucePool(kind);
            if (pool <= 0)
                continue;
            const hot = kind === 'chili', drops = this.ingredientArrivals.get(p)?.get(kind);
            const lastArrival = drops?.[drops.length - 1] ?? -1;
            const age = this.clock - lastArrival, fall = Math.min(1, age / .26);
            const x = 640 + (hot ? 35 : -35), y = 503 - 38 * (1 - fall * fall);
            const spread = Math.sqrt(pool) * (.54 + .46 * Math.min(1, Math.max(0, (age - .25) / .18)));
            const tint = c.createRadialGradient(x - 8, y - 5, 1, x, y, 34);
            tint.addColorStop(0, hot ? '#bd633b' : '#a2633d');
            tint.addColorStop(.50, hot ? '#943521' : '#6a341e');
            tint.addColorStop(1, hot ? '#5a2219' : '#3f2418');
            c.fillStyle = tint;
            c.beginPath();
            c.ellipse(x, y, 33 * spread, 14 * spread, -.09, 0, Math.PI * 2);
            c.fill();
            this.ellipse(x - 6 * spread, y - 3 * spread, 7 * spread, 1.5 * spread, '#ffcf8f62');
            if (hot)
                for (let i = 0; i < 7; i++)
                    this.ellipse(x + Math.sin(i * 2.2) * 11 * spread, y + Math.cos(i * 3) * 3 * spread, 1.5 * spread, .8 * spread, '#eab349');
        }
        if (p.strokes.length) {
            // Append in brush order. Selecting another bowl never invalidates earlier dry paint.
            let texture = this.sauceTexture.get(p);
            if (!texture) {
                texture = { surface: coatingSurface(), detail: coatingSurface(), painted: 0 };
                this.sauceTexture.set(p, texture);
            }
            const base = texture.surface.getContext('2d'), ink = texture.detail.getContext('2d');
            for (; texture.painted < p.strokes.length; texture.painted++) {
                const { x, y, angle, thin, coat, run, sauce, complete } = p.strokes[texture.painted], i = texture.painted;
                depositCoating(base, coatingStamp(x, y, thin ? 'metered' : 'free'), sauceShades[sauce][Math.min(coat - 1, 2)], complete);
                const a = Math.atan2(Math.sin(angle) / .56, Math.cos(angle)), r = thin ? 31 : 27;
                ink.save();
                ink.translate(x - 435, y - 410);
                ink.scale(1, .56);
                ink.rotate(a);
                // Repeated sweeps deepen the glaze locally without removing earlier paint.
                ink.fillStyle = sauceShades[sauce][Math.min(coat - 1, 2)];
                ink.beginPath();
                ink.ellipse(0, 0, r * .85, r * (.95 + .04 * Math.sin(i)), 0, 0, Math.PI * 2);
                ink.globalAlpha = thin ? .018 : .03;
                ink.fill();
                ink.beginPath();
                ink.ellipse(0, 0, r * .66, r * .81, 0, 0, Math.PI * 2);
                ink.globalAlpha = thin ? .023 : .04;
                ink.fill();
                // Match the previous bristle tips in pan space so the grooves bend through turns.
                const prev = p.strokes[i - 1], ux = prev ? prev.x - x : 0, uy = prev ? (prev.y - y) / .56 : 0;
                const delta = prev ? Math.atan2(Math.sin(prev.angle) / .56, Math.cos(prev.angle)) - a : 0;
                const linked = prev && prev.run === run && prev.sauce === sauce && Math.hypot(ux, uy) < 22 && Math.cos(delta) > -.12;
                const dx = ux * Math.cos(a) + uy * Math.sin(a), dy = uy * Math.cos(a) - ux * Math.sin(a);
                ink.lineCap = 'round';
                for (let j = -4; j <= 4; j++) {
                    const lane = j * 4.7, side = lane + Math.sin(i * .32 + j) * .92, old = lane + Math.sin((i - 1) * .32 + j) * .92;
                    ink.beginPath();
                    if (linked)
                        ink.moveTo(dx - Math.sin(delta) * old, dy + Math.cos(delta) * old);
                    else
                        ink.moveTo(-8, side);
                    ink.quadraticCurveTo(-2, side, 3, side + .2);
                    ink.lineWidth = j % 2 ? 2.15 : 1.5;
                    ink.strokeStyle = j % 2 ? '#4e180a' : '#ffcd83';
                    ink.globalAlpha = (thin ? .13 : .34) * (.63 + .37 * Math.cos(i * .25 + j));
                    ink.stroke();
                }
                // The same stroke leaves small pools of roasted sauce and a glint
                // along the wet lip. Store them with the pigment, including on replay.
                const spot = Math.sin(i * 2.39996) * 18;
                ink.fillStyle = sauce === 'chili' ? '#8a1506' : '#501707';
                ink.globalAlpha = thin ? .28 : .49;
                ink.beginPath();
                ink.ellipse(-2, spot, 1.1 + .9 * Math.cos(i), 1.15, .16, 0, 7);
                ink.fill();
                if (i % 3 === 0) {
                    ink.fillStyle = '#ffe8aa';
                    ink.globalAlpha = thin ? .33 : .72;
                    ink.beginPath();
                    ink.ellipse(1, spot - 1.2, 2.8 + 1.8 * Math.cos(i), 1.17, .05, 0, 7);
                    ink.fill();
                }
                if (sauce === 'chili' && i % 3 === 0) {
                    ink.fillStyle = '#f9b344';
                    ink.globalAlpha = .72;
                    ink.beginPath();
                    ink.ellipse(4, -7, 2.2, 1.2, .3, 0, 7);
                    ink.fill();
                }
                ink.restore();
            }
            c.save();
            // The browned flour should still show through a full coat.
            c.globalCompositeOperation = 'multiply';
            c.globalAlpha *= p.meteredBrush ? .29 + p.brushLimit * .24 : .57;
            c.drawImage(texture.surface, 435, 410);
            c.restore();
            // The metered brush carries a fixed wet charge. Its thicker edge travels over a thin base coat.
            if (p.meteredBrush && p.brushTail.length) {
                if (!texture.wet) {
                    texture.wet = coatingSurface();
                }
                if (texture.lastTravel !== p.brushTravel) {
                    const wet = texture.wet.getContext('2d');
                    wet.clearRect(0, 0, 410, 184);
                    for (const mark of p.brushTail) {
                        const age = p.brushTravel - mark.travel;
                        wet.globalAlpha = .10 * Math.min(1, Math.max(0, (p.brushReach - age) / (.22 * p.brushReach)));
                        const stamp = (_a = this.sauceStamps)[_b = mark.sauce] ?? (_a[_b] = this.makeSauceStamp(mark.sauce === 'chili'));
                        wet.drawImage(stamp, mark.x - 435 - 24, mark.y - 410 - 14);
                    }
                    texture.lastTravel = p.brushTravel;
                }
                c.drawImage(texture.wet, 435, 410);
            }
            c.save();
            c.globalAlpha *= .84;
            c.drawImage(texture.detail, 435, 410);
            c.restore();
        }
        c.restore();
    }
    drawBatterTrail(p) {
        const c = this.ctx, trail = p.batterTrail;
        c.save();
        c.lineCap = 'round';
        for (let i = 1; i < trail.length; i++) {
            const a = trail[i - 1], b = trail[i], fade = 1 - (p.heat - b.time) / .65;
            if (b.start || fade <= 0)
                continue;
            c.globalAlpha = fade * .63;
            for (const offset of [-8, 0, 7]) {
                c.beginPath();
                c.moveTo(a.x - a.dy * offset, a.y + a.dx * offset * .6);
                c.quadraticCurveTo(b.x - b.dx * 4 - b.dy * offset, b.y - b.dy * 4 + b.dx * offset * .6, b.x - b.dy * offset, b.y + b.dx * offset * .6);
                c.strokeStyle = offset === 0 ? '#b98848' : '#fff0bb';
                c.lineWidth = offset === 0 ? 2 : 1.6;
                c.stroke();
            }
        }
        const tip = trail[trail.length - 1];
        if (tip) {
            c.globalAlpha = Math.max(0, 1 - (p.heat - tip.time) / .23);
            c.translate(tip.x + tip.dx * 5, tip.y + tip.dy * 5);
            c.scale(1, .65);
            c.rotate(Math.atan2(tip.dy / .65, tip.dx));
            const dough = c.createLinearGradient(-3, 0, 9, 0);
            dough.addColorStop(0, '#b17d3f');
            dough.addColorStop(.38, '#f0c982');
            dough.addColorStop(.68, '#fff1c5');
            dough.addColorStop(1, '#dfb36a');
            c.beginPath();
            c.moveTo(-3, -22);
            c.bezierCurveTo(9, -21, 12, -9, 10, 1);
            c.bezierCurveTo(10, 13, 4, 20, -4, 23);
            c.bezierCurveTo(2, 10, 4, -8, -3, -22);
            c.fillStyle = dough;
            c.fill();
        }
        c.restore();
    }
    drawCrunch(p) {
        const c = this.ctx;
        if (this.crispAim && this.crispAim.pan === p) {
            const aimed = this.crispAim.aimed, zh = getLanguage() === 'zh';
            c.save();
            c.lineJoin = 'round';
            c.lineCap = 'round';
            c.beginPath();
            if (aimed) {
                c.moveTo(536, 497);
                c.lineTo(744, 497);
                for (const s of [-1, 1]) {
                    c.moveTo(640 + s * 88, 486);
                    c.lineTo(640 + s * 104, 497);
                    c.lineTo(640 + s * 88, 508);
                }
            }
            else
                c.ellipse(640, 502, 58, 34, 0, 0, Math.PI * 2);
            c.lineWidth = 9;
            c.strokeStyle = '#66350f';
            c.stroke();
            c.lineWidth = 4;
            c.strokeStyle = '#fff2bf';
            c.stroke();
            this.box(552, 422, 176, 32, '#462619ef', 13);
            this.text(aimed ? (zh ? '横划，咔嚓！' : 'Swipe across!') : (zh ? '拖到饼心' : 'To the center'), 640, 445, 18, '#fff2bf', 'center', 158, true);
            c.restore();
        }
        if (this.reduced || !this.crumbs || this.crumbs.dish !== p)
            return;
        const u = (this.clock - this.crumbs.at) / .39;
        if (u < 0 || u >= 1)
            return;
        const x = 640 + (this.crumbs.x - 640) * .32;
        for (let i = 0; i < 17; i++) {
            const s = i % 2 ? 1 : -1, k = i * 2.39996;
            c.save();
            c.globalAlpha = 1 - u * u;
            c.translate(x + s * (29 + Math.sin(k) * 65) * u, 515 - (175 + Math.cos(k) * 87) * u + 244 * u * u);
            c.rotate(k + u * 8);
            this.path([[-4, 1], [0, -4], [5, 2]], i % 3 ? '#ffdf7f' : '#fff0b6', '#b46621', 1);
            c.restore();
        }
    }
    drawPress(p) {
        const c = this.ctx, zh = getLanguage() === 'zh', ratio = Math.min(1, p.heat / cookTimes.ready);
        c.save();
        if (this.pressing) {
            const x = Math.min(720, Math.max(560, this.pointer.x));
            this.ellipse(x, 526, 51, 14, '#5522004d');
            c.save();
            c.translate(x, 510);
            c.rotate(.67);
            this.sprite(14, -46, -85, 144, 125);
            c.restore();
            if (!this.reduced) {
                c.lineWidth = 3;
                c.lineCap = 'round';
                for (let n = 0; n < 6; n++) {
                    const t = (p.foldTime * 2.3 + n * .41) % 1, s = n % 2 ? 1 : -1, x = 640 + s * (94 + 26 * t), y = 523 - t * 58;
                    c.globalAlpha = Math.sin(t * Math.PI) * .74;
                    c.strokeStyle = '#fff4ce';
                    c.beginPath();
                    c.moveTo(x, y);
                    c.quadraticCurveTo(x + s * 11, y - 12, x + s * 6, y - 19);
                    c.stroke();
                }
                c.globalAlpha = 1;
            }
        }
        const label = this.pressing ? (zh ? '滋啦！' : 'Sizzle!') : (zh ? '按住饼身快烙' : 'Hold to toast');
        this.box(552, 568, 176, 45, '#40241beb', 12);
        this.text(label, 640, 592, 19, '#ffebb8', 'center', 162, true);
        this.box(566, 599, 148, 6, '#986741', 3);
        this.box(566, 599, 148 * ratio, 6, '#ffc755', 3);
        c.restore();
    }
    drawFlipCatch(p) {
        const c = this.ctx, drag = this.returning, land = this.landing?.pan === p ? this.landing : null;
        const side = drag?.side ?? land?.side ?? 1, age = land ? this.clock - land.at : -1;
        if (!drag && age > .85)
            return;
        c.save();
        c.lineCap = 'round';
        c.lineJoin = 'round';
        if (drag) {
            const tx = 640 + side * (drag.reached ? FlipReturn.back + 23 : 0);
            const from = 640 + side * (drag.reached ? 6 : 168), y = 504;
            const step = drag.reached ? side : -side;
            c.beginPath();
            c.moveTo(from, y);
            c.lineTo(tx, y);
            c.moveTo(tx - 15 * step, y - 10);
            c.lineTo(tx, y);
            c.lineTo(tx - 15 * step, y + 10);
            c.strokeStyle = '#65300fca';
            c.lineWidth = 10;
            c.stroke();
            c.strokeStyle = '#ffedab';
            c.lineWidth = 4;
            c.stroke();
            c.beginPath();
            c.arc(tx, y, 23, -Math.PI / 2, Math.PI * (1.5 - 2 * p.flippedFor / FlipReturn.windowSeconds));
            c.strokeStyle = '#a65018';
            c.lineWidth = 6;
            c.stroke();
            c.strokeStyle = '#ffe790';
            c.lineWidth = 3;
            c.stroke();
            this.box(568, 422, 144, 34, '#452917ee', 17);
            const zh = getLanguage() === 'zh';
            this.text(drag.reached ? (zh ? '拉回锅边！' : 'Pull back!') : (zh ? '划到饼心' : 'To center'), 640, 446, 20, '#ffe9ab', 'center', 133, true);
        }
        if (drag || age < .21) {
            const tip = drag ? Math.max(444, Math.min(836, this.pointer.x)) : 640 + side * (135 + Math.max(0, age) * 210);
            c.save();
            if (!drag)
                c.globalAlpha = Math.min(1, (.21 - age) * 8);
            c.translate(tip, 533);
            c.scale(-side, 1);
            c.rotate(-2.51);
            this.sprite(14, -31, -64, 108, 96);
            c.restore();
        }
        if (land && age >= 0) {
            c.globalAlpha = Math.min(1, (.85 - age) * 5);
            if (!this.reduced && age < .32) {
                const u = age / .32, x = 640 + side * 150;
                c.save();
                c.globalAlpha = 1 - u;
                for (let i = 0; i < 9; i++) {
                    const a = i * Math.PI * 2 / 9, r = 12 + u * 50;
                    c.beginPath();
                    c.moveTo(x + Math.cos(a) * r, 507 + Math.sin(a) * r);
                    c.lineTo(x + Math.cos(a) * (r + 11), 507 + Math.sin(a) * (r + 11));
                    c.strokeStyle = i % 2 ? '#ffe179' : '#fff8d0';
                    c.lineWidth = 5;
                    c.stroke();
                }
                c.restore();
            }
            this.box(555, 426, 170, 39, '#205844ed', 19);
            this.text(getLanguage() === 'zh' ? '回铲接住！' : 'Nice catch!', 640, 453, 22, '#fff1bc', 'center', 157, true);
        }
        c.restore();
    }
    drawPourGuide(g) {
        const c = this.ctx, move = g.openingMove, zh = getLanguage() === 'zh', teach = g.guidedOrder;
        const tracing = this.priming !== null, arc = this.priming ?? .84;
        const a = tracing ? Math.atan2((this.pointer.y - 505) / 94, (this.pointer.x - 640) / 205) :
            this.reduced ? -.48 : this.clock * 2.8;
        const x = 640 + Math.cos(a) * 146, y = 505 + Math.sin(a) * 65;
        c.save();
        c.lineCap = 'round';
        const deal = g.target?.special;
        const goal = deal ? (deal === 'egg' ? (zh ? '双蛋同摊 +¥1' : 'Twin eggs +¥1') : (zh ? '双脆咔嚓 +¥1' : 'Snap crisps +¥1')) : nextReward(g, zh), plain = g.catchAvailable && g.target && isPlain(g.target.recipe);
        c.globalAlpha = teach || tracing || goal || plain ? 1 : .62;
        if (this.ringGuide) {
            c.lineWidth = 2.6;
            c.strokeStyle = '#ffedb575';
            for (let i = 0; i < 16; i++) {
                c.beginPath();
                c.ellipse(640, 505, 146, 65, 0, i * Math.PI / 8 + .038, (i + 1) * Math.PI / 8 - .038);
                c.stroke();
            }
            c.shadowColor = '#271303';
            c.shadowBlur = 4;
            c.lineWidth = 4;
            c.strokeStyle = '#ffde89';
            c.beginPath();
            c.ellipse(640, 505, 146, 65, 0, a - arc, a, arc < 0);
            c.stroke();
            this.ellipse(x, y, tracing ? 11 : 7, tracing ? 8 : 6, '#fff1af');
        }
        if (teach || tracing || goal || plain) {
            const start = plain ? (zh ? '绕圈摊白饼' : 'Circle for plain') : zh ? (teach && !g.openingCompleted ? '绕圈摊第一张' : '绕圈再摊一张') : 'Circle to start';
            const line = move ? moveLabel(move, zh) + ' +¥1' : goal || (plain ? (zh ? '回铲接饼 +¥2' : 'Flip catch +¥2') : '');
            this.text(tracing ? (zh ? '顺着圈滑动' : 'Keep circling') : start, 640, line ? 502 : 513, 23, '#fff6de', 'center', 240, true);
            if (line)
                this.text(line, 640, 531, 18, '#ffdc8b', 'center', 226, true);
        }
        c.restore();
    }
    drawHerbLink(c, boxes) {
        if (boxes.length !== 2)
            return;
        const [a, b] = boxes, down = b.y > a.y;
        // Run the cue between the real tray centres on either layout, clear of labels.
        const x = down ? a.x + a.w * .48 : (a.x + a.w + b.x) / 2;
        const y = down ? (a.y + a.h + b.y) / 2 : a.y + a.h * .37;
        const d = down ? 21 : 40;
        c.save();
        c.translate(x, y);
        if (down)
            c.rotate(Math.PI / 2);
        c.lineCap = 'round';
        c.lineJoin = 'round';
        c.beginPath();
        c.moveTo(-d, 0);
        c.lineTo(d, 0);
        c.moveTo(d - 10, -9);
        c.lineTo(d, 0);
        c.lineTo(d - 10, 9);
        c.strokeStyle = '#653819';
        c.lineWidth = 10;
        c.stroke();
        c.strokeStyle = '#ffdd78';
        c.lineWidth = 5;
        c.stroke();
        const u = this.reduced ? 0 : Math.min(1, (this.clock % 1.4) * 1.05);
        c.beginPath();
        c.arc(-d + 2 * d * u, 0, 6, 0, Math.PI * 2);
        c.fillStyle = '#fff6c8';
        c.fill();
        c.strokeStyle = '#9b521c';
        c.lineWidth = 2;
        c.stroke();
        c.restore();
    }
    drawCookingStatus(p) {
        const zh = getLanguage() === 'zh', state = p.doneness;
        const labels = { raw: zh ? '生饼' : 'Raw', ready: zh ? '已熟' : 'Ready', scorched: zh ? '焦边' : 'Scorched', charred: zh ? '焦糊' : 'Burnt through' };
        if (state === 'raw' && p.stage !== 'bagged')
            labels.raw = (zh ? '再烙 ' : 'Cook ') + Math.max(.1, p.secondsUntilReady(this.pressing)).toFixed(1) + 's';
        const coating = coatingStatus(p, zh);
        this.box(567, 82, coating ? 339 : 146, 21, '#483222ee', 6);
        const near = state === 'ready' && p.heat >= p.scorchAt - 8 && p.stage !== 'bagged';
        const ink = near || state === 'scorched' || state === 'charred' ? '#ffad82' : '#ffedc5';
        if (near)
            labels.ready = (zh ? '快焦了 ' : 'Hot · ') + Math.ceil(p.scorchAt - p.heat) + 's';
        this.text((zh ? '火候 · ' : 'Griddle · ') + labels[state], 578, 97, 13, ink, 'left', 130, true);
        if (coating) {
            const ink = coating.value === 1 ? '#aff29c' : '#ffebc5';
            this.text(coating.text, 713, 97, 14, ink, 'left', 118, true);
            this.box(836, 90, 57, 5, '#8d765e', 2);
            if (coating.value > 0)
                this.box(836, 90, 57 * coating.value, 5, ink, 2);
        }
    }
    toastedSurface() {
        if (this.scorchTexture)
            return this.scorchTexture;
        const surface = document.createElement('canvas');
        surface.width = 410;
        surface.height = 180;
        const c = surface.getContext('2d');
        c.translate(205, 90);
        c.scale(1, .435);
        const rim = c.createRadialGradient(-7, -12, 12, 0, 0, 204);
        rim.addColorStop(0, '#52332198');
        rim.addColorStop(.67, '#603722b0');
        rim.addColorStop(.89, '#482a1bdc');
        rim.addColorStop(1, '#291d17fa');
        c.fillStyle = rim;
        c.fillRect(-205, -207, 410, 414);
        // Soft adjoining blisters follow the iron's hot spots; the rim catches more strongly.
        let seed = 2703;
        const random = () => { seed = seed * 16807 % 2147483647; return seed / 2147483647; };
        for (let i = 0; i < 145; i++) {
            const a = random() * Math.PI * 2, r = Math.sqrt(random()), w = 3 + random() * 15;
            const x = Math.cos(a) * r * 199, y = Math.sin(a) * r * 199;
            c.save();
            c.translate(x, y);
            c.rotate(random() * Math.PI);
            c.scale(w, w * (.36 + random() * .58));
            const spot = c.createRadialGradient(-.12, 0, 0, 0, 0, 1);
            spot.addColorStop(0, '#2a201bd9');
            spot.addColorStop(.5, '#3f281da8');
            spot.addColorStop(1, '#4c322100');
            c.fillStyle = spot;
            c.fillRect(-1, -1, 2, 2);
            c.restore();
        }
        this.scorchTexture = surface;
        return surface;
    }
    drawVapour(p) {
        const c = this.ctx, smoke = p.charring;
        const folded = p.stage === 'folded', width = folded ? 43 : 30 + 26 * p.spread;
        const strength = Math.min(1, p.heat / .8) * (.26 + .34 * smoke);
        c.save();
        c.lineCap = 'round';
        c.strokeStyle = smoke > .48 ? '#91857b' : '#fff8dd';
        for (let n = 0; n < 4; n++) {
            const f = (this.clock * (.35 + smoke * .24) + n * .25) % 1;
            const x = 640 + (n - 1.5) * width, y = (folded ? 490 : 473 - 27 * p.spread) - f * (43 + smoke * 18);
            const sway = 13 + smoke * 11;
            c.globalAlpha = Math.sin(f * Math.PI) * strength * .65;
            c.lineWidth = 2 + f * 4 + smoke * 3;
            c.beginPath();
            c.moveTo(x, y);
            c.bezierCurveTo(x - sway, y - 18, x + sway, y - 33, x, y - 48);
            c.stroke();
            c.globalAlpha *= .4;
            c.lineWidth *= 3.6;
            c.stroke();
        }
        c.restore();
    }
    drawBubbles(p) {
        const life = Math.min(1, p.heat * 2, 1 - (p.heat - cookTimes.ready) / 3);
        if (life <= 0 || p.stage === 'folding' || p.stage === 'folded' || p.stage === 'bagged')
            return;
        const c = this.ctx;
        c.save();
        c.lineCap = 'round';
        for (const b of batterBubbles) {
            const f = (p.heat / b.period + b.phase) % 1;
            if (f > .83)
                continue;
            const r = b.r * Math.sin(Math.min(1, f / .72) * Math.PI * .5);
            c.globalAlpha = life * Math.min(1, f * 5, (.83 - f) * 7);
            this.ellipse(b.x, b.y + 1, r + .4, r * .53, '#b275364a');
            if (f < .69) {
                this.ellipse(b.x, b.y, r, r * .5, '#ffe8af');
                c.beginPath();
                c.ellipse(b.x, b.y, r * .72, r * .38, 0, 3.4, 5.1);
                c.lineWidth = 1.7;
                c.strokeStyle = '#fffdf0';
                c.stroke();
            }
            else {
                c.beginPath();
                c.ellipse(b.x, b.y, r * (1 + f - .69), r * .5, 0, 0, Math.PI * 2);
                c.lineWidth = 1.4;
                c.strokeStyle = '#fff0b7';
                c.stroke();
            }
        }
        c.restore();
    }
    drawBladeLift(p, phase) {
        const c = this.ctx, blade = this.blade?.pan === p ? this.blade : null;
        const side = blade?.side ?? 1;
        const grip = this.lifting ? Math.max(0, Math.min(1, (228 - side * (this.pointer.x - 640)) / 74)) : 0;
        const level = this.reduced ? .84 : easeFold((this.clock - (blade?.since ?? this.clock)) / .18) *
            (1 + .046 * Math.sin(this.clock * 3.4) + grip * .18);
        const wave = Math.sin(Math.PI * phase);
        c.save();
        const shadow = c.createRadialGradient(0, 0, 16, 0, 0, 210);
        shadow.addColorStop(0, '#140a05b0');
        shadow.addColorStop(.83, '#1a0c05a8');
        shadow.addColorStop(1, '#22100300');
        c.translate(640 + side * 5, 506);
        c.scale(1 - .09 * wave, .448);
        c.globalAlpha = 1 - .4 * wave;
        c.fillStyle = shadow;
        c.fillRect(-210, -210, 420, 420);
        c.restore();
        if (phase < .24 && blade && !this.returning && this.landing?.pan !== p) {
            c.save();
            c.globalAlpha = 1 - easeFold(phase / .24);
            c.translate(640 + side * (89 - grip * 22 - 80 * phase), 509 - level * 47);
            c.scale(side, 1);
            c.rotate(1.487 + .09 * grip);
            this.sprite(14, -43, -134, 159, 145);
            c.restore();
        }
        const sheet = this.sheet ?? (this.sheet = new DoughSurface());
        sheet.draw(c, side, level, phase, (surface, egg) => {
            const current = this.ctx, wasSettled = this.settleFood;
            this.ctx = surface;
            this.settleFood = true;
            try {
                this.drawPancake(p, egg);
            }
            finally {
                this.ctx = current;
                this.settleFood = wasSettled;
            }
        });
    }
    drawDough(p) {
        const c = this.ctx;
        c.save();
        c.beginPath();
        if (p.stage === 'batter') {
            const points = Array.from({ length: 32 }, (_, i) => {
                const a = (i + .5) * Math.PI / 16, k = Math.floor(i / 2), covered = Number(p.batterSectors[k]) * .5 + Number(p.batterSectors[(k + 15) % 16]) * .25 + Number(p.batterSectors[(k + 1) % 16]) * .25, r = 58 + 144 * covered;
                return { x: 640 + Math.cos(a) * r, y: 502 + Math.sin(a) * r * .435 };
            });
            c.moveTo((points[31].x + points[0].x) / 2, (points[31].y + points[0].y) / 2);
            points.forEach((point, i) => { const n = points[(i + 1) % 32]; c.quadraticCurveTo(point.x, point.y, (point.x + n.x) / 2, (point.y + n.y) / 2); });
            c.closePath();
        }
        else {
            for (let n = 0; n < 160; n++) {
                const a = n * Math.PI / 80;
                const r = 201 + 1.8 * Math.sin(7 * a) + Math.cos(19 * a) + 1.6 * Math.sin(37 * a) + .9 * Math.sin(65 * a);
                c.lineTo(640 + Math.cos(a) * r, 502 + Math.sin(a) * r * 88 / 202);
            }
            c.closePath();
        }
        c.fillStyle = '#f6e4b9';
        c.fill();
        c.strokeStyle = '#c8a377';
        c.lineWidth = 2;
        c.stroke();
        c.clip();
        c.globalAlpha = (p.stage === 'batter' ? .09 + .18 * p.spread : .79) + .21 * Math.min(1, p.heat / 5);
        claySprite(c, this.kitchen, 'wheat', 430, 409, 420, 186);
        c.globalAlpha = 1;
        // The current path is still the real dough silhouette, including a partial pour.
        // Toast its lip first, then let the dark blisters spread inwards.
        const gold = Math.min(1, p.heat / cookTimes.ready);
        c.globalAlpha = gold * gold * .85;
        c.lineWidth = 9;
        c.strokeStyle = '#e7a342';
        c.stroke();
        c.globalAlpha = gold * gold * .66;
        c.lineWidth = 3.5;
        c.strokeStyle = '#a0571c';
        c.stroke();
        if (p.charring > 0) {
            const edge = Math.max(0, Math.min(1, 1 - (p.scorchAt - p.heat) / 8));
            c.globalAlpha = p.charring;
            c.drawImage(this.toastedSurface(), 435, 412);
            c.globalAlpha = edge * .8;
            c.strokeStyle = p.heat >= p.charAt ? '#201714' : '#5c2a13';
            c.lineWidth = 4 + 24 * p.charring;
            c.stroke();
        }
        c.globalAlpha = 1;
        this.drawBubbles(p);
        if (p.stage === 'batter')
            this.drawBatterTrail(p);
        c.restore();
    }
    sprinkling(p) {
        if (this.reduced || this.settleFood)
            return false;
        const times = this.ingredientArrivals.get(p);
        if (!times)
            return false;
        for (const id of herbs) {
            const from = p.stage === 'egg' ? 0 : p.underside[id] || 0;
            for (let n = from; n < (p.ingredients[id] || 0); n++) {
                const start = times.get(id)?.[n];
                if (start === undefined || this.clock - start >= .6)
                    continue;
                if (herbScatter(id, n).some(piece => this.clock - start < piece.delay + piece.flight + herbStyles[id].settle))
                    return true;
            }
        }
        return false;
    }
    drawPancake(p, showEggSide = p.stage === 'egg', outside = false) {
        this.drawDough(p);
        if (outside && p.ingredients.egg && p.eggSpread === 1) {
            this.ctx.save();
            this.ctx.globalAlpha = .88;
            claySprite(this.ctx, this.kitchen, 'omelette', 428, 410, 424, 184);
            this.ctx.restore();
        }
        if (showEggSide && !outside)
            this.drawEggs(p);
        if (!showEggSide && (p.ingredients.sweet || p.ingredients.chili))
            this.drawSauce(p);
        const pinchAge = this.drawHerbs(p, showEggSide);
        if (!outside) {
            this.drawFillings(p, showEggSide);
            if (pinchAge < sprinkleTime + .09 && !this.dragging && !p.heldEgg &&
                (p.stage === 'egg' || (p.stage === 'flipped' && p.flippedFor >= .24))) {
                const progress = Math.min(1, pinchAge / sprinkleTime), hand = pinchPoint(progress);
                const leave = easeFold((pinchAge - sprinkleTime) / .09);
                const c = this.ctx;
                c.save();
                c.globalAlpha *= easeFold(pinchAge / .026) * (1 - leave);
                this.ellipse(hand.x + 38, hand.floor + 6, 44, 10, '#4e240e24');
                c.translate(hand.x + 40 * leave, hand.y - 19 * leave);
                c.rotate(.19 * Math.sin(2 * Math.PI * progress) - .26 * leave);
                this.handArt(2, -7, -30, 88, 98);
                c.restore();
            }
        }
    }
    drawFillings(p, showEggSide) {
        const c = this.ctx, arrivals = this.ingredientArrivals.get(p);
        const portions = [];
        for (const id of fillingOrder) {
            const under = p.underside[id] || 0, total = p.ingredients[id] || 0;
            const from = showEggSide ? 0 : under, to = showEggSide ? under : total;
            for (let n = from; n < to; n++)
                portions.push({ id, start: arrivals?.get(id)?.[n] ?? -1, portion: n - from });
        }
        for (const { id, start, portion } of portions.sort((a, b) => a.start - b.start)) {
            const pieces = fillingPieces(id, portion);
            for (const [i, piece] of pieces.entries()) {
                const age = this.reduced || this.settleFood ? Infinity : this.clock - start - i * landingDelay(id);
                if (age < 0)
                    break;
                const { w, h, mirror, variant } = piece, pose = fillingMotion(id, piece, age);
                const air = Math.min(1, pose.lift / 65);
                // Oblique light from the upper left. Separate the shadow from the
                // airborne piece, then sharpen it to a small occlusion at contact.
                const sx = pose.x + 2 + pose.lift * .17, sy = pose.floor + h * .23;
                this.ellipse(sx, sy, w * (.51 + .07 * air), h * (.38 + .13 * air), '#5224041d');
                if (air < .7)
                    this.ellipse(sx, sy, w * .46, h * .32, air < .08 ? '#54240247' : '#54240222');
                c.save();
                c.translate(pose.x, pose.y);
                c.rotate(pose.angle);
                c.scale(mirror ? -pose.width : pose.width, pose.height);
                this.drawServingPiece(id, w, h, variant, pose.bend);
                c.restore();
            }
        }
    }
    servingSprite(id) {
        let sprite = this.pieces.get(id);
        if (!sprite) {
            const { edge, tilt } = pieceCuts[id], cos = Math.cos(tilt), sin = Math.sin(tilt);
            const xs = edge.map(([x, y]) => x * cos - y * sin), ys = edge.map(([x, y]) => x * sin + y * cos);
            const left = Math.min(...xs) - 1, top = Math.min(...ys) - 1;
            sprite = document.createElement('canvas');
            sprite.width = Math.ceil(Math.max(...xs) - left + 1);
            sprite.height = Math.ceil(Math.max(...ys) - top + 1);
            const c = sprite.getContext('2d');
            c.translate(-left, -top);
            c.rotate(tilt);
            c.beginPath();
            edge.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y));
            c.closePath();
            c.clip();
            c.drawImage(this.foodAtlas, 0, 0, 800, 800);
            this.pieces.set(id, sprite);
        }
        return sprite;
    }
    herbFace(id, back) {
        const key = id + (back ? '-back' : '');
        const cached = this.herbFaces.get(key);
        if (cached)
            return cached;
        const tile = document.createElement('canvas');
        tile.width = 96;
        tile.height = 64;
        const c = tile.getContext('2d');
        const oval = (x, y, a, b) => {
            c.beginPath();
            c.ellipse(x, y, a, b, 0, 0, Math.PI * 2);
            c.fill();
        };
        const glaze = c.createLinearGradient(21, 3, 64, 60);
        c.lineJoin = 'round';
        c.lineCap = 'round';
        if (id === 'scallion') {
            // The wall of a chopped scallion is thickest on the near edge.
            c.fillStyle = '#305016';
            oval(48, 37, 47, 26);
            c.fillStyle = '#53870f';
            oval(47, 34, 45, 24);
            glaze.addColorStop(0, back ? '#88be26' : '#e3f598');
            glaze.addColorStop(.45, back ? '#41802a' : '#97cd2b');
            glaze.addColorStop(1, '#538315');
            c.fillStyle = glaze;
            oval(48, 27, 46, 26);
            c.fillStyle = '#355a0e';
            oval(49, 26, 27, 16);
            c.globalCompositeOperation = 'destination-out';
            oval(48, 29, 24, 12);
            c.globalCompositeOperation = 'source-over';
            c.beginPath();
            c.ellipse(48, 27, 40, 21, 0, 3.4, 4.9);
            c.strokeStyle = '#f9ffbe';
            c.lineWidth = 6;
            c.stroke();
        }
        else if (id === 'cilantro') {
            glaze.addColorStop(0, back ? '#a6d961' : '#86c62e');
            glaze.addColorStop(.56, back ? '#66b33f' : '#398919');
            glaze.addColorStop(1, '#1b5716');
            c.fillStyle = glaze;
            c.strokeStyle = '#234d14';
            c.lineWidth = 3;
            c.beginPath();
            c.moveTo(77, 43);
            c.bezierCurveTo(80, 31, 91, 22, 78, 20);
            c.bezierCurveTo(77, 6, 62, 10, 57, 24);
            c.bezierCurveTo(63, 4, 51, -1, 45, 10);
            c.bezierCurveTo(34, -1, 22, 8, 36, 25);
            c.bezierCurveTo(17, 9, 4, 18, 11, 28);
            c.bezierCurveTo(-1, 34, 7, 45, 29, 40);
            c.bezierCurveTo(13, 56, 26, 63, 38, 53);
            c.bezierCurveTo(48, 65, 54, 49, 61, 47);
            c.lineTo(77, 43);
            c.fill();
            c.stroke();
            c.strokeStyle = back ? '#b7df82' : '#a4d856';
            c.lineWidth = 4;
            c.beginPath();
            c.moveTo(92, 59);
            c.quadraticCurveTo(71, 38, 20, 30);
            c.moveTo(55, 39);
            c.lineTo(40, 17);
            c.moveTo(68, 44);
            c.lineTo(72, 24);
            c.moveTo(57, 40);
            c.lineTo(35, 49);
            c.stroke();
        }
        else {
            glaze.addColorStop(0, '#fffce8');
            glaze.addColorStop(.45, back ? '#db9b43' : '#fff2b9');
            glaze.addColorStop(1, '#bc7129');
            c.fillStyle = glaze;
            c.lineWidth = 5;
            c.strokeStyle = '#955021';
            c.beginPath();
            c.moveTo(91, 23);
            c.bezierCurveTo(73, 1, 10, -4, 5, 27);
            c.bezierCurveTo(-3, 72, 76, 64, 91, 23);
            c.fill();
            c.stroke();
            c.fillStyle = '#ffffed';
            oval(33, 20, 15, 6);
        }
        this.herbFaces.set(key, tile);
        return tile;
    }
    drawServingPiece(id, w, h, variant = 0, bend = 0) {
        if (!this.foodAtlas.naturalWidth)
            return;
        if (id === 'scallion' || id === 'cilantro' || id === 'sesame') {
            this.ctx.drawImage(this.herbFace(id, variant === 1), -w / 2, -h / 2, w, h);
            return;
        }
        if (id === 'chicken') {
            drawProp(this.ctx, this.market, 'cutlet', -w / 2, -h / 2, w, h);
            return;
        }
        const c = this.ctx, sprite = this.servingSprite(id);
        if (Math.abs(bend) > .12) {
            // Bend only the food that can flex. The slices share their endpoints
            // so a soft strip of ham can bow and then flatten as its middle lands.
            const strips = 10, sw = sprite.width / strips, dw = w / strips;
            for (let i = 0; i < strips; i++) {
                const a = i * 2 / strips - 1, b = a + 2 / strips, x = dw * i - w / 2;
                const edge = bend * (.46 - a * a), slope = bend * (a * a - b * b) / dw;
                c.save();
                c.transform(1, slope, 0, 1, x, edge);
                c.drawImage(sprite, sw * i, 0, sw, sprite.height, -.25, -h / 2, dw + .5, h);
                c.restore();
            }
            return;
        }
        if (id !== 'crisp') {
            c.drawImage(sprite, -w / 2, -h / 2, w, h);
            return;
        }
        // Each section breaks at a different notch. A pale interior edge sits
        // against the darker fried crust, with a small loose fragment beside it.
        const cut = w * (.29 + .045 * variant);
        c.save();
        c.beginPath();
        c.moveTo(-w / 2, -h / 2);
        c.lineTo(cut, -h / 2);
        c.lineTo(cut - w * .09, -h * .20);
        c.lineTo(cut + w * .045, -h * .07);
        c.lineTo(cut - w * .11, h * .16);
        c.lineTo(cut - w * .07, h * .5);
        c.lineTo(-w / 2, h * .5);
        c.closePath();
        c.clip();
        c.drawImage(sprite, -w / 2, -h / 2, w, h);
        c.lineWidth = 2;
        c.strokeStyle = '#ffde85';
        c.stroke();
        c.restore();
        this.path([[cut + 1, h * .12], [cut + w * .07, h * .24], [cut - 1, h * .32]], '#f5b349', '#b95f1f', .7);
    }
    drawHerbs(p, showEggSide) {
        const c = this.ctx, times = this.ingredientArrivals.get(p);
        let newest = Infinity;
        for (const id of herbs) {
            const total = p.ingredients[id] || 0, under = p.underside[id] || 0;
            const from = showEggSide ? 0 : under, to = showEggSide ? under : total;
            const style = herbStyles[id];
            for (let n = from; n < to; n++) {
                const age = this.reduced || this.settleFood ? Infinity : this.clock - (times?.get(id)?.[n] ?? -1), pieces = herbScatter(id, n);
                newest = Math.min(newest, age);
                for (const piece of pieces) {
                    const elapsed = age - piece.delay;
                    if (elapsed < 0)
                        break;
                    const pose = herbMotion(id, piece, elapsed);
                    const w = style.w * piece.size, h = style.h * piece.size;
                    const air = Math.min(1, pose.lift / 70);
                    this.ellipse(pose.x + 1 + pose.lift * .16, pose.floor + h * .21, w * (.43 + .15 * air), h * (.31 + .14 * air), air > .45 ? '#47200726' : air > .08 ? '#4720073b' : '#47200760');
                    c.save();
                    c.translate(pose.x, pose.y);
                    c.rotate(pose.angle);
                    this.drawServingPiece(id, w * pose.width, h * pose.height, pose.back ? 1 : 0);
                    c.restore();
                }
            }
        }
        return newest;
    }
    foldSurfaces(p) {
        const heatBand = Math.floor(p.browning * 12) + Math.floor(p.charring * 30) * 16;
        if (this.foldFaces?.dish === p && this.foldFaces.revision === p.foldRevision && this.foldFaces.heatBand === heatBand)
            return this.foldFaces;
        const paint = (draw) => {
            const surface = document.createElement('canvas');
            surface.width = 420;
            surface.height = 190;
            const original = this.ctx, wasSettled = this.settleFood;
            try {
                this.ctx = surface.getContext('2d');
                this.ctx.translate(-430, -407);
                this.settleFood = true;
                draw(this.ctx);
            }
            finally {
                this.ctx = original;
                this.settleFood = wasSettled;
            }
            return surface;
        };
        const shape = wrapContour(p);
        const front = paint(() => this.drawPancake(p, false)), back = paint(() => this.drawPancake(p, true, true));
        const strip = paint(c => this.drawTuckedSides(c, front, back, 1, 1, shape.thickness));
        const filling = paint(c => this.drawFoldCrossSection(c, shape));
        const lid = paint(c => this.drawFoldLid(c, shape, back));
        return this.foldFaces = { dish: p, revision: p.foldRevision, heatBand, front, back, strip, filling, lid, shape };
    }
    drawFoldCrossSection(c, { edge, layers }) {
        if (!layers.length)
            return;
        // A narrow, shaded pocket behind the top skin. Clip the ends of the slices
        // to the tucked wings, leaving room for the ruffled tips of lettuce.
        c.beginPath();
        foldRidge(c, edge, 'crest');
        c.lineTo(744, 454);
        c.lineTo(536, 454);
        c.closePath();
        c.fillStyle = '#6e361d';
        c.fill();
        c.strokeStyle = '#da9754';
        c.lineWidth = 3;
        c.stroke();
        c.save();
        c.beginPath();
        c.roundRect(537, 398, 206, 56, 11);
        c.clip();
        for (const layer of layers) {
            const { id, x, w, h, angle } = layer;
            const { crest, lip, depth } = edge[Math.round((x - 536) / 13)];
            const y = (crest + lip) / 2 + layer.yOffset;
            c.save();
            c.translate(x, y);
            c.rotate(angle * .7);
            if (layer.mirror)
                c.scale(-1, 1);
            this.drawServingPiece(id, w * .93, Math.min(h * .78, depth + (id === 'lettuce' ? 12 : 5)), layer.variant);
            c.restore();
        }
        c.restore();
    }
    drawFoldLid(c, { edge, thickness }, back) {
        const middle = edge.slice(1, -1), left = middle[0], right = middle[middle.length - 1];
        const lid = () => {
            c.beginPath();
            foldRidge(c, middle, 'lip');
            c.quadraticCurveTo(744, right.lip + 1, 744, right.lip + 13);
            c.lineTo(743, 493);
            c.quadraticCurveTo(743, right.seam, 731, right.seam);
            foldRidge(c, middle.slice().reverse(), 'seam', false);
            c.quadraticCurveTo(537, left.seam, 537, 492);
            c.lineTo(536, left.lip + 14);
            c.quadraticCurveTo(536, left.lip + 1, 549, left.lip);
            c.closePath();
        };
        // Contact edge, egg-side texture, then a narrow toasted rim and reflected light.
        c.save();
        c.translate(0, 3 + thickness * .08);
        lid();
        c.fillStyle = '#92562e';
        c.fill();
        c.restore();
        lid();
        c.fillStyle = '#e8ae60';
        c.fill();
        c.save();
        c.clip();
        c.save();
        c.translate(0, 1004);
        c.scale(1, -1);
        c.drawImage(back, 106, 76, 208, 114, 536, 483, 208, 114);
        c.restore();
        const shade = c.createLinearGradient(0, 420, 0, 508 + thickness * .45);
        shade.addColorStop(0, '#81441bad');
        shade.addColorStop(.20, '#e2994024');
        shade.addColorStop(.46, '#fff3b434');
        shade.addColorStop(.80, '#eeb56325');
        shade.addColorStop(1, '#84401abf');
        c.fillStyle = shade;
        c.fillRect(534, 410, 214, 120);
        for (let i = 2; i < edge.length - 1; i += 3) {
            const { x, depth, lip } = edge[i];
            const light = c.createRadialGradient(x - 5, lip + 29, 2, x, lip + 32, 32);
            light.addColorStop(0, '#ffedac');
            light.addColorStop(1, '#ffedac00');
            c.globalAlpha = depth / 88;
            c.fillStyle = light;
            c.fillRect(x - 32, lip, 64, 65);
        }
        c.globalAlpha = 1;
        c.translate(0, 3);
        c.beginPath();
        foldRidge(c, middle, 'lip');
        c.lineWidth = 2;
        c.strokeStyle = '#ffe8a2bc';
        c.stroke();
        c.restore();
        lid();
        c.lineWidth = 1.45;
        c.strokeStyle = '#9a5b2a';
        c.stroke();
    }
    drawTuckedSides(c, front, back, left, right, thickness = 0) {
        c.drawImage(front, 106, 0, 208, 190, 536, 407, 208, 190);
        for (const side of [-1, 1]) {
            const hinge = 640 + side * 104, u = side < 0 ? left : right, swing = Math.sin(Math.PI * u);
            if (u <= 0) {
                const start = side < 0 ? 0 : 314;
                c.drawImage(front, start, 0, 106, 190, start + 430, 407, 106, 190);
                continue;
            }
            const arc = wingArc(u, thickness), tip = arc[arc.length - 1];
            const m = c.getTransform();
            // Air gap beneath the wing. At rest only the crease keeps its dark edge.
            c.save();
            c.translate(hinge + side * tip.run * .43, 505);
            c.scale(1, 1.55);
            c.globalAlpha *= .4 * swing;
            const shade = c.createRadialGradient(0, 0, 3, 0, 0, 62);
            shade.addColorStop(0, '#411804');
            shade.addColorStop(1, '#38150000');
            c.fillStyle = shade;
            c.fillRect(-62, -62, 124, 124);
            c.restore();
            // A fixed length of dough is lifted off the plate and tipped over the
            // stack. Cover the turn closest to camera last, down to its toasted edge.
            const pitch = .7 + .14 * u;
            for (let k = 0; k < arc.length - 1; k++) {
                const a = arc[k], b = arc[k + 1], dx = b.run - a.run, dy = (a.height - b.height) * pitch;
                const visible = Math.abs(dx) < .12 ? (dx < 0 ? -.12 : .12) : dx;
                // Source columns run away from the hinge on both sides.
                c.setTransform(m);
                c.transform(visible / 2, side * dy / 2, 0, 1 - .028 * swing * k / 53, hinge + side * a.run, 502 - pitch * a.height);
                const leftCol = side < 0 ? 104 - 2 * k : 314 + 2 * k;
                c.drawImage(dx >= 0 ? front : back, leftCol, 0, 2, 190, side < 0 ? -2.45 : -.45, -95, 2.9, 190);
            }
            c.setTransform(m);
            // Cross-light across the crease. Subtle warm bounce light on the underside.
            c.save();
            c.translate(hinge, 502);
            c.scale(-side, 1);
            c.globalAlpha *= Math.min(1, u * 2.5);
            const band = c.createLinearGradient(-6, 0, 17, 0);
            band.addColorStop(0, '#63240600');
            band.addColorStop(.24, '#6833108c');
            band.addColorStop(.39, '#ffeda0bb');
            band.addColorStop(.63, '#ffcd6133');
            band.addColorStop(1, '#a75f1500');
            c.fillStyle = band;
            c.beginPath();
            c.ellipse(5, -3, 11, 72, 0, 0, Math.PI * 2);
            c.fill();
            c.restore();
        }
    }
    drawWrapped(p, t = p.stage === 'folding' ? p.foldProgress : 1) {
        if (t <= 0) {
            this.drawPancake(p);
            return;
        }
        const c = this.ctx, { front, back, strip, filling, lid, shape } = this.foldSurfaces(p);
        const grip = p.foldGrip;
        const { left, right, close } = tuckPose(t, grip);
        if (close <= 0) {
            this.drawTuckedSides(c, front, back, left, right, shape.thickness);
            return;
        }
        const crease = 502, lift = Math.sin(close * Math.PI);
        c.save();
        c.translate(640, crease + 43 * close);
        c.rotate(-.04 * close);
        c.scale(1, 1 + .14 * close);
        c.translate(-640, -crease);
        // Far half stays down. The near half rises, rolls over the mound and settles.
        c.save();
        c.globalAlpha *= easeFold(close / .55);
        this.ellipse(640, 505 + shape.thickness * .42, 106, 9 + shape.thickness * .2, '#34180576');
        this.ellipse(641, 504 + shape.thickness * .37, 95, 6 + shape.thickness * .16, '#240f0666');
        c.restore();
        c.drawImage(strip, 0, 0, 420, 95, 430, 407, 420, 95);
        if (close > .33) {
            c.save();
            c.globalAlpha *= easeFold((close - .33) / .38);
            c.drawImage(filling, 430, 407);
            c.restore();
        }
        // The player's push is supported by the spatula. Its leading tip slips
        // behind the flap, then withdraws before the toasted seam lands.
        if (!this.reduced && close < .88) {
            const support = flapProfile(close, shape.thickness, grip)[39];
            const x = 640 + grip * 56 + 77 * easeFold((close - .56) / .32);
            const y = Math.max(430, Math.min(545, support.y + 5));
            c.save();
            c.globalAlpha *= easeFold(close / .1) * (1 - easeFold((close - .58) / .28));
            c.translate(x, y);
            c.rotate(2.56 - .78 * close);
            this.sprite(14, -31, -83, 114, 105);
            c.restore();
        }
        if (lift > .02) {
            c.save();
            c.translate(640, 485 - 23 * lift);
            c.scale(1, .3);
            c.globalAlpha *= .48 * lift;
            const shadow = c.createRadialGradient(0, 0, 0, 0, 0, 110);
            shadow.addColorStop(0, '#542209');
            shadow.addColorStop(1, '#26110600');
            c.fillStyle = shadow;
            c.fillRect(-111, -111, 222, 222);
            c.restore();
        }
        rollLid(c, strip, lid, close, shape.thickness, grip);
        c.restore();
    }
    drawToastMarks(cx, cy, rx, ry, count) {
        const c = this.ctx;
        for (let i = 0; i < count; i++) {
            const a = i * 2.39996, r = Math.sqrt((i + .35) / count), x = cx + rx * Math.cos(a) * r, y = cy + ry * Math.sin(a) * r;
            const w = rx * (.005 + .012 * ((i * 11) % 5)), h = ry * (.013 + .012 * (i % 4));
            c.save();
            c.translate(x, y);
            c.rotate(Math.sin(i * 3.4) * .43);
            c.beginPath();
            c.moveTo(-w, 0);
            c.bezierCurveTo(-w * .56, -h * 1.5, w * .34, -h * .5, w, .2 * h);
            c.bezierCurveTo(w * .36, h * 1.2, -w * .5, h * .75, -w, 0);
            c.fillStyle = i % 4 ? '#ad6f344a' : '#9458226e';
            c.fill();
            this.ellipse(w * 1.29, h * .64, Math.max(.7, w * .14), .7, '#a2663c70');
            c.restore();
        }
    }
    passToGuest(g, pan, tall, point) {
        this.parcel = this.reduced || !g.reaction || g.ended || g.tutorial ? undefined :
            { ticket: g.reaction, pan, next: g.cooking, tall, drop: point?.over ? { x: point.x, y: point.y } : undefined };
    }
    drawParcel(surface, g, tall) {
        const item = this.parcel, r = g.reaction;
        if (!item)
            return;
        // The new pan is interactive at once. There is no timer in input,
        // heating or settlement, and a new action preempts the visual tail.
        if (!r || r !== item.ticket || item.next !== g.cooking || g.cooking.stage !== 'empty' || this.reduced ||
            this.carrying || g.ended || g.paused || tall !== item.tall || r.age >= .425) {
            this.parcel = undefined;
            return;
        }
        const { pan, drop } = item, multi = g.pans.length > 1, guest = customerX(r.slot, g.profile.shop);
        const begin = drop ? { x: Math.max(55, Math.min(surface.width - 55, drop.x)), y: Math.max(75, drop.y - 34) } :
            tall ? { x: 360, y: multi ? 600 : 583 } : { x: 640, y: 504 };
        const hand = tall ? { x: (guest - 280) * .72, y: 199 } : { x: guest, y: 272 };
        const pose = parcelPose(r.age, begin, hand, !!drop, drop ? .62 : tall ? 1.3 : 1, drop ? .31 + pan.foldTime * 1.95 : Math.max(0, pan.foldTime - this.bagDelay));
        if (pose.opacity <= 0) {
            this.parcel = undefined;
            return;
        }
        const original = this.ctx, c = surface.getContext('2d');
        c.save();
        this.ctx = c;
        try {
            c.globalAlpha *= pose.opacity;
            c.translate(pose.x, pose.y);
            c.rotate(pose.tilt);
            c.scale(pose.size, pose.size);
            c.translate(-640, -504);
            this.drawFilledBag(pan, true, pose.wrap);
        }
        finally {
            this.ctx = original;
            c.restore();
        }
    }
    drawHandOff(surface, p, touch) {
        // Draw directly in the display's coordinates. The portrait guest and
        // griddle crops are separated by the ticket and hint strip.
        const saved = this.ctx, c = surface.getContext('2d');
        c.save();
        this.ctx = c;
        try {
            const scale = touch.over ? .62 : .75;
            c.translate(Math.max(55, Math.min(surface.width - 55, touch.x)), Math.max(75, touch.y - 34));
            if (touch.over) {
                c.shadowColor = '#ffdf70';
                c.shadowBlur = 16;
                this.ellipse(0, -4, 60, 48, '#f8d67475');
            }
            c.scale(scale, scale);
            c.rotate(-.075);
            c.translate(-640, -504);
            // The wrap is still sliding inside the mouth on a quick pickup.
            // A re-grab of a settled bag should not restart the insertion.
            this.drawFilledBag(p, true, Math.min(.7, .31 + p.foldTime * 1.95));
        }
        finally {
            this.ctx = saved;
            c.restore();
        }
    }
    drawFilledBag(p, held = false, elapsed = held ? .7 : p.foldTime) {
        const c = this.ctx, { shape } = this.foldSurfaces(p);
        const pose = packingPose(this.reduced ? .7 : elapsed, shape.thickness);
        const { centerX, centerY, scale, tilt, bagX, bagY, angle, opacity, width, height, opening, compression, insert } = pose;
        const pleat = 6 + 6 * opening + 8 * compression + (held ? 4 : 0);
        const positionPaper = () => {
            c.save();
            c.globalAlpha *= opacity;
            c.translate(bagX, bagY);
            c.rotate(angle);
            c.scale(width, height);
            c.lineJoin = 'round';
            c.lineCap = 'round';
        };
        if (!held) {
            c.save();
            c.globalAlpha *= opacity;
            this.ellipse(bagX, bagY + 115 * height, 85 * width, 10, '#28180747');
            this.ellipse(bagX, bagY + 116 * height, 63 * width, 5 + 3 * insert, '#26150778');
            c.restore();
        }
        // The high back wall and its folded corners stay behind the actual food.
        positionPaper();
        paperRim(c, pose, false);
        c.lineTo(74, 15);
        c.lineTo(66, 100);
        c.lineTo(-66, 100);
        c.lineTo(-74, 15);
        c.closePath();
        const inside = c.createLinearGradient(0, 0, 0, 43);
        inside.addColorStop(0, '#ffe2a7');
        inside.addColorStop(.22, '#be773c');
        inside.addColorStop(.58, '#7f4123');
        inside.addColorStop(1, '#452316');
        c.fillStyle = inside;
        c.fill();
        c.strokeStyle = '#774125';
        c.lineWidth = 3;
        c.stroke();
        paperRim(c, pose, false);
        c.strokeStyle = '#ffdc9b';
        c.lineWidth = 2.3;
        c.stroke();
        this.ellipse(0, 29, 64, 12, '#461c0f82');
        for (const side of [-1, 1]) {
            c.save();
            c.scale(side, 1);
            this.path([[67, 14], [75, 15], [72, 70], [62, 49], [72 - pleat, 22]], '#c58449', '#84421e', 1.6);
            this.path([[75, 15], [72 - pleat, 22], [70, 30]], '#ffe7ab', '#ad612d', 1.3);
            c.restore();
        }
        c.restore();
        if (!held && pose.blade > 0) {
            // Keep the same spatula under the left corner until the pocket takes the load.
            c.save();
            c.globalAlpha *= pose.blade;
            this.ellipse(centerX, 538, 93 * scale, 14 * scale, '#28150458');
            c.translate(centerX - 68 * scale - 52 * (1 - pose.blade), centerY + 28 * scale);
            c.scale(-1, 1);
            c.rotate(1.12 - tilt);
            this.sprite(14, -45, -93, 148, 133);
            c.restore();
        }
        c.save();
        c.translate(centerX, centerY);
        c.rotate(tilt);
        c.scale(scale, scale);
        c.translate(-640, -502);
        this.drawWrapped(p, 1);
        c.restore();
        // The rim throws a narrow shadow on the roll only as the roll enters.
        // Keep the upper cut face visible and let the gussets spread under the load.
        positionPaper();
        if (insert > 0) {
            paperRim(c, pose, true);
            c.strokeStyle = '#63311446';
            c.lineWidth = 10 * insert;
            c.stroke();
        }
        paperRim(c, pose, true);
        c.quadraticCurveTo(76 + compression * 3, 56, 68, 108);
        c.quadraticCurveTo(67, 116, 59, 116);
        c.quadraticCurveTo(0, 122, -60, 116);
        c.quadraticCurveTo(-67, 115, -68, 109);
        c.quadraticCurveTo(-76 - compression * 3, 56, -72, 15);
        c.closePath();
        const face = c.createLinearGradient(-73, 0, 73, 0);
        face.addColorStop(0, '#b96836');
        face.addColorStop(.12, '#ffc979');
        face.addColorStop(.34, '#ffe0a0');
        face.addColorStop(.78, '#f4b866');
        face.addColorStop(1, '#b46a30');
        c.fillStyle = face;
        c.fill();
        c.strokeStyle = '#783e22';
        c.lineWidth = 3;
        c.stroke();
        c.clip();
        // Use the unprinted centre of the illustrated paper for the fibre texture.
        const im = this.foodAtlas;
        c.save();
        c.globalAlpha *= .35;
        c.drawImage(im, 632 / 800 * im.naturalWidth, 631 / 800 * im.naturalHeight, 92 / 800 * im.naturalWidth, 78 / 800 * im.naturalHeight, -74, 15, 148, 104);
        c.restore();
        for (const side of [-1, 1]) {
            c.save();
            c.scale(side, 1);
            const pinch = 72 - pleat;
            this.path([[73, 16], [pinch, 63], [68, 112], [79, 74]], '#994a2480', '#9c55268c', 1.5);
            this.path([[73, 16], [pinch, 63], [pinch - 5, 73]], '#fff1bf78', '#ffdf9f91', 1);
            this.path([[68, 112], [pinch, 63], [pinch - 5, 73], [44, 110]], '#8d482524', '#a8613033', 1);
            c.restore();
        }
        this.path([[-70, 96], [0, 106], [70, 96], [69, 116], [0, 121], [-69, 116]], '#b667353e', '#9b50295c', 1.5);
        this.path([[-70, 96], [0, 105], [70, 96], [69, 99], [0, 108], [-69, 99]], '#ffe6af91', '#f8ce8896', 1);
        paperRim(c, pose, true);
        c.strokeStyle = '#af5d2f';
        c.lineWidth = 7;
        c.stroke();
        paperRim(c, pose, true);
        c.strokeStyle = '#fff0bd';
        c.lineWidth = 4;
        c.stroke();
        this.drawPaperStamp(70 + compression * 3);
        c.restore();
    }
    drawPaperStamp(y) {
        const c = this.ctx;
        c.save();
        c.translate(-2, y);
        c.rotate(-.075);
        for (const side of [-1, 1]) {
            c.save();
            c.scale(side, 1);
            c.beginPath();
            c.moveTo(28, -4);
            c.lineTo(45, -7);
            c.moveTo(29, 4);
            c.lineTo(39, 6);
            c.strokeStyle = '#c45e38';
            c.lineWidth = 3.5;
            c.stroke();
            c.restore();
        }
        // A little toasted pancake seal, printed on the same moving front panel.
        this.ellipse(1, 2, 23, 22, '#87411a67');
        this.ellipse(0, 0, 23, 22, '#fff1bc');
        this.ellipse(0, 0, 21, 20, '#c14b2b');
        this.ellipse(0, 0, 16, 15, '#ee912a');
        this.ellipse(-.5, -1, 15.5, 13.5, '#ffdb70');
        this.ellipse(-5, -10, 4, 1.6, '#fff1a7');
        for (const s of [-1, 1]) {
            this.ellipse(s * 6, -2, 1.85, 2.5, '#692e1d');
            this.ellipse(s * 10, 3, 2.7, 1.65, '#ef8c45');
        }
        c.beginPath();
        c.moveTo(-4, 3);
        c.quadraticCurveTo(0, 8, 4, 3);
        c.strokeStyle = '#76371c';
        c.lineWidth = 1.9;
        c.stroke();
        c.restore();
    }
    drawWarmer() {
        this.ellipse(640, 560, 116, 27, '#37271f');
        this.ellipse(640, 554, 108, 24, '#8a5741');
        this.ellipse(640, 551, 90, 17, '#f5ab56');
        this.ellipse(640, 550, 78, 13, '#ca693d');
        this.ellipse(726, 559, 4, 3, '#ffe5a0');
    }
    drawFoldGuide(g, show) {
        const p = g.cooking, h = foldTarget;
        if (!g.started || g.ended || g.paused || !show)
            return;
        // Leave the lower corners available to the brush until the ticket is ready.
        const filling = p.stage === 'flipped' && !nextAction(g).focus.includes('fold:edge');
        const width = filling && (p.ingredients.sweet || p.ingredients.chili) ? 112 : h.w;
        this.hit('fold:edge', h.x - width / 2, h.y - 11, width, 40);
        // The handle still accepts an immediate fold while the flip settles.
        if (p.foldDragging || this.visibleFold > 0 || this.returning ||
            (p.stage === 'flipped' && (p.flippedFor < .42 || this.landing?.pan === p && this.clock - this.landing.at < .32)))
            return;
        const c = this.ctx, y = h.y;
        c.save();
        c.lineCap = 'round';
        c.strokeStyle = '#81512fe6';
        c.lineWidth = 9;
        c.beginPath();
        c.moveTo(600, y);
        c.quadraticCurveTo(640, y + 8, 680, y);
        c.stroke();
        c.strokeStyle = '#ffebaa';
        c.lineWidth = 4;
        c.beginPath();
        c.moveTo(600, y - 1);
        c.quadraticCurveTo(640, y + 7, 680, y - 1);
        c.stroke();
        if (this.dragging || filling) {
            c.restore();
            return;
        }
        const arrowY = 530 + 3 * Math.sin(this.clock * 5);
        c.beginPath();
        c.moveTo(630, arrowY + 6);
        c.lineTo(640, arrowY - 5);
        c.lineTo(650, arrowY + 6);
        c.stroke();
        c.restore();
    }
    drawEggLips(egg, layer, multiple) {
        if (egg.age < .2)
            return;
        const c = this.ctx, second = layer % 2 === 1;
        c.save();
        c.scale(1, 1 / 2.2);
        c.lineCap = 'round';
        const light = second ? '#fffbe4' : '#fff4b4', shade = second ? '#d67826ad' : '#a86917ad';
        if (!egg.broken) {
            // The second yolk gets the opposite crescent even at the same crack point.
            const start = second ? .2 : Math.PI + .2;
            c.globalAlpha = Math.min(1, (egg.age - .2) * 9) * (.87 + .1 * Math.sin(egg.age * 5));
            c.beginPath();
            c.ellipse(egg.x, egg.y * 2.2, 29, 31, 0, start, start + 2.48);
            c.strokeStyle = shade;
            c.lineWidth = 6;
            c.stroke();
            c.strokeStyle = light;
            c.lineWidth = 3;
            c.stroke();
            c.restore();
            return;
        }
        let lips = this.wetLips.get(egg);
        if (!lips) {
            if (egg.spread >= 1) {
                c.restore();
                return;
            }
            lips = { near: new Uint8Array(eggAreas.length), seen: new Float32Array(eggAreas.length) };
            this.wetLips.set(egg, lips);
        }
        let remaining = false;
        for (let i = 0; i < eggAreas.length; i++) {
            if (egg.spread < 1 && !egg.covered[i]) {
                for (const neighbor of eggNeighbors[i]) {
                    if (!egg.covered[neighbor.index])
                        continue;
                    lips.near[i] = neighbor.index + 1;
                    lips.seen[i] = egg.age;
                    break;
                }
            }
            const fade = 1 - (egg.age - lips.seen[i]) / .16;
            if (!lips.near[i] || fade <= 0)
                continue;
            remaining = true;
            const gap = eggAreas[i], edge = eggAreas[lips.near[i] - 1];
            const vx = edge.x - gap.x, vy = 2.2 * (edge.y - gap.y);
            const length = Math.hypot(vx, vy), dx = vx / length, dy = vy / length;
            const offset = length * .45 + (multiple ? (second ? 3.5 : -3.5) : 0);
            const x = gap.x + dx * offset, y = gap.y * 2.2 + dy * offset, r = 9 * fade;
            c.globalAlpha = .73 * fade;
            c.beginPath();
            c.moveTo(x - dy * r, y + dx * r);
            c.quadraticCurveTo(x - dx * r * .95, y - dy * r * .95, x + dy * r, y - dx * r);
            c.strokeStyle = shade;
            c.lineWidth = 4;
            c.stroke();
            c.strokeStyle = light;
            c.lineWidth = 2.2;
            c.stroke();
        }
        if (!remaining && egg.spread >= 1)
            this.wetLips.delete(egg);
        c.restore();
    }
    drawEggCoating(egg) {
        let layer = this.eggTexture.get(egg);
        if (!layer) {
            layer = { surface: coatingSurface(), detail: coatingSurface(), painted: 0 };
            this.eggTexture.set(egg, layer);
        }
        const base = layer.surface.getContext('2d'), detail = layer.detail.getContext('2d');
        detail.lineCap = 'round';
        for (; layer.painted < egg.strokes.length; layer.painted++) {
            const i = layer.painted, point = egg.strokes[i], prev = egg.strokes[i - 1];
            depositCoating(base, coatingStamp(point.x, point.y, 'egg'), '#ffce4d', egg.spread === 1 && i === egg.strokes.length - 1);
            if (!prev || point.move)
                continue;
            // Keep the yolk drag visible on top without repeatedly darkening the base.
            detail.save();
            detail.scale(1, .45);
            detail.beginPath();
            detail.moveTo(prev.x - 435, (prev.y - 410) / .45);
            detail.lineTo(point.x - 435, (point.y - 410) / .45);
            detail.strokeStyle = '#f6961406';
            detail.lineWidth = 58;
            detail.stroke();
            detail.strokeStyle = '#fff1a90f';
            detail.lineWidth = 30;
            detail.stroke();
            detail.restore();
        }
        const c = this.ctx;
        c.save();
        c.globalAlpha *= .74;
        c.drawImage(layer.surface, 435, 410);
        c.drawImage(layer.detail, 435, 410);
        c.restore();
    }
    drawEggs(p) {
        const c = this.ctx, face = pancakeFace;
        c.save();
        c.beginPath();
        c.ellipse(face.x, face.y, face.rx, face.ry, 0, 0, Math.PI * 2);
        c.clip();
        for (const egg of p.eggLayers) {
            if (egg.age < .16)
                continue;
            const settle = Math.min(1, (egg.age - .16) / .18), spread = egg.spread;
            const whites = c.createRadialGradient(egg.x - 8, egg.y - 5, 2, egg.x, egg.y, 54);
            whites.addColorStop(0, '#fff9dd');
            whites.addColorStop(1, '#fff0b5c0');
            c.fillStyle = whites;
            const pool = Array.from({ length: 24 }, (_, j) => { const a = j / 24 * Math.PI * 2, wobble = 1 + Math.sin(a * 3) * .06 + Math.cos(a * 5) * .035; return { x: egg.x + Math.cos(a) * 34 * settle * wobble, y: egg.y + Math.sin(a) * 17 * settle * wobble }; });
            c.save();
            c.globalAlpha = egg.broken ? Math.max(.15, 1 - spread) : 1;
            c.beginPath();
            c.moveTo((pool[23].x + pool[0].x) / 2, (pool[23].y + pool[0].y) / 2);
            for (let j = 0; j < 24; j++) {
                const v = pool[j], next = pool[(j + 1) % 24];
                c.quadraticCurveTo(v.x, v.y, (v.x + next.x) / 2, (v.y + next.y) / 2);
            }
            c.closePath();
            c.fill();
            c.restore();
            if (egg.strokes.length)
                this.drawEggCoating(egg);
            if (spread < 1) {
                const size = (egg.broken ? Math.max(0, 1 - spread * 1.8) : 1) * (.62 + .38 * settle);
                const yolk = c.createRadialGradient(egg.x - 4, egg.y - 4, 1, egg.x, egg.y, 17);
                yolk.addColorStop(0, '#fff2a4');
                yolk.addColorStop(.3, '#ffc83d');
                yolk.addColorStop(1, '#e79816');
                this.ellipse(egg.x, egg.y + 2, 17 * size, 10 * size, '#bb841d55');
                this.ellipse(egg.x, egg.y, 16 * size, 10 * size, yolk);
                this.ellipse(egg.x - 5 * size, egg.y - 3 * size, 4 * size, 2 * size, '#fff5ce');
            }
        }
        if (p.eggLayers.length && p.eggSpread === 1) {
            c.globalAlpha = .69;
            claySprite(c, this.kitchen, 'omelette', 429, 409, 422, 186);
            c.globalAlpha = 1;
        }
        if (p.eggLayers.length && p.charring > 0) {
            c.globalAlpha = .68 * p.charring;
            c.drawImage(this.toastedSurface(), 435, 412);
            c.globalAlpha = 1;
        }
        if (!p.heldEgg && p.stage === 'egg') {
            for (let i = 0; i < p.eggLayers.length; i++) {
                const egg = p.eggLayers[i];
                if (!p.eggLayers.some((other, j) => j < i && other.covered === egg.covered))
                    this.drawEggLips(egg, i, p.eggLayers.length > 1);
            }
        }
        c.restore();
    }
    eggShell(x, y, open, direction = 0, contact = 0) {
        const c = this.ctx;
        c.save();
        c.translate(x, y);
        c.scale(1 + contact * .08, 1 - contact * .15);
        for (const side of [-1, 1]) {
            const travel = side === direction ? 35 : direction ? 22 : 29;
            c.save();
            c.translate(side * open * travel, -open * 6);
            c.rotate(side * open * .46);
            c.beginPath();
            c.moveTo(0, -22);
            c.bezierCurveTo(side * 24, -20, side * 26, 14, side * 10, 21);
            c.quadraticCurveTo(side * 4, 24, 0, 21);
            c.lineTo(side * 4, 12);
            c.lineTo(-side * 2, 6);
            c.lineTo(side * 4, -1);
            c.lineTo(-side * 2, -9);
            c.lineTo(side * 3, -15);
            c.closePath();
            const shell = c.createLinearGradient(0, -22, side * 18, 22);
            shell.addColorStop(0, '#fff6dc');
            shell.addColorStop(1, side < 0 ? '#e4b17c' : '#ce9968');
            c.fillStyle = shell;
            c.fill();
            c.strokeStyle = '#97623e';
            c.lineWidth = 1.6;
            c.stroke();
            c.restore();
        }
        c.restore();
    }
    drawEggOpening(p, showHint = true) {
        const c = this.ctx, held = p.heldEgg;
        for (const egg of p.eggLayers) {
            const age = egg.age;
            if (age >= .47)
                continue;
            const direction = this.eggPullDirection.get(egg) ?? 1;
            const recoil = Math.min(1, age / .22);
            c.save();
            c.globalAlpha = 1 - Math.max(0, (age - .16) / .31);
            this.eggShell(egg.x + direction * 9 * recoil, egg.y - 32 - 21 * recoil, 1 + .33 * recoil, direction);
            c.restore();
            if (age < .16) {
                const fall = age / .16, dropY = egg.y - 27 * (1 - fall * fall);
                c.strokeStyle = '#fff1c8cf';
                c.lineWidth = 4;
                c.lineCap = 'round';
                c.beginPath();
                c.moveTo(egg.x, dropY - 10);
                c.lineTo(egg.x + 2, dropY);
                c.stroke();
                this.ellipse(egg.x + 2, dropY, 7 + fall * 3, 10 - fall * 3, '#ffc641');
            }
            else if (age < .29) {
                const splash = (age - .16) / .13;
                c.save();
                c.globalAlpha = 1 - splash;
                for (let i = 0; i < 6; i++) {
                    const angle = i * Math.PI / 3;
                    this.ellipse(egg.x + Math.cos(angle) * (11 + splash * 25), egg.y + Math.sin(angle) * (5 + splash * 9) - 5 * Math.sin(Math.PI * splash), 2.1, 1.3, '#fff3c4');
                }
                c.restore();
            }
        }
        if (!held)
            return;
        if (held.phase === 'held') {
            c.save();
            c.setLineDash([7, 8]);
            c.lineWidth = 2;
            c.strokeStyle = '#fff0b6b0';
            c.beginPath();
            c.ellipse(640, 502, 164, 68, 0, 0, Math.PI * 2);
            c.stroke();
            c.restore();
            const x = this.pointer.x >= 340 && this.pointer.x <= 940 ? this.pointer.x : 640;
            const y = this.pointer.y >= 420 && this.pointer.y < 600 ? this.pointer.y - 30 : 465;
            this.ellipse(x, y + 28, 16, 4, '#3d2a2940');
            c.save();
            c.translate(x, y);
            c.rotate(-.18);
            const shell = c.createRadialGradient(-6, -8, 1, 0, 0, 25);
            shell.addColorStop(0, '#fff8dc');
            shell.addColorStop(1, '#d9a56e');
            this.ellipse(0, 0, 17, 23, shell);
            c.strokeStyle = '#a6774d';
            c.lineWidth = 1.5;
            c.stroke();
            this.ellipse(-5, -7, 4, 8, '#fff9e5');
            c.restore();
            if (showHint) {
                this.panel(474, 573, 332, 25, '#4c3a2af0', 8);
                this.text('点饼面中央敲一下 · 再点蛋盘可放回', 640, 590, 11, '#fff1c9', 'center', 318);
            }
            return;
        }
        const age = held === this.crackedEgg ? this.clock - this.crackTime : 1;
        const recoil = age < .16 ? Math.sin(Math.PI * Math.min(1, age / .16)) * 7 : 0;
        const direction = p.eggGrabX === null ? 0 : Math.sign(this.pointer.x - p.eggGrabX);
        this.eggShell(held.x, held.y - 29 - recoil, held.open, direction, Math.max(0, 1 - age / .075));
        if (held.open > .14)
            this.ellipse(held.x, held.y - 10, 5 * held.open, 4 * held.open, '#ffc957');
        if (age < .12) {
            c.save();
            c.globalAlpha = 1 - age / .12;
            for (const side of [-1, 1])
                for (let i = 0; i < 3; i++)
                    this.ellipse(held.x + side * (16 + age * 120 + i * 4), held.y - 18 - i * 5, 2, 1.4, '#fff4d8');
            c.restore();
        }
        if (held.open < .08)
            for (const sign of [-1, 1]) {
                const x = held.x + sign * (54 + Math.sin(this.clock * 4) * 4);
                c.strokeStyle = '#ffe9aa';
                c.lineWidth = 3;
                c.beginPath();
                c.moveTo(held.x + sign * 28, held.y - 25);
                c.lineTo(x, held.y - 25);
                c.lineTo(x - sign * 8, held.y - 31);
                c.moveTo(x, held.y - 25);
                c.lineTo(x - sign * 8, held.y - 19);
                c.stroke();
            }
        if (showHint) {
            this.panel(474, 573, 332, 25, '#4c3a2af0', 8);
            this.text('按住蛋壳，向左或右拉开', 640, 590, 12, '#fff1c9', 'center', 318);
        }
    }
    drawHeavyRim() {
        const c = this.ctx;
        if (!this.heavyRim) {
            const edge = c.createLinearGradient(416, 0, 866, 0);
            for (const [i, color] of ['#78371a', '#ffd383', '#9b4c20', '#ffe69c', '#854228'].entries())
                edge.addColorStop(i / 4, color);
            this.heavyRim = edge;
        }
        // Trace the actual iron lip, leaving the cooking surface and handles exposed.
        c.save();
        c.beginPath();
        c.ellipse(641, 502, 225, 101, 0, 0, Math.PI);
        c.ellipse(641, 509, 225, 101, 0, Math.PI, 0, true);
        c.closePath();
        c.fillStyle = this.heavyRim;
        c.fill();
        c.lineWidth = 1.5;
        c.strokeStyle = '#653919';
        c.stroke();
        c.beginPath();
        c.ellipse(641, 502, 225, 101, 0, 0, Math.PI * 2);
        c.lineWidth = 4;
        c.strokeStyle = this.heavyRim;
        c.stroke();
        c.lineWidth = 1.2;
        c.strokeStyle = '#fff0ad';
        c.stroke();
        c.restore();
    }
    drawRushPreview(g, portrait) {
        // One passive ticket. The waiting neighbor never steals the active guest's hit box.
        const zh = getLanguage() === 'zh', r = g.rush.peekNext();
        const entries = foods.filter(([id]) => id !== 'batter' && r[id]);
        const x = portrait ? 673 : 790, y = portrait ? 134 : 150, scale = portrait ? 1.31 : 1;
        const width = 291 * scale;
        this.person((g.serial + 1) % 3, 1153, 142 + 2 * Math.sin(this.clock * 2.5), 155, 185);
        this.panel(x, y, width, 99 * scale, '#28493fe9', 13);
        this.text(zh ? '下一单' : 'Up next', x + 17 * scale, y + 29 * scale, 19 * scale, '#fff3c8', 'left', 126 * scale, true);
        const eggs = r.egg === 2 ? (zh ? '双蛋' : 'Double egg') : r.egg ? (zh ? '单蛋' : '1 egg') : (zh ? '无蛋' : 'No egg');
        this.text(eggs, x + width - 16 * scale, y + 28 * scale, 16 * scale, '#fee2a0', 'right', 116 * scale, true);
        const step = Math.min(52, 265 / entries.length);
        entries.forEach(([id], i) => {
            const left = x + scale * (15 + i * step);
            this.box(left, y + 40 * scale, (step - 4) * scale, 47 * scale, '#fff0ce', 7);
            this.foodArt(id, left + 3 * scale, y + 43 * scale, (step - 10) * scale, 40 * scale);
            if (r[id] > 1) {
                this.ellipse(left + (step - 9) * scale, y + 79 * scale, 10 * scale, 10 * scale, '#a74322');
                this.text(String(r[id]), left + (step - 9) * scale, y + 84 * scale, 15 * scale, 'white');
            }
        });
    }
    drawRestock(g, dt, portrait) {
        const c = this.ctx, { refill, refillSeconds } = g.inventory;
        if (this.refillPrevious > 0 && !refill)
            this.refillFlash = 1;
        this.refillPrevious = refill;
        this.refillFlash = Math.max(0, this.refillFlash - dt);
        const elapsed = 5 * (1 - refill / refillSeconds), phase = restockPhase(5 - elapsed);
        const carry = phase === 'carry' ? Math.sin((elapsed - 1.3) / 1.2 * Math.PI) : 0;
        const bossX = 1163 + (phase === 'fetch' ? Math.sin(elapsed / 1.3 * Math.PI) * 32 : -23 * carry);
        const bob = refill ? Math.sin(elapsed * 9) * 2 : 0;
        const timerY = portrait ? 265 : 263;
        this.person(3, bossX, timerY - 154 + bob, 169, 161, refill ? 'watch' : 'order');
        // The cart replaces the crate. Both stay inside the owner's area above the countdown.
        if (refillSeconds === 3) {
            const travel = easeFold(Math.min(elapsed / 1.3, 5 - elapsed));
            const cartX = 1178 + (bossX - 37 - carry * 25 - 1178) * travel;
            this.ellipse(cartX + 37, timerY - 5, 32, 4, '#45240c61');
            drawFixture(c, 'supplyCart', cartX, timerY - 65 + bob, 74, 63);
        }
        else if (refill && phase !== 'fetch') {
            c.save();
            c.translate(bossX, timerY - 35 + bob);
            if (phase === 'pour')
                c.rotate(-Math.sin((elapsed - 2.5) / 2.5 * Math.PI) * .24);
            this.panel(-43, -21, 86, 42, '#b87a42', 7);
            this.box(-36, -15, 72, 6, '#e5bc79', 2);
            this.box(-36, 10, 72, 5, '#80542f', 2);
            for (const x of [-22, 0, 22])
                this.box(x - 1, -18, 2, 36, '#80542f', 1);
            this.text('新鲜食材', 0, 5, 11, '#fff0c0', 'center', 77);
            c.restore();
        }
        this.hit('boss', 1068, 131, 184, 166);
        this.panel(1075, timerY, 177, portrait ? 45 : 33, '#393e2df7', 9);
        const zh = getLanguage() === 'zh';
        const label = refill ? (zh ? { fetch: '老板取货', carry: '搬货回来', pour: '倒料补满', ready: '' } : { fetch: 'Fetching', carry: 'Carrying', pour: 'Refilling', ready: '' })[phase] + ' ' + refill.toFixed(1) + 's' :
            restockStatus(g, zh) || (this.refillFlash > 0 ? t('补满') : t('库存充足'));
        const stock = restockStatus(g, zh);
        const short = refill ? (zh ? '补货 ' : '') + refill.toFixed(1) + 's' : stock ? (zh ? '补货' : 'Restock') : (zh ? '已满' : 'Full');
        this.text(portrait ? short : label, 1163, timerY + (portrait ? 32 : 23), portrait ? 29 : 17, '#ffefcd', 'center', 159, true);
        if (refill)
            this.box(1080, timerY + (portrait ? 39 : 28), 167 * (elapsed / 5), 3, '#e2c77b', 2);
    }
    drawDecor(g, portrait = false) {
        const p = g.profile, c = this.ctx, owned = (id) => p.equipped.includes(id);
        if (p.shop) {
            this.box(282, 86, 776, 16, '#815233', 3);
            for (const x of [287, 1021]) {
                this.box(x, 93, 16, 235, '#754023', 3);
                this.box(x + 4, 94, 3, 232, '#aa6c34', 1);
            }
        }
        if (owned('awning'))
            drawFixture(c, 'awning', 280, portrait ? 102 : 79, 786, portrait ? 22 : 24);
        if (owned('sign')) {
            if (portrait)
                drawFixture(c, 'sign', 1121, 102, 84, 28);
            else
                drawFixture(c, 'sign', 352, 8, 190, 68);
        }
        if (owned('plant'))
            drawFixture(c, 'plant', 994, 263, 69, 62);
        // Even at five guests, the strip between the last guest and the owner is clear in both crops.
        const themes = ['spring', 'dragon', 'autumn'];
        const pieces = themes.filter(id => owned(id)), rewards = themes.filter(id => owned(id + '-reward'));
        const pair = pieces.length > 0 && rewards.length > 0;
        const top = portrait && owned('awning') ? 125 : 104;
        const step = Math.min(56, Math.floor((263 - top) / Math.max(1, pieces.length, rewards.length)));
        pieces.forEach((id, i) => drawFixture(c, id, pair ? 993 : 1008, top + i * step, pair ? 34 : 41, step - 2));
        rewards.forEach((id, i) => drawFixture(c, `${id}-reward`, pair ? 1030 : 1007, top + i * step, pair ? 36 : 44, step - 2));
        if (!portrait)
            this.text((getLanguage() === 'zh' ? `钱包 ¥${p.wallet} · 魅力 ${charm(p)} · 等待 +` : `Wallet ¥${p.wallet} · Charm ${charm(p)} · Wait +`) + Math.round((patienceMultiplier(p) - 1) * 100) + '%', 25, 96, 11, '#ffebc4', 'left', 250);
    }
}
