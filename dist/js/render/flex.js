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
// Project the free half of the tucked sheet. The opposite face is the
// matching toasted lid; the two meet without a jump at the closing pose.
export function rollLid(c, strip, lid, close, thickness, grip) {
    if (close >= 1) {
        c.drawImage(lid, 430, 407);
        return;
    }
    const arc = foldArc(close, thickness), lift = Math.sin(close * Math.PI);
    const settle = ramp((close - .78) / .22);
    const project = (i) => {
        const { run, height } = arc[i];
        return 502 + (1 - settle) * (run * 95 / 210 - height * .51) - settle * i * 95 / 42;
    };
    const original = c.getTransform();
    for (let i = 0; i < 42; i++) {
        const y = project(i), dy = project(i + 1) - y;
        const source = dy >= 0 ? strip : lid;
        const skew = -.079 * grip * lift * i / 42;
        c.setTransform(original);
        c.translate(640, y);
        c.transform(1, skew, 0, 1, 0, 0);
        c.drawImage(source, 106, dy >= 0 ? 95 + i * 95 / 42 : 95 - (i + 1) * 95 / 42, 208, 95 / 42, -104, dy >= 0 ? -.51 : -Math.abs(dy) - .51, 208, Math.abs(dy) + 1.02);
    }
    c.setTransform(original);
}
