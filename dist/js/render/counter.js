import { stockCapacity } from '../systems/game.js';
const frames = {
    pan: [2, 2, 592, 318], tray: [600, 2, 310, 142], jug: [917, 2, 152, 174], bowl: [1078, 2, 158, 115],
    carton: [600, 149, 210, 134], cutlet: [816, 179, 220, 104], egg: [1084, 150, 52, 66], crepe: [2, 324, 408, 178],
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
    contactShadow(c, 365, 599, 549, 32);
    const [x, y, w, h] = frames.pan;
    // The circular cooking surface projects further into depth than the front of the burner.
    c.drawImage(atlas, x, y, w, 272, 380, 399, 520, 211);
    c.drawImage(atlas, x, y + 272, w, h - 272, 380, 610, 520, 16);
}
export function shownStock(m, clock) {
    const u = m.duration ? Math.max(0, Math.min(1, (clock - m.since) / m.duration)) : 1;
    const count = u === 1 ? m.to : m.from + (m.to - m.from) * u * u * (3 - 2 * u);
    const wave = u === 1 ? 0 : Math.sign(m.to - m.from) * Math.sin(u * Math.PI * 3) * Math.sin(u * Math.PI) * (1 - u);
    return { count, wave };
}
function paintJug(c, atlas, level, wave) {
    if (level > 0) {
        c.save();
        c.globalAlpha = Math.min(1, level / .06);
        c.beginPath();
        c.moveTo(22, 25);
        c.quadraticCurveTo(53, 15, 88, 25);
        c.lineTo(78, 85);
        c.bezierCurveTo(77, 95, 34, 99, 28, 86);
        c.closePath();
        c.clip();
        const cx = 53.9 + 1.5 * level, cy = 83.9 - 55.6 * level, rx = 23.5 + 7.7 * level, ry = 8.3 + 5.4 * level, tilt = wave * .06;
        const body = c.createLinearGradient(25, 0, 83, 0);
        body.addColorStop(0, '#c69b60');
        body.addColorStop(.16, '#efd29b');
        body.addColorStop(.63, '#f5dbac');
        body.addColorStop(1, '#cfaa72');
        c.beginPath();
        c.moveTo(cx - rx, cy);
        c.lineTo(cx + rx, cy);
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
function paintBowl(c, atlas, chili, level, wave) {
    c.save();
    c.translate(3, 15);
    c.scale(.94, .84);
    drawProp(c, atlas, 'bowl', 0, 0, 100, 100);
    if (level > 0) {
        c.save();
        c.globalAlpha = Math.min(1, level / .055);
        c.beginPath();
        c.ellipse(50, 38.8, 43.4, 33.7, 0, 0, turn);
        c.clip();
        const cx = 50, cy = 57.8 - 17 * level, rx = 13 + 29.4 * Math.sqrt(level), ry = 8.2 + 23.7 * Math.sqrt(level);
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
        drawProp(c, atlas, chili ? 'chiliOil' : 'sweetGlaze', -rx, -ry, rx * 2, ry * 2);
        c.restore();
    }
    // The visible length of the spoon changes where the surface meets its handle.
    const tipY = 56 - 22 * level, tipX = 82 - (tipY + 10) * .51;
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
        const level = count / stockCapacity(id);
        c.save();
        paintHerbs(c, atlas, id, level);
        c.restore();
        const radius = Math.sqrt(level), cx = 46 + 3 * level, cy = 64 - 20 * level;
        for (let i = 0; i < Math.ceil(15 * level); i++) {
            const a = i * 2.4, dist = Math.sqrt((i + .3) / 15) * radius;
            const x = cx + 35 * Math.cos(a) * dist, y = cy + 23 * Math.sin(a) * dist, w = (id === 'sesame' ? 2.3 : id === 'cilantro' ? 12 : 5.4) / Math.max(1, aspect / 3);
            c.save();
            c.translate(x, y);
            c.scale(1 / aspect, 1);
            c.rotate(Math.sin(i * 5) * .35);
            c.scale(aspect, 1);
            contactShadow(c, -w * .5, 0, w, id === 'sesame' ? 2 : 6);
            c.drawImage(piece(id), -w / 2, -w * .32 * aspect, w, w * .64 * aspect);
            c.restore();
        }
    }
    else {
        const { w, h, places } = piles[id];
        for (let i = 0; i < Math.ceil(count); i++) {
            const [x, y, angle] = places[i], part = Math.min(1, count - i), scale = .93 + (i % 3) * .034;
            c.save();
            c.globalAlpha = part;
            c.translate(x, y - (1 - part) * 9);
            c.scale(1 / aspect, 1);
            c.rotate(angle);
            c.scale(aspect * scale, scale);
            contactShadow(c, -w * .53, h * .10, w * 1.08, h * .53);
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
            const from = shownStock(cached.motion, clock).count;
            cached.motion = { from, to: target, since: clock, duration: target > from ? .74 : .52 };
        }
        const { count, wave } = shownStock(cached.motion, clock), tile = cached.tile;
        if (count !== cached.last) {
            const b = tile.getContext('2d');
            b.setTransform(tile.width / 100, 0, 0, tile.height / 100, 0, 0);
            b.clearRect(0, 0, 100, 100);
            if (id === 'batter')
                paintJug(b, atlas, count / stockCapacity(id), wave);
            else if (id === 'sweet' || id === 'chili')
                paintBowl(b, atlas, id === 'chili', count / stockCapacity(id), wave);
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
