// 192 px busts. The two rows of leaning poses have broader elbows than
// the seated poses. Split through the gutters, not through the mug.
export const claySeam = 612 / 941;
const poses = { order: 0, smell: 1, happy: 2, watch: 3, worried: 4 };
export function bustFrame(look, pose) {
    const row = look === 3 ? (pose === 'watch' ? 4 : 3) : poses[pose];
    const cuts = row >= 3 ? [1, 191, 369, 570, 768] : [0, 192, 371, 576];
    const left = cuts[look] + 1, right = cuts[look + 1] - 1;
    return { x: left, y: 192 * row + 1, w: right - left, h: row >= 3 ? 188 : 185 };
}
export function customerPose(guest, pan, active, age, reduce = false) {
    if (guest.patience < guest.max * .23 || active && pan.doneness === 'charred')
        return 'worried';
    if (!active || pan.stage === 'empty')
        return 'order';
    if (pan.stage === 'bagged' || pan.stage === 'folded')
        return 'order';
    if (!reduce) {
        // Irregular anticipation, then the longer sniff just after the flip.
        if (pan.stage === 'flipped' && pan.flippedFor > .36 && pan.flippedFor < 1.03)
            return 'smell';
        const phase = (age + guest.id * .73) % 5.7;
        if (phase > 5.48)
            return 'smell';
    }
    return 'watch';
}
export function handoffPose(r) {
    return r.taste.doneness === 'ready' && (r.receipt.practice ? r.points > 0 : !r.receipt.deductions.some(d => d.reason === 'wrong')) ? 'happy' : 'worried';
}
export function paintBust(c, image, look, pose, x, y, w, h) {
    if (!image.complete || !image.naturalWidth)
        return;
    const f = bustFrame(look, pose);
    const scale = Math.min(w / f.w, h / f.h), width = f.w * scale, height = f.h * scale;
    c.drawImage(image, f.x, f.y, f.w, f.h, x - width / 2, y + h - height, width, height);
}
const clayCuts = {
    iron: [86, 0, 1079, 428], wheat: [42, 430, 567, 523], omelette: [617, 430, 598, 523],
    rake: [12, 953, 300, 298], blade: [321, 953, 326, 300], pail: [657, 958, 290, 287], coin: [956, 957, 288, 286]
};
export function claySprite(c, im, id, x, y, w, h) {
    const [sx, sy, sw, sh] = clayCuts[id], k = im.naturalWidth / 1254;
    if (!k)
        return;
    c.drawImage(im, sx * k, sy * k, sw * k, sh * k, x, y, w, h);
}
// A thin, pressed enamel rim and a flower transfer matching Mr Li's mug.
// The existing liquid is painted into the hollow, so stock still drains.
export function enamelCup(c) {
    const glaze = c.createLinearGradient(7, 56, 94, 56);
    for (const [u, color] of [[0, '#997559'], [.14, '#f6deba'], [.33, '#fff4d9'], [.63, '#ffe3b9'], [.9, '#d6ac83'], [1, '#805239']])
        glaze.addColorStop(u, color);
    c.beginPath();
    c.moveTo(3, 30);
    c.lineTo(12, 75);
    c.bezierCurveTo(15, 104, 85, 104, 88, 75);
    c.lineTo(97, 30);
    c.closePath();
    c.fillStyle = glaze;
    c.fill();
    c.strokeStyle = '#5e3322';
    c.lineWidth = 1.5;
    c.stroke();
    c.save();
    c.translate(49, 80);
    c.rotate(-.11);
    for (const s of [-1, 1]) {
        c.beginPath();
        c.ellipse(s * 4, 6.6, 4.4, 1.8, s * .5, 0, Math.PI * 2);
        c.fillStyle = '#426649';
        c.fill();
    }
    for (let n = 0; n < 5; n++) {
        const a = n * 2 * Math.PI / 5;
        c.beginPath();
        c.ellipse(5 * Math.cos(a), 4 * Math.sin(a) - 2, 4, 3.4, a, 0, Math.PI * 2);
        c.fillStyle = '#bd3726';
        c.fill();
    }
    c.beginPath();
    c.arc(0, -2, 2, 0, Math.PI * 2);
    c.fillStyle = '#fdb741';
    c.fill();
    c.restore();
    const inner = c.createLinearGradient(50, 5, 50, 69);
    inner.addColorStop(0, '#8f6951');
    inner.addColorStop(.46, '#e8cba6');
    inner.addColorStop(1, '#fff1d3');
    c.beginPath();
    c.ellipse(50, 34, 46, 34, 0, 0, 2 * Math.PI);
    c.fillStyle = inner;
    c.fill();
    c.strokeStyle = '#303746';
    c.lineWidth = 4;
    c.stroke();
    c.beginPath();
    c.ellipse(50, 34, 47, 35, 0, Math.PI * .99, Math.PI * 1.55);
    c.strokeStyle = '#fff9e1';
    c.lineWidth = 1.35;
    c.stroke();
}
