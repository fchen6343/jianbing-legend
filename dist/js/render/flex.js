// A crêpe bends along the shoulder of the spatula. u is distance along
// the dough, not screen x. Integrate fixed-length links in the plane
// normal to the blade, then project the ribs through the pan's camera.
const sheetRadius = 210, foreshortening = 88 / 202, bearing = .098;
const fore = Math.sin(bearing), across = Math.cos(bearing);
const between = (u) => Math.max(0, Math.min(1, u));
function ramp(u) { const t = between(u); return t * t * (3 - 2 * t); }
function chain(begin, end, step, bend) {
    let run = begin, height = 0;
    const points = [];
    for (let u = begin; u < end; u += step) {
        const angle = bend(u + step * .5);
        points.push({ run, height, angle });
        run += step * Math.cos(angle);
        height += step * Math.sin(angle);
    }
    points.push({ run, height, angle: points[points.length - 1].angle });
    return points;
}
// Rest on the iron at the far edge. Rise along the blade and droop
// over its lip. The last few centimetres lag behind the wrist in flight.
export function bladeArc(strength, phase) {
    const t = between(phase), tilt = t * Math.PI, air = Math.sin(tilt), hold = (1 - t) ** 3;
    const links = chain(-sheetRadius, sheetRadius, 5, u => {
        const shoulder = ramp((u + 30) / 110) * (1 - ramp((u - 131) / 41));
        const lip = ramp((u - 134) / 36);
        const launch = strength * hold * (.898 * shoulder - .97 * lip);
        const drag = air * (.48 * u / sheetRadius * Math.cos(tilt) + .20 * Math.sin(.029 * u - tilt));
        return tilt + launch - drag;
    });
    // Rotate around the centre of mass, keeping the low side above the iron.
    const middle = links[(links.length - 1) / 2];
    const low = Math.min(...links.map(p => p.height));
    const shift = middle.run, up = low - 21 * air;
    for (const point of links) {
        point.run -= shift;
        point.height -= up;
    }
    return links;
}
// A thicker stack has a larger bend radius. The lip curls over first
// while the hinge stays in contact with the iron.
export function foldArc(progress, thickness) {
    const turn = Math.PI * between(progress), rise = Math.sin(turn);
    return chain(0, 210, 5, u => {
        const hinge = between(u / (10 + 1.35 * thickness));
        return hinge * (turn + rise * (1.44 * (u / 210 - .5) + .16 * Math.sin(u / 30)));
    });
}
function doughCanvas() {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 420;
    return canvas;
}
export class DoughSurface {
    constructor() {
        this.front = doughCanvas();
        this.back = doughCanvas();
        this.lit = doughCanvas();
    }
    // Texture coordinates refer to the live pan, including the strokes and
    // the portion of egg actually applied. No pixel readback is needed.
    capture(surface, side, under, paint) {
        const c = surface.getContext('2d');
        c.clearRect(0, 0, 420, 420);
        c.save();
        c.translate(210, 210);
        if (under)
            c.scale(-1, 1);
        c.transform(side * across, -side * fore, fore / foreshortening, across / foreshortening, 0, 0);
        c.translate(-640, -502);
        try {
            paint(c, !under);
        }
        finally {
            c.restore();
        }
    }
    draw(c, side, strength, phase, paint) {
        const links = bladeArc(strength, phase), wave = Math.sin(phase * Math.PI);
        // At lift-off the near end is supported by the handle. The far
        // corner trails behind. Pull the camera back slightly during the toss.
        const pitch = .982 - .697 * Math.sqrt(wave);
        const tip = links[(links.length - 1) / 2].height;
        const droop = (1 - phase) ** 4;
        const arch = (v) => 1 - droop * (.729 - .824 * ramp((v + 179) / 332));
        // Keep the airborne rim below the ticket and inside the portrait
        // crop. The lift and landing positions and hit coordinates stay fixed.
        const x0 = 640 - side * 16 * wave, y0 = 502 + Math.max(0, pitch * tip - 4 * wave);
        const back = (l) => foreshortening * Math.cos(l.angle) < fore * pitch * Math.sin(l.angle);
        // Adjacent ribs change the incidence of the warm skylight. Shade the
        // material before projection, including its paper-thin toasted edge.
        const ink = this.lit.getContext('2d');
        for (const underside of [false, true]) {
            if (!links.some(l => back(l) === underside))
                continue;
            const source = underside ? this.back : this.front;
            this.capture(source, side, underside, paint);
            ink.clearRect(0, 0, 420, 420);
            ink.drawImage(source, 0, 0);
            ink.save();
            ink.globalCompositeOperation = 'source-atop';
            const light = ink.createLinearGradient(0, 0, 420, 0);
            links.forEach(({ angle }, i) => {
                const diffuse = (underside ? -1 : 1) * (.75 * Math.cos(angle) + .57 * Math.sin(angle));
                const shade = diffuse - .75;
                light.addColorStop(i / (links.length - 1), shade > 0 ? 'rgba(255,249,167,' + shade * 1.22 + ')' : 'rgba(104,39,5,' + Math.min(.29, -shade * .47) + ')');
            });
            ink.fillStyle = light;
            ink.fillRect(0, 0, 420, 420);
            ink.restore();
            if (!underside && phase < .25) {
                const sheen = ink.createLinearGradient(284, 0, 409, 0);
                const bright = (1 - phase * 4) * .56 * strength;
                sheen.addColorStop(0, '#f6a01c00');
                sheen.addColorStop(.38, '#efa02189');
                sheen.addColorStop(.60, '#fff9d9df');
                sheen.addColorStop(.81, '#ffb40966');
                sheen.addColorStop(1, '#edac4600');
                ink.save();
                ink.globalCompositeOperation = 'source-atop';
                ink.globalAlpha = bright;
                ink.fillStyle = sheen;
                ink.fillRect(282, 0, 132, 420);
                ink.restore();
            }
            const original = c.getTransform();
            for (let i = 0; i < links.length - 1; i++) {
                const a = links[i], b = links[i + 1];
                if (back(a) !== underside)
                    continue;
                const run = (b.run - a.run) / 5, rise = (b.height - a.height) / 5;
                const dx = side * across * run;
                // The free corners sag away from the blade. Subdivide only the raised
                // ribs. Shared endpoints keep the surface continuous around the arch.
                const span = droop > .005 && a.height + b.height > .4 ? 30 : 420;
                const far = span === 420 ? 210 : Math.min(210, 30 * Math.ceil(Math.sqrt(Math.max(0, 210 ** 2 - (5 * i - 208) ** 2)) / 30) + 30);
                for (let v = -far; v < far; v += span) {
                    const start = arch(v), end = arch(v + span);
                    const dy = foreshortening * fore * run - pitch * rise * (start + end) / 2;
                    const dv = foreshortening * across - pitch * (a.height + b.height) * .5 * (end - start) / span;
                    c.setTransform(original);
                    c.transform(dx, dy, -side * fore, dv, x0 + side * (across * a.run - fore * v), y0 + foreshortening * (fore * a.run + across * v) - pitch * a.height * start);
                    // Overlap a fraction of a pixel on scaled displays.
                    c.drawImage(this.lit, i * 5 - .68, v + 209, 6.36, span + 2, -.68, -1, 6.36, span + 2);
                }
            }
            c.setTransform(original);
        }
    }
}
// Each side of the sheet wraps a fixed 106 units around a soft crease.
// Integrate tangents along the dough. The outer lip gets ahead of the hinge
// when lifted, then droops onto the stack rather than scaling through zero.
export function wingArc(progress, thickness) {
    const t = between(progress), swing = Math.sin(Math.PI * t), radius = 8 + Math.max(0, Math.min(32, thickness)) * .76;
    return chain(0, 106, 2, u => {
        const v = u / 106;
        const crease = ramp(u / radius);
        const finger = swing * (1.74 * (v - .37) - .66 * ramp((v - .79) / .21));
        return crease * (t * Math.PI + finger);
    });
}
export function tuckPose(progress, grip) {
    const t = between(progress), g = Math.min(1, Math.max(-1, grip));
    const first = ramp(t / .29), next = ramp((t - .155) / .29);
    // A centre grab starts at the left. A deliberate right grip reverses
    // the two wings. Keep the handedness fixed until the fold is undone.
    return { left: g > .12 ? next : first, right: g > .12 ? first : next, close: ramp((t - .445) / .555) };
}
// The fast path must show both creases even if one pointer event reaches
// the top. Input is already committed. Neither bagging nor a sale waits here.
export function followFold(current, target, dt, held) {
    const diff = between(target) - current;
    const remaining = held ? Math.min(Math.abs(diff), Math.abs(diff) * (1 - Math.exp(-46 * Math.max(0, dt)))) : Math.abs(diff);
    const step = Math.min(remaining, Math.max(0, dt) * (diff < 0 ? 5.65 : held ? 4.8 : 3.32));
    return between(current + Math.sign(diff) * step);
}
// Project continuous cloth ribs. The brightness follows each rib's normal
// and the centre of the folded flap follows the player's point of contact.
export function flapProfile(close, thickness, grip) {
    const t = between(close), lift = Math.sin(t * Math.PI), settle = ramp((t - .59) / .41);
    const arc = foldArc(t, thickness);
    const g = Math.min(1, Math.max(-1, grip));
    return arc.map(({ run, height, angle }, i) => {
        const v = i / (arc.length - 1), pulled = lift * v;
        const corner = 12 * lift * (.16 + .84 * v);
        const y = 502 + (1 - settle) * (run * 95 / 210 - height * .518) + settle * (25 - v * 120);
        return { y, angle, corner, x: 640 + 9 * g * pulled,
            lean: -.092 * g * pulled, width: 1 - .061 * lift * v };
    });
}
export function rollLid(c, strip, lid, close, thickness, grip) {
    if (close >= 1) {
        c.drawImage(lid, 430, 407);
        return;
    }
    const points = flapProfile(close, thickness, grip);
    const original = c.getTransform();
    // Use the entire underside (including the rolled seam below the hinge).
    // Restricting it to y < 502 makes the lower edge pop on the last frame.
    const tip = points[42], lift = Math.sin(close * Math.PI);
    const yAt = (p, v) => p.y + p.corner * v * v + p.lean * v * 104;
    for (let i = 0; i < 42; i++) {
        const a = points[i], b = points[i + 1];
        const top = b.y >= a.y;
        const source = top ? strip : lid, sh = (top ? 95 : 120) / 42;
        const sy = top ? 95 + i * sh : 120 - (i + 1) * sh;
        const sw = lift > .025 ? 52 : 208;
        for (let u = -104; u < 104; u += sw) {
            const l = u / 104, r = (u + sw) / 104;
            const y = yAt(a, l), dy = yAt(b, l) - y;
            const slope = (yAt(a, r) - y + yAt(b, r) - yAt(b, l)) / (2 * sw);
            const h = Math.max(.12, Math.abs(dy));
            const width = a.width;
            c.setTransform(original);
            c.transform(width, slope, 0, 1, a.x + u * width, Math.min(y, y + dy));
            c.drawImage(source, 210 + u, sy, sw, sh, -.45, -.52, sw + .9, h + 1.04);
        }
    }
    c.setTransform(original);
}
