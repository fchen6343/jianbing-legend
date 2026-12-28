import { claySprite, enamelCup } from './clay.js';
import { stockCapacity } from '../systems/game.js';
const frames = {
    tray: [600, 2, 310, 142], jug: [917, 2, 152, 174],
    carton: [600, 149, 210, 134], cutlet: [816, 179, 220, 104], egg: [1084, 150, 52, 66],
    sweetGlaze: [962, 325, 108, 60], chiliOil: [1077, 325, 108, 60], scallion: [416, 325, 170, 61], cilantro: [592, 325, 176, 60], sesame: [774, 325, 178, 49],
};
const turn = Math.PI * 2;
export function drawProp(c, atlas, name, x, y, w, h) {
    const [sx, sy, sw, sh] = frames[name];
    c.drawImage(atlas, sx, sy, sw, sh, x, y, w, h);
}
function oval(c, x, y, rx, ry, fill) {
    c.beginPath();
    c.ellipse(x, y, rx, ry, 0, 0, turn);
    c.fillStyle = fill;
    c.fill();
}
let shadowStamp;
function contactShadow(c, x, y, w, h) {
    if (!shadowStamp) {
        const tile = document.createElement('canvas');
        tile.width = 128;
        tile.height = 20;
        const b = tile.getContext('2d');
        b.scale(64, 10);
        const shade = b.createRadialGradient(1, 1, 0, 1, 1, 1);
        shade.addColorStop(0, '#45240c78');
        shade.addColorStop(.7, '#45240c45');
        shade.addColorStop(1, '#45240c00');
        b.fillStyle = shade;
        b.fillRect(0, 0, 2, 2);
        shadowStamp = tile;
    }
    c.drawImage(shadowStamp, x, y, w, h);
}
export function drawIron(c, atlas) {
    contactShadow(c, 354, 585, 576, 53);
    claySprite(c, atlas, 'iron', 364, 387, 552, 240);
}
function stockPhase(m, clock) {
    return m.duration ? Math.max(0, Math.min(1, (clock - m.since) / m.duration)) : 1;
}
export function shownStock(m, clock) {
    const u = stockPhase(m, clock);
    const count = u === 1 ? m.to : m.from + (m.to - m.from) * u * u * (3 - 2 * u);
    // Preserve the surface tilt if a second scoop interrupts the first.
    const wave = u === 1 ? 0 : (m.carry ?? 0) * (1 - u) ** 3 + Math.sign(m.to - m.from) * Math.sin(u * Math.PI * 3) * Math.sin(u * Math.PI) * (1 - u);
    return { count, wave };
}
// Two short, fading crests spread from the point where the ladle or spoon broke the surface.
// Draw in the liquid's local coordinates, behind the glass and inside the wet area.
function stockRipples(c, rx, ry, u, shine) {
    if (u <= 0 || u >= 1)
        return;
    for (let i = 0; i < 2; i++) {
        const t = (u - i * .19) / (1 - i * .19);
        if (t <= 0)
            continue;
        const r = .14 + .88 * (1 - (1 - t) ** 1.6);
        c.save();
        c.globalAlpha *= Math.sin(Math.PI * t) * (.88 - .42 * t);
        c.beginPath();
        c.ellipse(0, .7, rx * r, ry * r, 0, .2 + i * .44, 2.55 + i * .36);
        c.strokeStyle = '#5e280f94';
        c.lineWidth = 1.2;
        c.stroke();
        c.beginPath();
        c.ellipse(0, 0, rx * r, ry * r, 0, .16 + i * .44, 2.57 + i * .36);
        c.strokeStyle = shine;
        c.lineWidth = 1.3 - .58 * t;
        c.stroke();
        c.beginPath();
        c.ellipse(0, 0, rx * r, ry * r, 0, 3.42 + i * .28, 4.86 + i * .18);
        c.stroke();
        c.restore();
    }
}
function paintJug(c, atlas, level, wave, u, fall) {
    if (level > 0) {
        c.save();
        c.globalAlpha = Math.min(1, level / .06);
        c.beginPath();
        c.moveTo(22.5, 24);
        c.bezierCurveTo(22, 2, 75, -4, 86, 17);
        c.lineTo(78, 85);
        c.bezierCurveTo(77, 95, 34, 99, 28, 86);
        c.closePath();
        c.clip();
        const cx = 53.9 + 1.5 * level, cy = 83.9 - 55.6 * level, rx = 23.5 + 7.7 * level, ry = 8.3 + 5.4 * level, tilt = wave * .13;
        // A thin film clings to the inside wall after a pour, then drains back down.
        if (fall > 0 && u < 1) {
            c.save();
            c.globalAlpha *= Math.sin(u * Math.PI) * .74;
            c.lineCap = 'round';
            for (const side of [-1, 1]) {
                const wetY = cy + side * rx * tilt, wetX = cx + side * (rx - 1);
                const trace = Math.min(13, fall * 55.6 + 2.5) * (1 - u * .46);
                c.beginPath();
                c.moveTo(wetX, wetY + 2);
                c.lineTo(wetX + side * trace * .11, wetY - trace);
                c.strokeStyle = '#f3d497';
                c.lineWidth = 2.6;
                c.stroke();
                c.beginPath();
                c.moveTo(wetX - side, wetY);
                c.lineTo(wetX - side, wetY - trace * .82);
                c.strokeStyle = '#fff2cc';
                c.lineWidth = .8;
                c.stroke();
            }
            c.restore();
        }
        const body = c.createLinearGradient(25, 0, 83, 0);
        body.addColorStop(0, '#c69b60');
        body.addColorStop(.16, '#efd29b');
        body.addColorStop(.63, '#f5dbac');
        body.addColorStop(1, '#cfaa72');
        c.beginPath();
        c.moveTo(cx - rx, cy - rx * tilt);
        c.lineTo(cx + rx, cy + rx * tilt);
        c.lineTo(78, 85);
        c.bezierCurveTo(76, 96, 34, 98, 29, 85);
        c.closePath();
        c.fillStyle = body;
        c.fill();
        c.save();
        c.clip();
        for (let i = 0; i < 25; i++) {
            const x = 32 + (i * 19.3) % 45, y = 34 + (i * 13.7) % 55;
            if (y > cy + ry * .65)
                oval(c, x, y, .34, .27, '#b6915654');
        }
        c.restore();
        c.translate(cx, cy);
        c.rotate(tilt);
        const surface = c.createRadialGradient(-7, -3, 0, 0, 1, rx);
        surface.addColorStop(0, '#fff1c8');
        surface.addColorStop(.82, '#f6dea8');
        surface.addColorStop(1, '#d4b278');
        oval(c, 0, 0, rx, ry, surface);
        c.clip();
        c.save();
        c.translate(rx * .14, -ry * .05);
        stockRipples(c, rx, ry, u, '#fff7da');
        c.restore();
        c.beginPath();
        c.ellipse(0, 0, rx - .5, ry - .3, 0, .1, Math.PI * .89);
        c.strokeStyle = '#fff5d4b0';
        c.lineWidth = 1;
        c.stroke();
        for (let i = 0; i < 8; i++) {
            const angle = 3.12 + i * .35;
            oval(c, Math.cos(angle) * rx * .86, Math.sin(angle) * ry * .79, .58 + (i % 3) * .17, .34, '#c6a1699c');
        }
        c.restore();
    }
    drawProp(c, atlas, 'jug', 0, 0, 100, 100);
}
function paintBowl(c, atlas, chili, level, wave, u) {
    c.save();
    c.translate(3, 15);
    c.scale(.94, .84);
    enamelCup(c);
    if (level > 0) {
        c.save();
        c.globalAlpha = Math.min(1, level / .055);
        c.beginPath();
        c.ellipse(50, 34, 43.4, 31.8, 0, 0, turn);
        c.clip();
        const cx = 50, cy = 53 - 19 * level, rx = 13 + 29.4 * Math.sqrt(level), ry = 8.2 + 23.7 * Math.sqrt(level);
        c.translate(cx, cy);
        c.rotate(wave * .08);
        const glaze = c.createRadialGradient(-rx * .4, -ry * .44, 0, 0, 0, rx);
        glaze.addColorStop(0, chili ? '#ce4222' : '#794027');
        glaze.addColorStop(.55, chili ? '#ad3017' : '#5b2c1c');
        glaze.addColorStop(.95, chili ? '#7e2414' : '#412017');
        glaze.addColorStop(1, chili ? '#e77934' : '#925c32');
        oval(c, 0, 0, rx, ry, glaze);
        c.beginPath();
        c.ellipse(0, 0, rx - .65, ry - .5, 0, 0, turn);
        c.clip();
        c.globalAlpha *= .86;
        // The oil flecks stay the same size as more of the bowl wall is exposed.
        drawProp(c, atlas, chili ? 'chiliOil' : 'sweetGlaze', -42.4, -31.9, 84.8, 63.8);
        c.translate(-1.7 + 9 * level, -4.7 * level);
        stockRipples(c, rx, ry, u, chili ? '#ffc671' : '#ffd5a1');
        c.restore();
    }
    // The visible length of the spoon changes where the surface meets its handle.
    const tipY = 56 - 22 * level + wave * 1.2, tipX = 82 - (tipY + 10) * .51;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(tipX, tipY);
    c.quadraticCurveTo(65, 24, 82, -10);
    c.strokeStyle = '#694026';
    c.lineWidth = 7;
    c.stroke();
    c.strokeStyle = '#c18b51';
    c.lineWidth = 4.6;
    c.stroke();
    c.beginPath();
    c.moveTo(tipX - .6, tipY - 2);
    c.lineTo(81, -9.5);
    c.strokeStyle = '#e6b777';
    c.lineWidth = 1;
    c.stroke();
    c.save();
    c.translate(tipX, tipY);
    c.rotate(.48);
    oval(c, 0, 0, 3.5, 5.1, level > .02 ? (chili ? '#a54021' : '#68331b') : '#ad7547');
    c.restore();
    c.restore();
}
function paintCarton(c, atlas, count) {
    drawProp(c, atlas, 'carton', 0, 0, 100, 100);
    for (let i = 0; i < Math.ceil(count); i++) {
        const col = i % 4, row = Math.floor(i / 4), portion = Math.min(1, count - i);
        const x = 16.9 + 21.8 * col + .45 * (col - 1.5) * row, y = 20.5 + row * 25.6;
        c.save();
        c.globalAlpha = portion;
        oval(c, x, y + 8, 8.7, 3.1, '#53352370');
        drawProp(c, atlas, 'egg', x - 8.2, y - 16 - (1 - portion) * 5, 16.4, 28);
        c.restore();
    }
}
function paintHerbs(c, atlas, id, level) {
    // Clip the original grains and leaves at their native size as the mound recedes.
    const radius = Math.sqrt(level), cx = 46 + 3 * level, cy = 64 - 20 * level, rx = 43 * radius, ry = 31 * radius;
    c.beginPath();
    for (let i = 0; i < 72; i++) {
        const a = i * turn / 72, f = 1 + .041 * Math.sin(7 * a + .64) + .029 * Math.cos(11 * a + .16) + .024 * Math.sin(19 * a);
        const x = cx + Math.cos(a) * rx * f, y = cy + Math.sin(a) * ry * f;
        if (i)
            c.lineTo(x, y);
        else
            c.moveTo(x, y);
    }
    c.closePath();
    c.clip();
    // Anchor texture coordinates to the tray, even as a small pile settles toward its front.
    drawProp(c, atlas, id, 2, 9, 96, 70);
}
const trayCuts = { ham: [3, 3, 108, 81], sausage: [120, 3, 184, 68], youtiao: [309, 3, 244, 48], lettuce: [3, 92, 132, 80] };
function trayPiece(c, atlas, foodArt, id, w, h, piece) {
    if (id === 'chicken') {
        drawProp(c, atlas, 'cutlet', -w / 2, -h / 2, w, h);
        return;
    }
    if (id === 'crisp' || id === 'pork') {
        c.drawImage(piece(id), -w / 2, -h / 2, w, h);
        return;
    }
    const [x, y, sw, sh] = trayCuts[id];
    c.drawImage(foodArt, x, y, sw, sh, -w / 2, -h / 2, w, h);
}
// First fill the far side. Successive pieces sit closer to the player or on top of the stack.
const piles = {
    chicken: { w: 51, h: 66, places: [[39, 52, -.13], [61, 55, .12], [36, 55, -.08], [61, 54, .13], [44, 47, -.09], [58, 42, .09], [43, 34, -.11], [54, 28, .035]] },
    ham: { w: 22, h: 70, places: [[74, 43, .05], [68, 43, .07], [61, 44, .04], [55, 45, .025], [48, 46, .015], [41, 47, -.01], [34, 48, -.03], [27, 49, -.08]] },
    sausage: { w: 37, h: 47, places: [[28, 41, -.13], [58, 38, .04], [76, 47, .13], [35, 52, -.21], [60, 55, .11], [24, 64, -.15], [53, 61, -.045], [76, 64, .11]] },
    lettuce: { w: 28, h: 72, places: [[20, 44, -.12], [40, 38, .20], [59, 45, .25], [78, 41, .17], [27, 55, -.28], [45, 53, -.12], [60, 54, .16], [75, 52, .29]] },
    youtiao: { w: 59, h: 43, places: [[37, 40, -.1], [62, 40, -.025], [41, 47, -.03], [63, 53, .04], [42, 63, .045], [61, 63, -.055], [48, 47, -.10], [53, 35, -.08]] },
    crisp: { w: 66, h: 58, places: [[42, 59, -.06], [55, 59, .06], [45, 52, -.07], [53, 52, .05], [44, 46, .06], [54, 43, -.05], [45, 36, .04], [51, 30, -.05]] },
    pork: { w: 48, h: 48, places: [[31, 41, -.12], [59, 39, .08], [75, 48, .06], [30, 54, -.08], [52, 52, .20], [70, 59, -.13], [37, 62, -.08], [57, 61, .07]] },
};
// Target the same top piece / liquid surface that is painted below, including
// the last slice of ham at the far end of its tray. Coordinates are local to
// the artwork, so a portrait cell's caption is never part of the target.
export function stockContact(id, count, r) {
    const n = Math.max(0, Math.min(count, stockCapacity(id))), level = n / stockCapacity(id);
    let u = 50, v = 52;
    if (id === 'batter') {
        u = 55;
        v = 84 - 56 * level;
    }
    else if (id === 'sweet' || id === 'chili')
        v = 15 + .84 * (53 - 19 * level);
    else if (id === 'egg') {
        const top = Math.max(0, n - 1), row = Math.floor(top / 4), col = top % 4;
        u = 16.9 + 21.8 * col + .45 * (col - 1.5) * row;
        v = 20.5 + row * 25.6;
    }
    else if (id === 'scallion' || id === 'cilantro' || id === 'sesame') {
        u = 46 + 3 * level;
        v = 64 - 20 * level;
    }
    else if (n)
        [u, v] = piles[id].places[Math.ceil(n) - 1];
    return { x: r.x + r.w * u / 100, y: r.y + r.h * v / 100 };
}
function paintTray(c, atlas, foodArt, id, count, piece, aspect) {
    drawProp(c, atlas, 'tray', 0, 0, 100, 100);
    if (count <= 0)
        return;
    c.save();
    c.beginPath();
    c.moveTo(10, 6);
    c.quadraticCurveTo(49, -4, 90, 6);
    c.quadraticCurveTo(94, 7, 95.6, 17);
    c.lineTo(98, 70);
    c.quadraticCurveTo(98, 81, 90, 81.2);
    c.lineTo(10, 81.2);
    c.quadraticCurveTo(2, 81, 2.8, 71);
    c.lineTo(5.6, 17);
    c.quadraticCurveTo(6, 9, 10, 6);
    c.closePath();
    c.clip();
    if (id === 'scallion' || id === 'cilantro' || id === 'sesame') {
        const level = count / stockCapacity(id), radius = Math.sqrt(level), cx = 46 + 3 * level, cy = 64 - 20 * level;
        contactShadow(c, cx - 46 * radius, cy + 4 * radius, 92 * radius, 34 * radius);
        c.save();
        paintHerbs(c, atlas, id, level);
        c.restore();
        for (let i = 0; i < Math.ceil(15 * level); i++) {
            const a = i * 2.4, dist = Math.sqrt((i + .3) / 15) * radius;
            const x = cx + 35 * Math.cos(a) * dist, y = cy + 23 * Math.sin(a) * dist, w = (id === 'sesame' ? 2.3 : id === 'cilantro' ? 12 : 5.4) / Math.max(1, aspect / 3);
            const part = Math.min(1, 15 * level - i);
            c.save();
            c.globalAlpha = part;
            contactShadow(c, x - w * .5, y, w, id === 'sesame' ? 2 : 6);
            c.translate(x + (1 - part) * 4, y - (1 - part) * 10);
            c.scale(1 / aspect, 1);
            c.rotate(Math.sin(i * 5) * .35 + (1 - part));
            c.scale(aspect, 1);
            c.drawImage(piece(id), -w / 2, -w * .32 * aspect, w, w * .64 * aspect);
            c.restore();
        }
    }
    else {
        const { w, h, places } = piles[id], towardPan = id === 'crisp' || id === 'pork' ? 1 : -1;
        // A fractional stock level represents a single moving piece. Its neighbours stay fixed.
        // Reversing the trajectory lays the stack back down, bottom first, on a refill.
        for (let i = 0; i < Math.ceil(count); i++) {
            const [x, y, angle] = places[i], part = Math.min(1, count - i), scale = .93 + (i % 3) * .034;
            const lift = 1 - part, slide = towardPan * lift * lift * 13;
            c.save();
            // The cast shadow stays on the food below as the slice peels up and turns edge-on.
            c.globalAlpha = part;
            contactShadow(c, x - w * (.54 + .06 * lift) + slide * .36, y + .07 * h, w * (1.08 + .12 * lift), h * (.59 + .16 * lift));
            c.globalAlpha = Math.min(1, part * 3);
            c.translate(x + slide, y - lift * (10 + .12 * h));
            c.scale(1 / aspect, 1);
            c.rotate(angle + towardPan * lift * .13);
            c.scale(aspect * scale * (1 + .05 * lift), scale * (1 - .43 * lift));
            trayPiece(c, atlas, foodArt, id, w, h, piece);
            c.restore();
        }
    }
    c.restore();
    // The original front steel lip sits in front of the bottom row at every stock level.
    const [sx, sy, sw, sh] = frames.tray, lip = Math.ceil(sh * .82);
    c.drawImage(atlas, sx, sy + lip, sw, sh - lip, 0, lip / sh * 100, 100, 100 - lip / sh * 100);
}
export class CounterStock {
    constructor() {
        this.tiles = new Map();
    }
    bind(inventory) { if (this.inventory !== inventory) {
        this.tiles.clear();
        this.inventory = inventory;
    } }
    draw(c, atlas, foodArt, id, quantity, r, clock, piece, focus) {
        const target = Math.max(0, Math.min(stockCapacity(id), quantity));
        let cached = this.tiles.get(id);
        if (!cached) {
            const tile = document.createElement('canvas');
            tile.width = Math.ceil(r.w * 1.3);
            tile.height = Math.ceil(r.h * 1.3);
            cached = { tile, motion: { from: target, to: target, since: clock, duration: 0 }, last: -1 };
            this.tiles.set(id, cached);
        }
        if (target !== cached.motion.to) {
            const { count: from, wave: carry } = shownStock(cached.motion, clock);
            // Match a single lift to the filling landing. Keep longer pours and multi-piece losses readable.
            const liquid = id === 'batter' || id === 'sweet' || id === 'chili';
            const duration = target > from ? .74 : liquid || from - target > 1 ? .52 : .32;
            cached.motion = { from, to: target, since: clock, duration, carry };
        }
        const { count, wave } = shownStock(cached.motion, clock), tile = cached.tile;
        if (count !== cached.last) {
            const b = tile.getContext('2d');
            b.setTransform(tile.width / 100, 0, 0, tile.height / 100, 0, 0);
            b.clearRect(0, 0, 100, 100);
            if (id === 'batter')
                paintJug(b, atlas, count / stockCapacity(id), wave, stockPhase(cached.motion, clock), (cached.motion.from - count) / stockCapacity(id));
            else if (id === 'sweet' || id === 'chili')
                paintBowl(b, atlas, id === 'chili', count / stockCapacity(id), wave, stockPhase(cached.motion, clock));
            else if (id === 'egg')
                paintCarton(b, atlas, count);
            else
                paintTray(b, atlas, foodArt, id, count, piece, r.w / r.h);
            cached.last = count;
        }
        contactShadow(c, r.x, r.y + r.h * .86, r.w, r.h * .18);
        c.drawImage(tile, r.x, r.y, r.w, r.h);
        if (focus) {
            // A small, moving enamel marker points at the actual tray without boxing in its artwork.
            const cx = r.x + r.w * .5, cy = r.y + r.h * .12 + Math.sin(clock * 5) * 2;
            c.save();
            c.lineWidth = 2;
            c.lineJoin = 'round';
            c.strokeStyle = '#873e1e';
            c.fillStyle = '#fff0ad';
            c.beginPath();
            c.moveTo(cx - 10, cy - 5);
            c.lineTo(cx + 10, cy - 5);
            c.lineTo(cx, cy + 7);
            c.closePath();
            c.fill();
            c.stroke();
            c.restore();
        }
    }
}
