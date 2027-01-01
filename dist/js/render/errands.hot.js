import { foods, stockCapacity, gripAt, swatAt, clawTellSeconds } from '../systems/game.hot.js';
import { getLanguage } from '../i18n.js';
import { clawGeometry, customerX, restockPhase, stationRect, ticketSpace } from '../ui.hot.js';
import { stockContact, drawProp } from './counter.hot.js';
import { drawFixture } from './workshop.js';
const unitMotion = (n) => Math.max(0, Math.min(1, n));
function softMotion(n) {
    const t = unitMotion(n);
    return t * t * (3 - 2 * t);
}
export const phoneSlapPoint = { x: -240, y: -240 };
export const phoneClawButton = { x: 466, y: 333, w: 246, h: 74 };
export const wideClawButton = { x: 338, y: 8, w: 219, h: 76 };
const dropBack = .34;
export function clawLoad(g, id) {
    const th = g.theft;
    if (!th || g.ended || th.food !== id || (th.interceptedAt ?? th.remaining) > gripAt ||
        th.slapped && .65 - th.remaining >= dropBack)
        return 0;
    return Math.min(th.carried ?? 2, g.inventory.stock[id]);
}
export function clawPose(g, tray, reduced = false) {
    const th = g.theft, p = clawGeometry(g, tray, reduced);
    if (!th || !p)
        return null;
    const at = th.interceptedAt ?? th.remaining, age = th.slapped ? .65 - th.remaining : 0;
    const open = softMotion((3 - at) / .83) * softMotion((at - gripAt) / .28);
    const release = softMotion(age / .085) * (1 - softMotion((age - .23) / .35));
    const jaw = reduced ? (th.slapped ? 1 : at <= gripAt ? 0 : 1) : open + (1 - open) * release;
    const held = clawLoad(g, th.food);
    const contact = th.slapped && !reduced ? clawGeometry(g, tray, false, true) : p;
    let x = p.hx, y = p.hy;
    if (held && th.slapped) {
        const u = unitMotion(age / dropBack);
        x = contact.hx + (p.tx - contact.hx) * softMotion(u * 1.45);
        y = contact.hy + (p.ty - contact.hy) * u * u - (tray ? 39 : 116) * u * (1 - u);
    }
    const opacity = reduced ? 1 : Math.min(1, unitMotion((3 - at) * 7), unitMotion(th.remaining * 7));
    return { ...p, age, jaw, held, x, y, opacity, contact };
}
function supplyPiece(view, id, scale, variant = 0) {
    const c = view.ctx;
    c.save();
    c.scale(scale, scale);
    if (id === 'egg')
        drawProp(c, view.market, 'egg', -10, -13, 20, 26);
    else if (id === 'batter' || id === 'chili' || id === 'sweet') {
        c.beginPath();
        c.moveTo(1, -18);
        c.bezierCurveTo(4, -6, 13, -4, 9, 7);
        c.bezierCurveTo(5, 17, -12, 12, -9, 1);
        c.quadraticCurveTo(-8, -4, 1, -18);
        c.fillStyle = id === 'batter' ? '#f3d6a3' : id === 'chili' ? '#d54a28' : '#794020';
        c.fill();
        c.strokeStyle = '#703716';
        c.lineWidth = 1.4;
        c.stroke();
        view.ellipse(-4, 3, 2, 4, '#fff5d7a8');
    }
    else if (id === 'scallion' || id === 'cilantro' || id === 'sesame') {
        const size = id === 'scallion' ? 16 : id === 'sesame' ? 8 : 21;
        for (let i = 0; i < (id === 'sesame' ? 7 : 4); i++) {
            c.save();
            c.translate(Math.cos(i * 2.37) * 10, Math.sin(i * 2.37) * 6);
            c.rotate(i * .65 + variant);
            view.drawServingPiece(id, size, size * .71, i % 2);
            c.restore();
        }
    }
    else {
        const w = id === 'youtiao' ? 55 : id === 'lettuce' ? 34 : 41;
        const h = id === 'crisp' || id === 'lettuce' ? 24 : id === 'youtiao' ? 12 : 17;
        view.drawServingPiece(id, w, h, variant);
    }
    c.restore();
}
const sleeveInk = ['#a9442a', '#3d7c70', '#3f5778'];
export function clawGuestAct(g, id, phone) {
    if (g.ended)
        return;
    const th = g.theft?.customer === id ? g.theft : undefined;
    const tell = g.clawTell?.customer === id ? g.clawTell : undefined;
    const bite = g.snack?.customer === id ? g.snack : undefined;
    const food = (th ?? tell ?? bite)?.food;
    if (!food)
        return;
    const right = phone ? food === 'youtiao' || food === 'crisp' && g.profile.mode === 'classic' : food === 'ham' || food === 'youtiao';
    const kind = th ? th.slapped ? 'caught' : 'reach' : bite ? 'bite' : 'peek';
    const age = th ? (th.slapped ? .65 : 3) - th.remaining : bite ? bite.age : clawTellSeconds - g.theftIn;
    return { kind, age, food, dir: right ? 1 : -1, units: bite?.units ?? 0 };
}
export function paintSneakyGuest(view, g, id, look, x, y, w, h, phone) {
    const act = clawGuestAct(g, id, phone);
    if (!act)
        return false;
    const { kind, age, food, dir, units } = act, c = view.ctx, reduce = view.reduced;
    const caught = kind === 'caught', bite = kind === 'bite', peek = kind === 'peek';
    const t = unitMotion(age / clawTellSeconds);
    const snatch = caught ? Math.sin(Math.PI * unitMotion(age / .26)) : 0;
    const chew = bite ? Math.sin(Math.PI * unitMotion((age - .34) / .5) * 4) : 0;
    const lean = reduce ? 0 : peek ? softMotion(t * 1.28) : caught ? -snatch : bite ? 0 : 1;
    const size = Math.min(h, w);
    c.save();
    c.translate(x, y + h);
    c.scale(dir, 1);
    c.translate(5 * lean, reduce ? 0 : 4 * lean - 9 * snatch + 2.8 * chew);
    c.rotate(.055 * lean);
    view.person(look, 0, -size, size, size, caught ? 'worried' : bite || peek && !reduce && t < .24 ? 'smell' : 'watch');
    if (caught) {
        c.save();
        c.translate(-.31 * size, -.77 * size + (reduce ? 0 : 23 * softMotion(age / .62)));
        c.rotate(-.34);
        c.beginPath();
        c.moveTo(0, -16);
        c.bezierCurveTo(-28, 22, 28, 22, 0, -16);
        c.fillStyle = '#63c7dc';
        c.fill();
        c.strokeStyle = '#194865';
        c.lineWidth = 2;
        c.stroke();
        view.ellipse(-3, 2, 2, 4, '#fff');
        c.restore();
    }
    else if (bite) {
        const nibble = reduce ? 1 : softMotion(age / .4);
        if (nibble < 1) {
            c.save();
            c.translate(39 - 28 * nibble, -58 + (-.46 * size + 58) * nibble);
            c.rotate(-nibble * .47);
            supplyPiece(view, food, (1 - .6 * nibble) * (1 - softMotion((nibble - .9) * 10)));
            c.restore();
        }
    }
    else {
        if (peek || phone) {
            const u = reduce || !peek ? 1 : softMotion((t - .12) / .65);
            c.save();
            c.globalAlpha *= u;
            c.translate(36, -44 - 13 * u);
            c.rotate(-.43);
            view.ellipse(-8, 2, 15, 15, sleeveInk[look]);
            view.ellipse(2, 0, 10, 11, '#ffc588');
            for (let i = 0; i < 3; i++)
                view.ellipse(-4 + i * 5, 3, 3, 7, '#db8550');
            if (peek) {
                view.box(2, -6, 26, 12, '#ad3620', 5);
                view.box(10, -3, 20, 5, '#ff9952', 2);
                view.box(24, -5, 12, 10, '#c7d6ce', 4);
            }
            c.restore();
        }
        if (peek) {
            const sparkle = reduce ? 1 : Math.sin(t * Math.PI);
            c.save();
            c.translate(.24 * size, -.65 * size);
            c.scale(sparkle, sparkle);
            view.path([[0, -16], [4, -5], [15, 0], [4, 4], [0, 16], [-4, 4], [-15, 0], [-4, -5]], '#fff589', '#a65a12', 2);
            c.restore();
        }
    }
    c.restore();
    if (bite) {
        const left = x - dir * size * .28;
        view.box(left - 26, y + h - .87 * size - 17, 52, 34, '#8c301f', 13);
        view.text('−' + units, left, y + h - .87 * size + 8, 23, '#fff0cc', 'center', 45, true);
    }
    return true;
}
export function paintClawButton(view, g, phone) {
    const th = g.theft;
    if (!th || g.swatterActive || g.ended)
        return;
    const zh = getLanguage() === 'zh', saved = th.slapped, held = !!th.carried;
    const { x, y, w, h } = phone ? phoneClawButton : wideClawButton;
    const label = saved ? held ? (zh ? '救回来了' : 'Saved!') : (zh ? '拦住啦' : 'Stopped!') :
        (held ? (zh ? '抢回来' : 'Rescue') : (zh ? '拍夹子' : 'Tap tongs')) + ' ' + Math.max(.1, th.remaining).toFixed(1) + 's';
    view.panel(x, y, w, h, saved ? '#205d48' : held ? '#872429' : '#9d3a1c', 15);
    view.ellipse(x + 34, y + h / 2, 26, 26, '#fff2c4');
    const c = view.ctx;
    c.save();
    c.translate(x + 35, y + h / 2 + 3);
    c.rotate(1.07);
    c.scale(.83, .83);
    const gap = held && !saved ? 10 : 18;
    clawFinger(view, -1, gap);
    c.save();
    c.rotate(-1.07);
    view.foodArt(th.food, -16, -15, 32, 30);
    c.restore();
    clawFinger(view, 1, gap);
    view.ellipse(-25, 0, 6, 6, '#753518');
    view.ellipse(-25, -1, 4, 4, '#ffce5a');
    c.restore();
    view.text(label, x + 65, y + (saved ? 47 : 38), phone ? 25 : 22, '#fff3ca', 'left', w - 73, true);
    if (!saved) {
        view.box(x + 66, y + 49, w - 81, 8, '#59251b', 4);
        view.box(x + 66, y + 49, (w - 81) * unitMotion(th.remaining / 3), 8, '#ffda76', 4);
        if (!phone && !g.paused)
            view.hit('slap', x, y, w, h);
    }
}
function metalReach(view, x, y, tx, ty) {
    const c = view.ctx, len = Math.hypot(tx - x, ty - y);
    if (len < 1)
        return;
    c.save();
    c.translate(x, y);
    c.rotate(Math.atan2(ty - y, tx - x));
    const n = Math.min(4, 1 + Math.floor(len / 83));
    for (let i = 0; i < n; i++) {
        const a = i * len / n, w = len / n, d = 6 - i * .9;
        view.box(a - 2, 2 - d, w + 5, 2 * d + 2, '#41261059', d);
        view.box(a - 2, -d, w + 4, d * 2, '#29413d', d);
        view.box(a - 2, 1.4 - d, w + 4, d * 2 - 3, '#95b2ac', d);
        view.box(a - 1, 1.7 - d, w + 1, d * .64, '#f8fae3', 3);
        if (i) {
            view.box(a - 3, -d - 1.6, 7, 2 * d + 3.2, '#86572c', 2);
            view.box(a - 2, -d, 5, d * 1.25, '#f6c974', 1);
        }
    }
    c.restore();
}
function clawFinger(view, sign, gap) {
    const c = view.ctx;
    c.beginPath();
    c.moveTo(-26, sign * 2);
    c.quadraticCurveTo(-10, sign * (gap + 9), 7, sign * (gap + 4));
    c.quadraticCurveTo(14, sign * (gap + 2), 11, sign * (gap - 2));
    c.strokeStyle = '#293d3c';
    c.lineWidth = 9;
    c.stroke();
    c.strokeStyle = '#adbfbc';
    c.lineWidth = 6;
    c.stroke();
    c.strokeStyle = '#fef9dc';
    c.lineWidth = 2;
    c.stroke();
    view.ellipse(10, sign * (gap - 1), 5.5, 4.6, '#78351d');
    view.ellipse(10, sign * (gap - 2), 4.3, 3.5, '#e75c35');
    view.ellipse(9, sign * (gap - 2) - 1, 2, 1, '#ffbe82');
}
function stopClaw(view, g, p, phone) {
    const th = g.theft, c = view.ctx, auto = g.swatterActive;
    if (!auto && !th.slapped)
        return;
    const age = p.age, reduce = view.reduced;
    if (age > .39 && !reduce)
        return;
    const pre = auto && !th.slapped && !reduce ? softMotion((th.remaining - swatAt) / (3 - swatAt)) : 0;
    const back = reduce ? 0 : softMotion(age / .39), lift = pre + back;
    const x = p.contact.hx, y = p.contact.hy;
    c.save();
    c.globalAlpha *= reduce ? 1 : Math.min(1, (1 - pre) * 5, (1 - back) * 1.7);
    c.translate(x + lift * 34, y - lift * 39);
    if (auto) {
        if (phone ? x > 360 : x < 640)
            c.scale(-1, 1);
        c.rotate(-.89 + pre * .8 - back * .45);
        c.scale(.54, .54);
        drawFixture(c, 'swatter', -75, -68, 240, 185);
    }
    else {
        c.scale((x < (phone ? 360 : 640) ? -1 : 1) * (phone ? 1.14 : 1), phone ? 1.14 : 1);
        c.rotate(-.88 + back * .45);
        view.handArt(2, -9, -25, 94, 103);
    }
    c.restore();
    if (!th.slapped || reduce || age > .27)
        return;
    const t = age / .27;
    c.save();
    c.globalAlpha *= 1 - t * t;
    c.lineCap = 'round';
    for (let i = 0; i < 7; i++) {
        const a = i * Math.PI * 2 / 7 + .2, r = 20 + 31 * t, dx = Math.cos(a), dy = Math.sin(a);
        c.beginPath();
        c.moveTo(x + dx * r, y + dy * r);
        c.lineTo(x + dx * (r + 13), y + dy * (r + 13));
        c.strokeStyle = i % 2 ? '#ffc346' : '#fff9d2';
        c.lineWidth = 5 - 3 * t;
        c.stroke();
    }
    c.restore();
}
export function paintClaw(view, g, tray) {
    const th = g.theft, p = clawPose(g, tray, view.reduced);
    if (!th || !p)
        return;
    const { sx, sy, bx, by, turn, hx, hy, tx, ty, age } = p, c = view.ctx;
    const scale = tray ? 1.16 : .73 + .27 * softMotion((p.hy - 277) / 55);
    const wrist = Math.atan2(by - sy, bx - sx || tx - sx);
    const length = Math.hypot(hx - bx, hy - turn), offset = Math.min(24 * scale, length);
    const delta = Math.atan2(hy - turn, hx - bx) - wrist;
    const angle = wrist + Math.atan2(Math.sin(delta), Math.cos(delta)) * softMotion(length / (21 * scale));
    const near = softMotion((p.extension - .64) / .36);
    c.save();
    c.lineCap = 'round';
    c.lineJoin = 'round';
    c.beginPath();
    if (tray)
        c.rect(0, tray.y - 7, 720, tray.h + 10);
    else {
        c.rect(0, 249, 1280, 471);
        g.customers.forEach((_, i) => c.roundRect(customerX(i, g.profile.shop) - 59, 281, 118, 36, 8));
        const r = ticketSpace;
        c.rect(r.x, r.y, r.w, r.h);
    }
    c.clip('evenodd');
    if (near && !view.reduced) {
        c.save();
        c.globalAlpha *= near * .8;
        view.ellipse(tx + 2, ty + 6, 26 * scale, 8 * scale, '#4828086b');
        c.beginPath();
        c.ellipse(tx, ty + 4, 29 * scale, 13 * scale, 0, 0, Math.PI * 2);
        c.strokeStyle = '#fff1ab';
        c.lineWidth = 2.5;
        c.stroke();
        c.restore();
    }
    c.save();
    c.globalAlpha *= p.opacity;
    metalReach(view, sx, sy, bx, by);
    if (turn > by) {
        metalReach(view, bx, by, bx, turn);
        view.ellipse(bx, turn, 7, 7, '#543319');
        view.ellipse(bx, turn - 1, 5, 5, '#e59c3f');
    }
    metalReach(view, bx, turn, hx - Math.cos(angle) * offset, hy - Math.sin(angle) * offset);
    view.ellipse(bx, by, 8, 8, '#543319');
    view.ellipse(bx, by - 1, 6.5, 6.5, '#e59c3f');
    view.ellipse(bx - 1, by - 2, 3, 3, '#fff1a8');
    c.save();
    c.translate(sx, sy);
    c.rotate(wrist);
    c.scale(scale, scale);
    const who = g.customers.find(v => v.id === th.customer)?.look ?? 0;
    view.ellipse(-18, 0, 17, 16, sleeveInk[who]);
    view.ellipse(-6, 1, 14, 14, '#b86940');
    view.box(-7, -9, 35, 18, '#70301e', 8);
    view.box(-6, -8, 31, 12, '#c5482b', 6);
    view.box(2, -7, 20, 4, '#ff9462', 3);
    for (let i = 0; i < 3; i++) {
        const x = -9 + 7 * i;
        view.ellipse(x, 3, 5.4, 10, '#a5512c');
        view.ellipse(x, 1, 4.8, 9, '#efad78');
        view.ellipse(x - 1, -4, 2.5, 3, '#ffdfac');
    }
    view.ellipse(-2, -8, 11, 6, '#ffd19b');
    c.restore();
    const spread = tray ? Math.max(4, Math.min(15, (hy - tray.y + 7) / scale - 16)) : 4 + 11 * softMotion((hy - 276) / 50);
    const jaw = 7 + p.jaw * spread;
    const tip = () => { c.save(); c.translate(hx, hy); c.rotate(angle); c.scale(scale, scale); };
    tip();
    clawFinger(view, -1, jaw);
    c.restore();
    if (p.held && !th.slapped) {
        c.save();
        c.translate(hx, hy);
        c.rotate(angle);
        for (let i = 0; i < p.held; i++) {
            c.save();
            c.translate(3 + i * 2, (i - .5 * (p.held - 1)) * 7);
            c.rotate(.16 - i * .28);
            supplyPiece(view, th.food, scale, i);
            c.restore();
        }
        c.restore();
    }
    tip();
    clawFinger(view, 1, jaw);
    view.ellipse(-25, 0, 9, 9, '#553421');
    view.ellipse(-25, -1, 7, 7, '#eba33b');
    view.ellipse(-25, -2, 3, 3, '#fff1ae');
    c.restore();
    c.restore();
    if (th.slapped && p.held && !view.reduced) {
        const u = age / dropBack;
        c.save();
        c.globalAlpha *= 1 - softMotion((u - .78) / .22);
        for (let i = 0; i < p.held; i++) {
            c.save();
            c.translate(p.x + (2 * i - 1) * 14 * u, p.y + (i - .5) * 6);
            c.rotate(angle + (2 * i - 1) * 2 * u);
            supplyPiece(view, th.food, scale, i);
            c.restore();
        }
        c.restore();
    }
    stopClaw(view, g, p, !!tray);
    c.restore();
    if (tray || g.swatterActive)
        return;
    paintClawButton(view, g, false);
    if (!th.slapped && !g.paused && hy >= 326 && (hx < 360 || hx > 948))
        view.hits.unshift({ id: 'slap', x: hx - 25, y: hy - 24, w: 50, h: 48 });
}
export function supplyPose(inventory, reduced = false) {
    const { refill, refillSeconds, delivery } = inventory;
    const active = refill > 0, progress = 1 - refill / refillSeconds;
    const phase = restockPhase(5 * refill / refillSeconds);
    const home = active ? 0 : softMotion((delivery?.age ?? 1) / .46);
    const reach = softMotion(progress / .23), load = softMotion((progress - .22) / .29);
    const tilt = softMotion((progress - .51) / .32), walking = Math.sin(Math.PI * load);
    const weight = 1 - home;
    const x = reduced ? 1163 : 1163 + (29 * reach - 53 * load) * weight;
    const dip = 14 * Math.sin(Math.PI * softMotion((progress - .09) / .21));
    const step = walking * (4 * Math.cos(load * 5 * Math.PI) - 6);
    const bob = reduced ? 0 : (dip + step - 6 * tilt) * weight + 4 * Math.sin(home * Math.PI * 2) * (1 - home);
    const lean = reduced ? 0 : (.11 * reach - .16 * load - .085 * tilt) * weight;
    const roll = reduced ? 0 : (reach * .19 + load * .81) * weight;
    return { phase, progress, x, bob, lean, roll, loaded: active || home < .72 };
}
export function paintSupplier(view, g, timerY) {
    const inv = g.inventory, p = supplyPose(inv, view.reduced), c = view.ctx;
    c.save();
    c.translate(p.x, timerY + 7 + p.bob);
    c.rotate(p.lean);
    view.person(3, 0, -161, 169, 161, p.loaded ? 'watch' : 'order');
    c.restore();
    if (inv.refillSeconds === 3) {
        const x = 1211 - 92 * p.roll, y = timerY - 32;
        view.ellipse(x, timerY - 3, 37, 5, '#48241266');
        drawFixture(c, 'supplyCart', x - 40, y - 34, 80, 68);
        for (const dx of [-18, 23]) {
            c.save();
            c.translate(x + dx, y + 21);
            c.rotate(-p.roll * 10.8);
            view.box(-6, -1.2, 12, 2.4, '#ffe289', 1);
            c.restore();
        }
    }
    if (inv.refill && inv.refillFoods.length && p.phase !== 'fetch') {
        const lift = view.reduced ? 1 : softMotion((p.progress - .26) / .19);
        c.save();
        c.translate(p.x - 12, timerY - 17 + p.bob - 16 * lift);
        c.rotate(p.lean);
        c.globalAlpha *= lift * softMotion(inv.refill / .28);
        supplyPiece(view, inv.refillFoods[0], .94);
        c.restore();
    }
}
export function supplyDrop(inv, id, r, phone = false, reduced = false) {
    const slot = inv.refill ? inv.refillFoods.indexOf(id) : -1;
    const incoming = slot >= 0 ? stockCapacity(id) - inv.stock[id] : 0;
    const units = incoming || inv.delivery?.units[id];
    if (!units)
        return null;
    const age = incoming ? -inv.refill : inv.delivery.age;
    if (age > .78 || reduced && age < 0)
        return null;
    const { x: tx, y: ty } = stockContact(id, stockCapacity(id), r);
    const long = !phone && slot >= 0 && slot < 2;
    const duration = long ? (tx < 640 ? .94 : .68) - slot * .15 : .38;
    if (age < -duration)
        return null;
    const t = unitMotion(1 + age / duration), air = 1 - t;
    const handed = long ? supplyPose(inv) : null;
    const startX = handed ? handed.x - 12 : tx + Math.min(r.w * .22, 38) * (tx < (phone ? 360 : 640) ? 1 : -1);
    const startY = handed ? 222 + handed.bob : Math.max(phone ? 872 : 302, ty - 60);
    const x = startX + (tx - startX) * softMotion(t * (long && tx < 640 ? 1.65 : 1));
    const flight = 4 * t * air, bounce = reduced ? 0 : Math.sin(Math.PI * unitMotion(age / .23));
    const y = startY + (ty - startY) * t * t - flight * (long ? 47 : 17) - 7 * bounce;
    const turn = id === 'egg' || id === 'chili' || id === 'batter' || id === 'sweet' ? .13 : .82;
    const angle = air * turn * (tx < startX ? -1 : 1);
    const alpha = reduced ? 0 : Math.min(1, softMotion(t * 6), 1 - softMotion(age / .26));
    return { tx, ty, x, y, angle, alpha, bounce, age, units };
}
export function paintDelivery(view, g, phoneTrays) {
    const inv = g.inventory;
    if (g.ended || (!inv.refill && !inv.delivery))
        return;
    const c = view.ctx, phone = !!phoneTrays;
    const trays = phoneTrays ?? g.availableFoods.map(([id]) => ({ id, ...stationRect(foods.findIndex(f => f[0] === id)) }));
    for (const r of trays) {
        const d = supplyDrop(inv, r.id, r, phone, view.reduced);
        if (!d)
            continue;
        const { age, x, y, tx, ty, angle, alpha, bounce, units } = d;
        if (alpha) {
            c.save();
            c.globalAlpha *= alpha;
            if (age > -.2)
                view.ellipse(tx + 1, ty + 6, 17, 6, '#52220b50');
            c.translate(x, y);
            c.rotate(angle);
            const squeeze = age < 0 ? 0 : .17 * (1 - softMotion(age / .12));
            c.scale(1 + squeeze, 1 - squeeze);
            supplyPiece(view, r.id, (phone ? 1.2 : 1) * (1 + bounce * .04));
            c.restore();
        }
        if (age >= 0) {
            const w = phone ? 58 : 42, h = phone ? 29 : 21;
            const px = r.x + r.w - w - 3, py = r.y + 2 - (view.reduced ? 0 : 5 * bounce);
            c.save();
            c.globalAlpha *= view.reduced ? 1 : 1 - softMotion((age - .49) / .29);
            view.box(px, py + 2, w, h, '#593420', 10);
            view.box(px, py, w, h, '#21573c', 10);
            view.text('+' + units, px + w / 2, py + h * .77, h * .79, '#fff7c7', 'center', w - 5, true);
            c.restore();
        }
    }
}
