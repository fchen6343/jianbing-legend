import { claySeam } from './clay.js';
import { charm, patienceMultiplier } from '../systems/progress.js';
import { getLanguage } from '../i18n.js';
const seasonal = [112, 145, 160, 213], prize = [754, 154, 174, 204];
export const placements = {
    warmer: [22, 24, 216, 202], rotor: [282, 24, 216, 202], flipper: [542, 24, 216, 202], swatter: [802, 24, 216, 202],
    pan2: [24, 267, 283, 163], pan3: [733, 267, 283, 163], heavyPlate: [314, 327, 412, 269],
    supplyCart: [44, 447, 225, 202], meteredBrush: [771, 448, 224, 201],
    awning: [66, 16, 908, 125], sign: [311, 153, 418, 156], plant: [130, 366, 186, 167],
    shop: [336, 350, 383, 225], spring: seasonal, dragon: seasonal, autumn: seasonal,
    'spring-reward': prize, 'dragon-reward': prize, 'autumn-reward': prize,
};
const ws = (zh, en) => getLanguage() === 'zh' ? zh : en;
const brass = 'url(#ws-gold)', steel = 'url(#ws-steel)', cherry = 'url(#ws-red)', jade = 'url(#ws-jade)', grain = 'url(#ws-wood)', wsIron = 'url(#ws-iron)';
function finish(id, colors, side = false) {
    return '<linearGradient id="ws-' + id + '" x2="' + (side ? 1 : 0) + '" y2="' + (side ? 0 : 1) + '">' + colors.map((color, i) => '<stop offset="' + i / (colors.length - 1) + '" stop-color="' + color + '"/>').join('') + '</linearGradient>';
}
export function workshopPaints() {
    return '<svg aria-hidden="true" class="ws-paints" width="0" height="0"><defs>' +
        finish('gold', ['#fff2ae', '#f5ba55', '#bb6e2c', '#ffe995', '#a85920']) +
        finish('steel', ['#637678', '#b5cccb', '#fffbec', '#92aaae', '#526063', '#cddfda'], true) +
        finish('red', ['#ffab55', '#e05731', '#b53223', '#74291d']) +
        finish('wood', ['#b96f3d', '#9e542b', '#663017', '#8b431f']) +
        finish('iron', ['#5e7873', '#263c41', '#11262c', '#445451']) +
        finish('jade', ['#93d3a0', '#3c9990', '#246767', '#11494a']) +
        finish('leaf', ['#d0ec72', '#629434', '#1d6236']) +
        finish('silk', ['#ffad4f', '#f44528', '#9b201f'], true) +
        '<radialGradient id="ws-moon" cx=".36" cy=".33" r=".72"><stop stop-color="#fffbd0"/><stop offset=".64" stop-color="#ffdc71"/><stop offset="1" stop-color="#d06c21"/></radialGradient></defs></svg>';
}
const many = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join('');
const stud = (x, y, r = 4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${brass}" stroke-width="2"/>`;
function griddleArt(heavy) {
    return `<path d="M36 81V123Q43 153 149 154Q254 153 264 123V81" fill="${heavy ? cherry : jade}"/>
 <path d="M38 112Q147 160 262 112" stroke="#f6a54a" fill="none" stroke-width="6"/>
 <ellipse cx="150" cy="98" rx="116" ry="40" fill="#532a19"/>
 ${many(9, i => `<path d="M${64 + i * 21} ${111 - Math.abs(i - 4) ** 2 * .7}q-8 22 0 20q13-1 0-20" fill="#ffbb41" stroke="#e06b24" stroke-width="2"/>`)}
 <g fill="${steel}"><path d="M31 64H7V87H32M269 64H293V87H269"/>
 <path d="M23 65V84C26 152 274 152 277 84V65"/></g>
 <ellipse cx="150" cy="66" rx="128" ry="56" fill="${heavy ? brass : steel}"/>
 <ellipse cx="150" cy="65" rx="117" ry="48" fill="${wsIron}" stroke="#332a23"/>
 <path d="M43 65C48 18 214 6 254 59C214 34 96 55 43 65" stroke="none" fill="#f2f8db" opacity=".11"/>
 <path d="M44 78Q68 111 166 108M60 36Q115 13 175 18" fill="none" stroke="#f5e8bb" stroke-opacity=".52" stroke-width="2"/>
 <g transform="translate(150 144)"><rect x="-46" y="-13" width="92" height="25" rx="9" fill="${heavy ? cherry : jade}"/>
 ${stud(-35, 0)}${stud(35, 0)}<circle r="16" fill="${brass}"/><circle r="11" fill="#3c4542" stroke-width="2"/>
 <path d="M-4 -6L4 6" stroke="#fff3bb" stroke-width="4"/></g>`;
}
function machineArt(id) {
    if (['pan2', 'pan3', 'heavyPlate'].includes(id))
        return ['300 167', griddleArt(id === 'heavyPlate')];
    if (id === 'swatter')
        return ['240 185', `
  <g transform="translate(75 68) rotate(33)">
   <path d="M37 -15L83 -6H118V6H83L37 15Z" fill="${steel}"/>
   <path d="M61 -4L112 -2" stroke="#fffcde" stroke-width="3"/>
   <rect x="92" y="-15" width="82" height="30" rx="14" fill="${jade}"/>
   <path d="M111 -8H148" stroke="#bceec1" stroke-width="3"/>
   <rect x="88" y="-16" width="15" height="32" rx="5" fill="${brass}"/>
   <circle cx="159" r="7" fill="#39281e" stroke="#f1bd67" stroke-width="3"/>
   <rect x="42" y="-17" width="26" height="34" rx="9" fill="${brass}"/>
   <rect x="-55" y="-46" width="112" height="96" rx="23" fill="#883224"/>
   <rect x="-56" y="-50" width="112" height="96" rx="23" fill="${cherry}"/>
   <rect x="-45" y="-39" width="90" height="74" rx="13" fill="#672e21" stroke="#ffbd63" stroke-width="3"/>
   <g stroke="#ec7545" stroke-width="4">
    ${many(6, i => `<path d="M${i * 13 - 32.5} -37V33"/>`)}
    ${many(5, i => `<path d="M-43 ${i * 12 - 26}H43"/>`)}
   </g>
   <path d="M-49 -26Q-48 -45 -29 -45H19" stroke="#ffdf99" stroke-width="4"/>
   ${stud(60, 0, 4)}
  </g>`];
    if (id === 'warmer')
        return ['240 180', `
  <rect x="31" y="131" width="178" height="28" rx="10" fill="${wsIron}"/>
  <rect x="18" y="105" width="204" height="44" rx="13" fill="${cherry}"/>
  <rect x="57" y="126" width="125" height="15" rx="7" fill="#572c1e" stroke-width="2"/>
  ${many(7, i => `<rect x="${64 + i * 16}" y="129" width="14" height="8" rx="3" fill="#ffdc73" stroke="none"/>`)}
  ${stud(38, 131, 7)}${stud(202, 131, 7)}
  <ellipse cx="120" cy="106" rx="107" ry="22" fill="${brass}"/>
  <path d="M28 103C32 2 208 2 212 103Q120 134 28 103Z" fill="${steel}"/>
  <path d="M53 82Q64 52 95 46" fill="none" stroke="#fffae0" stroke-width="9" opacity=".85"/>
  <path d="M29 95Q120 122 211 95" fill="none" stroke="#5c4130" stroke-width="3"/>
  <ellipse cx="120" cy="33" rx="20" ry="6" fill="${brass}"/>
  <rect x="108" y="13" width="24" height="18" rx="8" fill="${cherry}"/>
  <rect x="100" y="8" width="40" height="13" rx="6" fill="${brass}"/>`];
    if (id === 'rotor')
        return ['240 185', `
  <ellipse cx="117" cy="152" rx="99" ry="22" fill="${jade}"/>
  <ellipse cx="117" cy="145" rx="99" ry="20" fill="${steel}"/>
  <path d="M41 139L46 37H84L76 143Q64 153 41 139Z" fill="${cherry}"/>
  <rect x="51" y="61" width="16" height="64" rx="7" fill="#793922"/>
  ${many(4, i => `<path d="M55 ${74 + i * 12}h8" stroke="#eea45f" stroke-width="3"/>`)}
  <rect x="130" y="44" width="20" height="71" rx="7" fill="${steel}"/>
  <rect x="116" y="47" width="48" height="28" rx="10" fill="${brass}"/>
  <path d="M43 59Q15 34 54 16Q120 3 167 17Q186 20 184 47L163 59Z" fill="${cherry}"/>
  <path d="M61 23L138 20" stroke="#ffcf82" stroke-width="5"/>
  <circle cx="62" cy="43" r="21" fill="${brass}"/>
  <circle cx="62" cy="43" r="12" fill="${jade}"/>
  <path d="M112 39h49" stroke="#632d24" stroke-width="10"/>
  <path d="M115 38h42" stroke="#fff4ab" stroke-width="4"/>
  <g transform="rotate(-10 140 121)">
   <rect x="65" y="112" width="154" height="24" rx="5" fill="${grain}"/>
   <path d="M74 118h136" stroke="#ffc27b" stroke-width="4"/>
   <rect x="123" y="102" width="32" height="24" rx="4" fill="${brass}"/>${stud(139, 115)}
  </g>`];
    if (id === 'flipper')
        return ['240 185', `
  <path d="M135 119h68l21 31v14H90v-15Z" fill="${jade}"/>
  <path d="M101 149h114" stroke="#94cdc2"/><path d="M169 151V79" stroke="#442e26" stroke-width="40"/>
  <path d="M169 149V79" stroke="#ecaa47" stroke-width="30"/>
  <path d="M168 65Q166 22 218 19V42L192 58V89Z" fill="${cherry}"/>
  <g transform="rotate(29 140 78)"><rect x="64" y="58" width="102" height="24" rx="7" fill="${steel}"/></g>
  <circle cx="164" cy="79" r="36" fill="${cherry}"/><circle cx="164" cy="79" r="25" fill="${brass}"/>
  <circle cx="164" cy="79" r="12" fill="${wsIron}"/>${stud(164, 79, 5)}
  <g transform="rotate(27 76 79)">
   <rect x="65" y="8" width="25" height="84" rx="10" fill="${grain}"/>${stud(77, 22)}
   <rect x="62" y="70" width="31" height="22" rx="4" fill="${brass}"/>
   <path d="M65 90L28 113L22 164H134L127 114L89 90Z" fill="${steel}"/>
   ${many(4, i => `<path d="M${48 + i * 20} 118v26" stroke="#495757" stroke-width="7"/>`)}
   <path d="M29 156H127" stroke="#fffad5" stroke-width="4"/>
  </g>`];
    if (id === 'supplyCart')
        return ['230 196', `
  <path d="M46 154L33 37Q30 23 8 25" stroke="#4f3427" stroke-width="20" fill="none"/>
  <path d="M46 154L33 37Q30 23 8 25" stroke="#bfc4aa" stroke-width="10" fill="none"/>
  <rect x="35" y="110" width="178" height="45" rx="9" fill="${jade}"/>
  <rect x="42" y="82" width="13" height="49" fill="${steel}"/>
  <rect x="184" y="82" width="13" height="49" fill="${steel}"/>
  <rect x="25" y="137" width="193" height="19" rx="6" fill="${brass}"/>
  ${[62, 180].map(x => `<circle cx="${x}" cy="159" r="25" fill="${wsIron}"/>${stud(x, 159, 12)}`).join('')}
  <g fill="url(#ws-leaf)">${many(7, i => `<ellipse cx="${54 + i * 13}" cy="46" rx="13" ry="${26 + i % 3 * 6}" transform="rotate(${i * 16 - 42} ${54 + i * 13} 46)"/>`)}</g>
  ${many(3, i => `<ellipse cx="${135 + i * 26}" cy="${48 - i % 2 * 8}" rx="16" ry="23" fill="${brass}"/>`)}
  <path d="M28 56H218L203 112H40Z" fill="${cherry}"/>
  <rect x="22" y="48" width="198" height="19" rx="6" fill="${grain}"/>
  <rect x="93" y="71" width="56" height="33" rx="8" fill="${brass}"/>
  <path d="M112 87h18m-9-9v18" stroke="#913e23" stroke-width="7"/>${stud(53, 84)}${stud(189, 84)}`];
    return ['225 184', `
  <path d="M23 103L45 154Q97 185 160 151L179 102Z" fill="${jade}"/>
  <path d="M41 138Q103 163 163 135" fill="none" stroke="#f5be58" stroke-width="6"/>
  <ellipse cx="101" cy="101" rx="80" ry="29" fill="${brass}"/>
  <ellipse cx="101" cy="102" rx="69" ry="21" fill="#75301e"/>
  <path d="M48 98Q75 85 107 90" fill="none" stroke="#d58241" stroke-width="5"/>
  <g transform="rotate(38 140 76)">
   <rect x="129" y="-6" width="29" height="90" rx="13" fill="${cherry}"/>${stud(143, 8)}
   <path d="M139 23v33" stroke="#ffc673"/>
   <path d="M119 65H167L182 130Q151 124 106 134Z" fill="#f1b964"/>
   ${many(6, i => `<path d="M${122 + i * 9} 94l${(i - 2) * 2} 30" stroke="#a95426" stroke-width="3"/>`)}
   <rect x="112" y="64" width="64" height="29" rx="6" fill="${steel}"/>
   <path d="M108 119Q128 129 146 116T182 119V134Q141 127 105 136Z" fill="#873729"/>
  </g>`];
}
function frontageArt(id) {
    switch (id) {
        case 'awning': return ['900 130', `
   ${many(13, i => {
                const x = i * 68 + 8, top = i * 59 + 66;
                return `<path d="M${top} 9h59L${x + 68} 85v10q-3 26-34 26t-34-26V85Z" fill="${i % 2 ? '#ffe5aa' : cherry}"/>
     <path d="M${x + 7} 84h54" stroke="#72321d" opacity=".6"/><path d="M${x + 7} 91h54" stroke="#ffdf90" opacity=".85"/>`;
            })}
   <rect x="55" y="4" width="790" height="16" rx="8" fill="${grain}"/>`];
        case 'sign': return ['420 150', `
   <path d="M85 2V50M335 2V50" stroke-width="11" stroke="#4f2917"/>
   <rect x="8" y="23" width="404" height="109" rx="20" fill="${grain}" stroke-width="7"/>
   <rect x="19" y="33" width="382" height="86" rx="16" fill="${jade}" stroke="#ffcf72" stroke-width="5"/>
   ${stud(37, 74, 6)}${stud(383, 74, 6)}
   <text x="210" y="93" fill="#fff0bb" stroke="#52321b" stroke-width="2" paint-order="stroke" text-anchor="middle" font-weight="900" font-size="${ws('46', '35')}" font-family="STKaiti,serif">${ws('手作热煎饼', 'Jianbing')}</text>`];
        case 'plant': return ['200 180', `
   <g fill="url(#ws-leaf)">${many(11, i => `<path d="M100 116Q${58 + i * 4} ${62 - (i % 3) * 12} 100 ${12 + i % 4 * 11}Q${140 - i * 3} 57 100 116" transform="rotate(${i * 15 - 75} 100 116)"/>`)}</g>
   ${[48, 101, 147].map((x, i) => `<g transform="translate(${x} ${i === 1 ? 38 : 77})">${many(5, j => `<circle cx="0" cy="-12" r="10" fill="${i === 1 ? '#ff9152' : '#fff0ce'}" transform="rotate(${j * 72})" stroke-width="2"/>`)}${stud(0, 0, 8)}</g>`).join('')}
   <path d="M41 110L54 159Q100 179 146 159L159 110Z" fill="${cherry}"/>
   <path d="M51 144Q101 163 149 144" fill="none" stroke="#ffcd73" stroke-width="6"/>
   <rect x="33" y="102" width="134" height="23" rx="10" fill="${brass}"/>`];
        case 'shop': return ['360 214', `
   <rect x="31" y="53" width="298" height="138" rx="4" fill="${grain}"/>
   <rect x="46" y="87" width="268" height="94" fill="#f6b556"/>
   <path d="M54 142H308M112 83V188M249 83V188" stroke="#75432e" stroke-width="9"/>
   <path d="M132 98H224V187H132Z" fill="${jade}"/>
   <path d="M177 104V184" stroke="#803f1f" stroke-width="5"/>${stud(161, 146)}${stud(193, 146)}
   ${many(9, i => `<path transform="translate(${18 + i * 36} 0)" d="M7 36H37L36 73Q18 94 0 73V58Z" fill="${i % 2 === 0 ? cherry : '#ffe9ba'}"/>`)}
   <path d="M13 60Q45 59 62 18Q180 2 298 18Q315 59 347 60Z" fill="${jade}"/>
   <rect x="127" y="13" width="106" height="42" rx="7" fill="${grain}" stroke="#f5b845"/>
   <path d="M146 35h68" stroke="#ffd879" stroke-width="6"/>
   <rect x="18" y="184" width="324" height="21" rx="6" fill="${brass}"/>`];
        case 'spring': return ['160 210', `
   <path d="M80 3V188" stroke="#854b20" stroke-width="8"/>
   <path d="M74 153L63 194Q82 201 98 194L87 153Z" fill="${brass}"/>
   <rect x="51" y="24" width="58" height="140" rx="8" fill="${brass}"/>
   <ellipse cx="80" cy="94" rx="69" ry="60" fill="url(#ws-silk)"/>
   <ellipse cx="80" cy="94" rx="45" ry="60" fill="none" stroke="#96271a"/>
   <ellipse cx="80" cy="94" rx="16" ry="60" fill="none" stroke="#8b291b"/>
   <path d="M28 76Q36 60 58 51" stroke="#ffe485" fill="none" stroke-width="7"/>
   <rect x="46" y="24" width="68" height="14" rx="6" fill="${brass}"/>
   <rect x="46" y="150" width="68" height="14" rx="6" fill="${brass}"/>`];
        case 'dragon': return ['160 210', `
   <path d="M80 0V180" stroke="#804938" stroke-width="7"/>
   <path d="M81 29Q121 66 152 145Q83 175 10 146Q38 63 81 29Z" fill="url(#ws-leaf)"/>
   <path d="M34 91Q71 132 149 144Q63 118 108 61L56 155" fill="${jade}" stroke="#f4b633" stroke-width="7"/>
   <path d="M72 156L65 190H98L86 156Z" fill="${cherry}"/>${stud(81, 161, 9)}`];
        case 'autumn': return ['160 210', `
   <path d="M80 0V193" stroke="#b8672c" stroke-width="7"/>
   <circle cx="80" cy="98" r="68" fill="url(#ws-moon)"/>
   <g fill="#fff5d1"><ellipse cx="64" cy="76" rx="11" ry="30" transform="rotate(-21 64 76)"/>
   <ellipse cx="93" cy="75" rx="11" ry="32" transform="rotate(18 93 75)"/>
   <ellipse cx="80" cy="108" rx="35" ry="29"/></g>
   <path d="M67 105v3M93 105v3M77 115q3 5 7 0" stroke="#623b25" stroke-width="5" fill="none"/>${stud(80, 171, 8)}`];
        case 'spring-reward': return ['180 205', `
   <path d="M90 0V190" stroke="#853420" stroke-width="6"/>
   <path d="M90 14L174 98L90 182L6 98Z" fill="${cherry}"/>
   <path d="M90 27L161 98L90 169L19 98Z" fill="none" stroke="#ffca55"/>
   <text x="90" y="122" text-anchor="middle" font-size="66" font-weight="900" fill="#ffde70" stroke-width="1">福</text>`];
        case 'dragon-reward': return ['170 194', `
   <path d="M85 0V33" stroke-width="7"/>
   ${many(5, i => `<path d="M85 27Q${20 + 30 * i} 30 ${31 + i * 27} 89l${i * 4 - 9} ${52 + i % 2 * 29}" fill="none" stroke="${['#da4d2a', '#df9f30', '#4c9770', '#366ba8', '#af5583'][i]}" stroke-width="17"/>`)}
   ${stud(85, 32, 17)}`];
        case 'autumn-reward': return ['170 194', `
   ${many(3, i => `<path d="M${36 + i * 49} 0v${i === 1 ? 127 : 63}" stroke="#805722" stroke-width="5"/>
    <path transform="translate(${36 + i * 49},${i === 1 ? 129 : 67}) scale(${i === 1 ? 1.3 : 1})" fill="url(#ws-moon)" d="M0-36L11-12L36-9L17 9L23 33L0 22L-23 33L-17 9L-36-9L-11-12Z"/>`)}`];
        default: return machineArt(id);
    }
}
export function upgradeArt(id) {
    const [size, body] = frontageArt(id);
    return `<svg class="ws-art" aria-hidden="true" focusable="false" viewBox="0 0 ${size}" fill="none" stroke="#492d22" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round">${body}</svg>`;
}
// Use the same street and counter as service. Hardware and decorations stay separate from the wood.
export function paintRoom(canvas, street, room) {
    const c = canvas.getContext('2d'), decor = room === 'shop', seam = Math.round(street.naturalHeight * claySeam);
    const fill = (x, y, w, h, color) => {
        c.fillStyle = color;
        c.fillRect(x, y, w, h);
    };
    const wood = (x, y, w, h) => {
        const g = c.createLinearGradient(x, y, x + (w < h ? w : 0), y + (w < h ? 0 : h));
        for (const [n, s] of ['#6a341e', '#d9904f', '#9b5229', '#884124', '#49271e'].entries())
            g.addColorStop(n / 4, s);
        c.fillStyle = g;
        c.beginPath();
        c.roundRect(x, y, w, h, 5);
        c.fill();
        c.lineWidth = 3;
        c.strokeStyle = '#4b291d';
        c.stroke();
    };
    const bolt = (x, y) => {
        c.fillStyle = '#593322';
        c.beginPath();
        c.arc(x, y, 7, 0, Math.PI * 2);
        c.fill();
        c.fillStyle = '#eab562';
        c.beginPath();
        c.arc(x - 1, y - 2, 5, 0, Math.PI * 2);
        c.fill();
    };
    const floor = decor ? 456 : 168;
    c.save();
    c.filter = 'blur(2px)';
    c.drawImage(street, 0, decor ? 0 : 56, street.naturalWidth, seam - (decor ? 0 : 90), -5, -5, 1050, floor + 10);
    c.restore();
    fill(0, 0, 1040, floor, decor ? '#5e342a49' : '#51291b5c');
    c.drawImage(street, 0, seam, street.naturalWidth, street.naturalHeight - seam, 0, floor, 1040, 680 - floor);
    if (!decor) {
        c.drawImage(street, 0, seam, street.naturalWidth, street.naturalHeight - seam, 0, 248, 1040, 480);
        wood(-5, 214, 1050, 33);
        const shadow = c.createLinearGradient(0, 247, 0, 306);
        shadow.addColorStop(0, '#431a0ed9');
        shadow.addColorStop(1, '#702b0d00');
        fill(0, 247, 1040, 60, shadow);
        for (const x of [21, 343, 700, 1018])
            bolt(x, 228);
        wood(-10, 655, 1060, 34);
    }
    else {
        for (const x of [44, 940]) {
            wood(x, 0, 56, 470);
            for (const y of [112, 411]) {
                wood(x - 4, y, 64, 26);
                bolt(x + 28, y + 13);
            }
        }
        wood(-5, 3, 1050, 50);
        wood(79, 122, 880, 33);
        for (const x of [108, 925])
            bolt(x, 138);
        wood(17, 534, 1006, 64);
        fill(0, 587, 1040, 93, '#402619');
    }
    if (!decor) {
        wood(-6, -10, 1052, 31);
        for (const x of [-8, 1015])
            wood(x, 0, 33, 196);
    }
    const vignette = c.createRadialGradient(520, 345, 113, 520, 341, 648);
    vignette.addColorStop(0, '#ffd17216');
    vignette.addColorStop(.58, '#c57d3812');
    vignette.addColorStop(1, '#32120aa6');
    fill(0, 0, 1040, 680, vignette);
}
export function workshopSlot(item, selected, installed) {
    const [x, y, w, h] = placements[item.id];
    const state = !item.owned ? 'locked' : item.active ? 'active' : 'off';
    const symbol = item.requirement ? (item.reward ? '★' : '<svg width="1em" height="1em" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="4" y="9" width="12" height="9" rx="2" fill="currentColor"/><path d="M6 10V6a4 4 0 0 1 8 0v4"/></svg>') : !item.owned ? '+' : item.active ? '✓' : 'Ⅱ';
    const status = item.requirement || (!item.owned ? '¥' + item.cost : item.active ? ws('已装好', 'Installed') : ws('未启用', 'Off'));
    return `<button type="button" class="ws-slot ${installed ? 'ws-install' : ''}" id="ws-slot-${item.id}" data-slot="${item.id}" data-state="${state}"
  aria-pressed="${selected}" aria-label="${item.name} · ${status}" title="${item.name} · ${status}"
  style="left:${x / 10.4}%;top:${y / 6.8}%;width:${w / 10.4}%;height:${h / 6.8}%">
  ${upgradeArt(item.id)}<span class="ws-tag" aria-hidden="true"><b>${symbol}</b><span class="ws-tag-name">${item.label}</span><span class="ws-preview-label">${ws('预览', 'Preview')}</span></span>
  ${installed ? '<i></i><i></i><i></i><i></i>' : ''}
 </button>`;
}
export function festivalMenu(g) {
    return '<div class="ws-themes" role="group" aria-label="' + ws('节日活动', 'Festivals') + '">' +
        ['spring', 'dragon', 'autumn'].map((f, i) => `<button data-festival="${f}" aria-pressed="${g.profile.festival === f}">${[ws('春节', 'Spring'), ws('端午', 'Dragon Boat'), ws('中秋', 'Mid-Autumn')][i]} <small>${Math.min(6, g.profile.events[f])}/6</small></button>`).join('') + '</div>';
}
export function workshopDetails(g, room, item, justInstalled) {
    const { id, cost, active, owned, requirement, toggle } = item;
    const p = g.profile, decor = room === 'shop', fixed = owned && !toggle;
    const disabled = fixed || !!requirement || (!owned && p.wallet < cost);
    const action = owned ? active ? 'disable' : 'enable' : 'buy';
    const state = owned ? (id === 'shop' ? ws('已开店', 'Open') : active ? ws('已安装', 'Installed') : decor ? ws('已收起', 'Off') : ws('已关闭', 'Off')) : requirement ? ws('待解锁', 'Locked') : ws('升级预览', 'Preview');
    let button = owned ? fixed ? state : active ? decor ? ws('收起装饰', 'Put away') : ws('关闭设备', 'Turn off') : decor ? ws('摆上装饰', 'Display') : ws('开启设备', 'Turn on') :
        (id === 'shop' ? ws('开店', 'Open shop') : decor ? ws('装上', 'Install') : ws('升级', 'Upgrade')) + '  ¥' + cost;
    if (requirement)
        button = requirement;
    const missing = !owned && !requirement && p.wallet < cost;
    const hint = missing ? ws('还差 ¥', 'Need ¥') + (cost - p.wallet) + ws('', ' more') :
        justInstalled ? (id === 'shop' ? ws('小店开张！', 'Shop opened!') : ws('已装好！', 'Installed!')) :
            !owned && !requirement ? ws('买完还剩 ¥', 'After purchase ¥') + (p.wallet - cost) : decor ?
                ws('魅力 ', 'Charm ') + charm(p) + '  ·  ' + ws('耐心 +', 'Patience +') + Math.round((patienceMultiplier(p) - 1) * 100) + '%' :
                id === 'pan2' || id === 'pan3' ? ws('已有 ' + p.panCount + ' 口锅', p.panCount + ' / 3 pans') :
                    active ? ws('下次营业生效', 'Ready for next shift') : ws('随时可重新开启', 'Turn on anytime');
    const dose = id === 'meteredBrush' && owned && active ? `<label class="ws-dose">${ws('刷痕长度', 'Trail')}
   <select id="brush-dose">${[ws('短', 'Short'), ws('标准', 'Regular'), ws('长', 'Long')].map((s, i) => `<option value="${i + 1}" ${p.brushSetting === i + 1 ? 'selected' : ''}>${s}</option>`).join('')}</select></label>` : '';
    const attr = id === 'pan2' || id === 'pan3' ? 'id="buy-pan"' : id === 'rotor' ? 'id="' + (owned ? 'rotor-switch' : 'buy-rotor') + '"' :
        id === 'warmer' ? 'data-action="warmer"' : id === 'flipper' ? 'id="flipper"' : decor ? 'data-item="' + id + '"' : 'data-kitchen="' + id + '"';
    return `<div class="ws-sample">${upgradeArt(id)}</div>
  <div class="ws-info" aria-live="polite" aria-atomic="true"><div class="ws-state">${state}${requirement && !item.reward ? ' · ¥' + cost : ''}</div>
  <h3>${item.name}</h3><p>${item.description}</p></div>
  <div class="ws-actions">${dose}
   ${id === 'rotor' ? '<button class="ws-secondary" data-trial>' + ws('免费试用', 'Free trial') + '</button>' : ''}
   ${decor && !owned ? '<button class="ws-secondary" data-preview aria-controls="ws-slot-' + id + '" aria-pressed="false">' + ws('预览效果', 'Preview') + '</button>' : ''}
   <span class="ws-hint" data-short="${missing}" role="status">${hint}</span>
   <button class="ws-confirm" data-confirm="${action}" data-target="${id}" ${attr} ${disabled ? 'disabled' : ''}>${button}</button>
  </div>`;
}
// The shop and the working stall use the same art. Only installed objects need a canvas image.
const fixtureImages = new Map();
export function drawFixture(c, id, x, y, w, h) {
    const key = getLanguage() + id;
    let image = fixtureImages.get(key);
    if (!image) {
        const defs = workshopPaints().match(/<defs>.*<\/defs>/)[0];
        const svg = upgradeArt(id).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="480" height="300" preserveAspectRatio="none" ').replace('>', () => '>' + defs);
        image = new Image();
        image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
        fixtureImages.set(key, image);
    }
    if (image.complete && image.naturalWidth)
        c.drawImage(image, x, y, w, h);
}
