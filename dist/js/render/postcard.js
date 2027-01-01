import { paintBust, claySeam, claySprite } from './clay.hot.js';
export function printPostcard(canvas, scene, page, progress = 1) {
    const c = canvas.getContext('2d');
    if (!c || !scene.background.naturalWidth)
        return;
    const { chapter: day, moment: shot, zh, pose = 0, signature } = page;
    const t = 1 - Math.pow(1 - progress, 3), settle = Math.sin(Math.PI * progress);
    c.save();
    c.scale(canvas.width / 960, canvas.height / 450);
    const box = (x, y, w, h, r, ink) => {
        c.fillStyle = ink;
        c.beginPath();
        const k = Math.min(w / 2, h / 2, r);
        c.moveTo(x + k, y);
        c.arcTo(x + w, y, x + w, y + h, k);
        c.arcTo(x + w, y + h, x, y + h, k);
        c.arcTo(x, y + h, x, y, k);
        c.arcTo(x, y, x + w, y, k);
        c.fill();
    };
    const oval = (x, y, w, h, ink) => {
        c.fillStyle = ink;
        c.beginPath();
        c.ellipse(x, y, w, h, 0, 0, Math.PI * 2);
        c.fill();
    };
    const grad = (y, h, ...colors) => {
        const g = c.createLinearGradient(0, y, 0, y + h);
        colors.forEach((s, i) => g.addColorStop(i / (colors.length - 1), s));
        return g;
    };
    const bead = (x, y, r, ...colors) => {
        const g = c.createRadialGradient(x - r * .33, y - r * .53, 1, x, y, r);
        colors.forEach((s, i) => g.addColorStop(i / (colors.length - 1), s));
        oval(x, y, r, r, g);
    };
    const sign = (label, x, y, max, size, color) => {
        c.fillStyle = color;
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.font = '900 ' + size + 'px system-ui,sans-serif';
        c.fillText(label, x, y, max);
    };
    const line = (x, y, a, b, width, color) => {
        c.strokeStyle = color;
        c.lineWidth = width;
        c.lineCap = 'round';
        c.beginPath();
        c.moveTo(x, y);
        c.lineTo(a, b);
        c.stroke();
    };
    const people = (id, pose, x, floor, size, angle = 0) => {
        c.save();
        c.translate(x, floor + settle * 6);
        c.rotate(angle);
        c.shadowColor = '#40251370';
        c.shadowBlur = 13;
        c.shadowOffsetY = 8;
        paintBust(c, scene.neighbors, id, pose, 0, -size, size * 1.07, size);
        c.restore();
    };
    const sky = scene.background.naturalHeight * claySeam;
    c.drawImage(scene.background, 0, 0, scene.background.naturalWidth, sky, 0, 0, 960, 389);
    c.fillStyle = grad(0, 390, '#7a381833', '#ffe09163', '#65301770');
    c.fillRect(0, 0, 960, 390);
    box(0, 341, 960, 130, 0, grad(341, 98, '#ad7855', '#dbad74', '#96582d'));
    for (let i = 0; i < 15; i++)
        oval(39 + i * 71, 361 + 13 * Math.sin(i * 3.8), 31, 3, '#84442442');
    const sun = c.createRadialGradient(735, 86, 8, 735, 86, 330);
    sun.addColorStop(0, '#fff9cfe0');
    sun.addColorStop(.58, '#ffd58262');
    sun.addColorStop(1, '#ffedb200');
    c.fillStyle = sun;
    c.fillRect(0, 0, 960, 380);
    const bus = (x, y, scale) => {
        c.save();
        c.translate(x - 185 * (1 - t), y);
        c.scale(scale, scale);
        oval(205, 291, 226, 19, '#43261f59');
        for (const cx of [66, 342]) {
            bead(cx, 257, 43, '#504742', '#373332', '#211e21');
            bead(cx, 257, 25, '#fff6cd', '#b7b8a1', '#655647');
            bead(cx, 257, 14, '#3b8c74', '#1e635b', '#14453e');
        }
        box(0, 0, 414, 263, 52, grad(0, 265, '#fff9d1', '#fce9ba', '#e2b876', '#a76a46'));
        box(7, 51, 400, 121, 27, grad(51, 121, '#182e31', '#355452', '#689890'));
        box(16, 58, 170, 104, 22, grad(58, 126, '#4d786d', '#a5d2b4'));
        for (const x of [208, 278, 348])
            box(x, 58, 49, 104, 11, grad(58, 100, '#324e50', '#8dafa0'));
        if (day === 1 && !shot)
            people(2, 'order', 99, 172, 106);
        box(0, 161, 414, 89, 28, grad(164, 90, '#3caa8f', '#1d8076', '#09534f'));
        box(0, 161, 414, 13, 7, grad(161, 13, '#fffad8', '#edbc79', '#b77b43'));
        box(3, 240, 409, 22, 11, grad(240, 22, '#ffe6bb', '#bdb294', '#655d51'));
        for (const x of [43, 152]) {
            bead(x, 209, 24, '#dbd6bb', '#b6a17d', '#32534d');
            bead(x, 208, 17, '#fffef4', '#ffefac', '#efa63c');
        }
        box(75, 194, 44, 36, 8, '#224644');
        for (const yy of [199, 208, 217])
            box(78, yy, 37, 4, 2, '#a6c4ad');
        box(48, 8, 107, 37, 9, '#783625');
        box(50, 8, 103, 32, 8, '#ce482c');
        sign('6', 101, 24, 75, 34, '#fff6c5');
        box(194, 46, 9, 179, 5, '#ebbf82');
        box(211, 182, 190, 9, 5, '#f5bf6b');
        sign(zh ? '早  班  车' : 'MORNING', 304, 216, 171, 23, '#f7e9bf');
        box(-12, 94, 20, 40, 9, '#14524b');
        c.globalAlpha = .26;
        line(31, 127, 82, 70, 13, '#fffbe0');
        line(53, 130, 81, 98, 6, '#fffbe0');
        c.restore();
    };
    const stop = (x) => {
        box(x - 9, 111, 18, 254, 9, '#8b613c');
        box(x - 6, 111, 6, 252, 3, '#ffe2a5');
        oval(x, 89, 69, 69, '#763322');
        bead(x, 85, 68, '#fff2c7', '#f8e8bd', '#c39762');
        bead(x, 85, 55, '#ff794c', '#d54b2b', '#9b2816');
        sign('6', x, 84, 78, 87, '#fff6d8');
        box(x - 56, 159, 112, 37, 7, '#8c5739');
        box(x - 56, 155, 112, 37, 7, '#fff0bd');
        sign(zh ? '杏花巷' : 'XINGHUA', x, 174, 100, 25, '#225442');
    };
    const camera = (x, y, s) => {
        c.save();
        c.translate(x, y);
        c.scale(s, s);
        c.rotate(.065);
        oval(0, 47, 108, 15, '#4b2c2266');
        box(-35, -67, 75, 42, 13, '#5e5244');
        box(-68, -58, 25, 17, 6, '#bd3923');
        box(-96, -48, 192, 101, 21, grad(-48, 101, '#e3bc7b', '#ffd797', '#b48552', '#804635'));
        box(-96, -21, 192, 62, 13, grad(-21, 62, '#385c53', '#183b32'));
        box(44, -39, 31, 13, 4, '#24332c');
        bead(-72, -32, 7, '#fff4a9', '#f4321b');
        bead(0, 0, 56, '#fff4cc', '#d4a061', '#793f24');
        bead(0, 0, 45, '#587b78', '#263439', '#161a22');
        bead(0, 0, 31, '#35566b', '#272938', '#141e26');
        oval(-8, -14, 11, 6, '#faffecaa');
        oval(14, 9, 5, 5, '#e0fcff88');
        c.restore();
    };
    const desk = (y) => {
        box(0, y, 960, 130, 0, grad(y, 100, '#ad643e', '#e9a65c', '#c47842', '#95502f'));
        for (let i = 1; i < 5; i++)
            line(0, y + i * 26, 960, y + i * 26, 3, '#8a4e3438');
        line(0, y + 3, 960, y + 3, 5, '#ffdc9877');
    };
    const food = (x, y, s, kind) => {
        c.save();
        c.translate(x, y);
        c.scale(s, s);
        oval(0, 4, 213, 67, '#5b372553');
        claySprite(c, scene.kitchen, 'iron', -233, -100, 466, 186);
        const caught = kind === 'catch', twin = kind === 'eggs' || kind === 'sunrise';
        const dy = caught ? -123 - settle * 56 : -18;
        c.save();
        c.translate(0, dy);
        if (caught)
            c.rotate(-.18);
        claySprite(c, scene.kitchen, twin || caught ? 'wheat' : 'omelette', -186, -61, 372, 122);
        if (twin) {
            for (let i = 0; i < 2; i++) {
                const x = i * 125 - 65;
                oval(x, 3, 79, 27, '#fff4bfd4');
                oval(x, 2, 35, 18, '#b76926');
                c.save();
                c.translate(x, -6);
                c.scale(1, .63);
                bead(0, 0, 34, '#fff78d', '#ffb513', '#e46813');
                oval(-10, -9, 10, 5, '#fff5d7ba');
                c.restore();
            }
        }
        else if (kind === 'snap') {
            for (const i of [1, -1]) {
                c.save();
                c.translate(63 * i, -8 - 13 * settle);
                c.rotate(i * (-.14 - settle * .28));
                box(-61, -28, 122, 72, 9, '#893e19');
                box(-61, -32, 122, 68, 9, grad(-32, 68, '#ffdd6e', '#eb8d26', '#fab441'));
                for (let j = 0; j < 22; j++)
                    oval(-50 + j * 33 % 101, -25 + j * 23 % 55, 4, 2, j % 3 ? '#ffed90' : '#a15620');
                c.restore();
            }
        }
        else if (kind === 'herbs') {
            for (let i = 0; i < 51; i++) {
                const h = i % 3 ? 0 : (55 + 91 * settle) * (i % 13) / 13;
                c.save();
                c.translate(Math.sin(i * 9) * 134, Math.cos(i * 3.6) * 34 - h);
                c.rotate(i * 11);
                box(-7, -4, 16, 10, 3, i % 2 ? '#427923' : '#72a72a');
                box(-7, -4, 15, 4, 3, '#adca41');
                c.restore();
            }
        }
        c.restore();
        if (caught)
            claySprite(c, scene.kitchen, 'blade', 83, -105, 233, 154);
        c.restore();
    };
    const packet = (x, y, s) => {
        c.save();
        c.translate(x, y);
        c.scale(s, s);
        c.rotate(.13);
        box(-84, -64, 161, 154, 19, '#81462b');
        box(-81, -70, 154, 135, 19, '#efa94e');
        box(-89, -30, 179, 141, 12, grad(-30, 141, '#fff1c0', '#efc27c', '#c7884a'));
        line(-80, -23, 73, 20, 5, '#e4ab67');
        bead(0, 40, 30, '#ee7341', '#aa351d');
        sign('6', 0, 40, 45, 42, '#ffedb3');
        c.restore();
    };
    const confetti = () => {
        for (let i = 0; i < 34; i++) {
            c.save();
            c.translate((i * 153 + 10) % 971, 35 + i * 53 % 346 - 100 * (1 - t));
            c.rotate(i * 3.7 + progress);
            if (i % 2 || i % 5 === 0)
                box(-7, -4, 18, 8, 3, ['#f7c246', '#e3482b', '#68c1af'][i % 3]);
            c.restore();
        }
    };
    if (shot) {
        bus(39, 129, .83);
        stop(854);
        const id = shot === 'usual' || shot === 'sunrise' ? 2 : shot === 'snap' || shot === 'eggs' ? 1 : 0;
        people(id, shot === 'herbs' ? 'smell' : 'happy', shot === 'catch' ? 653 : 587, 381, 351, -.06);
        desk(363);
        if (shot === 'usual')
            packet(354, 270, 1.5);
        else
            food(334, 369, 1.34, shot);
        const icon = shot === 'catch' || shot === 'snap' ? '!' : '✦';
        sign(icon, 758, 116, 76, 73, '#ffe9a7');
    }
    else if (day === 1) {
        bus(30, 103, .93);
        stop(866);
        people(1, 'watch', 748, 404, 313, -.16);
        people(0, 'order', 489, 401, 356, .07);
        desk(379);
        camera(485, 347, 1.18);
        packet(828, 368, .73);
    }
    else if (day === 2) {
        bus(571, 89, .96);
        stop(109);
        people(2, 'watch', 440, 394, 375, .055);
        people(1, 'order', 760, 395, 251, -.09);
        desk(371);
        camera(195, 356, 1);
        packet(606, 354, .78);
    }
    else if (day === 3) {
        bus(481, 71, 1.11);
        stop(105);
        people(2, 'smell', 375, 376, 346, -.07);
        people(0, 'watch', 710, 375, 295, .09);
        desk(367);
        food(599, 376, 1.32, signature === 'egg' ? 'eggs' : 'snap');
    }
    else if (day === 4) {
        bus(193, 62, 1.05);
        stop(857);
        people(1, 'happy', 234, 398, 301, -.125);
        people(0, 'happy', 735, 395, 306, .095);
        people(2, 'smell', 493, 414, 340);
        desk(394);
        camera(489, 376, 1.04);
        confetti();
    }
    else if (day === 5) {
        bus(31, 74, .98);
        stop(863);
        people(1, 'order', 575, 383, 362);
        people(0, 'watch', 817, 394, 266, .1);
        desk(365);
        c.save();
        c.translate(220, 271);
        c.rotate(-.16);
        box(-166, -118, 332, 264, 4, '#6337226b');
        box(-167, -129, 331, 264, 4, '#fff2d7');
        box(-151, -113, 300, 198, 5, grad(-113, 198, '#ffda89', '#d57336'));
        people(2, 'order', 0, 84, 192);
        sign(zh ? '师傅，慢点吃。' : 'Take your time.', 0, 111, 276, 23, '#89412c');
        c.restore();
        packet(777, 355, .75);
    }
    else {
        bus(42, 53, 1.06);
        stop(861);
        const mood = pose % 3 === 1 ? 'smell' : pose % 3 === 2 ? 'order' : 'happy';
        people(3, 'happy', 797, 397, 295, .12);
        people(1, mood, 189, 404, 299, -.11);
        people(0, mood, 614, 393, 301, .08);
        people(2, mood, 406, 415, 354, -.025);
        desk(397);
        packet(179, 407, .73);
        camera(784, 392, .84);
        food(485, 420, .78, signature === 'egg' ? 'eggs' : 'snap');
        if (pose % 3 !== 1)
            confetti();
    }
    const vignette = c.createRadialGradient(480, 200, 237, 480, 200, 563);
    vignette.addColorStop(0, '#47231500');
    vignette.addColorStop(1, '#481c155e');
    c.fillStyle = vignette;
    c.fillRect(0, 0, 960, 450);
    if (shot) {
        for (const x of [22, 938])
            for (const y of [21, 429]) {
                line(x, y, x + (x > 480 ? -40 : 40), y, 5, '#fff8da');
                line(x, y, x, y + (y > 225 ? -35 : 35), 5, '#fff8da');
            }
    }
    c.restore();
}
