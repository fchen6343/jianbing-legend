import { servicePlan } from './neighborhood.js';
export const photoPairs = [['eggs', 'catch'], ['snap', 'herbs'], ['usual', 'sunrise']];
export const photoRoll = photoPairs.flat();
export const printFee = 3;
export function readAlbum(raw, p) {
    if (!raw || typeof raw !== 'object')
        return;
    const a = raw, plan = servicePlan(p);
    const picks = photoPairs.map((pair, i) => plan.phase >= 2 * i + 2 && Array.isArray(a.picks) &&
        pair.includes(a.picks[i]) ? a.picks[i] : null);
    const shots = Array.isArray(a.shots) ? photoRoll.filter(s => a.shots.includes(s)) : [];
    const album = { shots, picks };
    if (Array.isArray(a.firstPrints)) {
        const first = shots.filter(s => picks.includes(s) && a.firstPrints.includes(s));
        if (first.length)
            album.firstPrints = first;
    }
    if (plan.phase >= 3 && (a.debut === 'egg' || a.debut === 'crisp'))
        album.debut = a.debut;
    if (plan.phase === 7 && a.encore?.origin === plan.origin && photoRoll.includes(a.encore.shot)) {
        album.encore = { origin: plan.origin, shot: a.encore.shot };
    }
    if (shots.length || picks.some(Boolean) || album.encore || album.debut)
        return album;
}
export function availableShots(p) {
    const plan = servicePlan(p);
    if (plan.done)
        return [];
    return plan.phase === 7 ? photoRoll : photoPairs[plan.phase / 2 - 1] ?? [];
}
export function pickedShot(p, plan = servicePlan(p)) {
    const { phase, origin } = plan;
    return phase === 7 ? (p.album?.encore?.origin === origin ? p.album.encore.shot : undefined) :
        p.album?.picks[phase / 2 - 1] ?? undefined;
}
export function chooseShot(p, shot, save) {
    if (!availableShots(p).includes(shot))
        return false;
    const plan = servicePlan(p), previous = p.album, clear = pickedShot(p, plan) === shot;
    const album = { ...previous, shots: previous?.shots.slice() ?? [], picks: previous?.picks.slice() ?? [null, null, null] };
    delete album.encore;
    if (plan.phase === 7) {
        if (!clear)
            album.encore = { origin: plan.origin, shot };
    }
    else
        album.picks[plan.phase / 2 - 1] = clear ? null : shot;
    p.album = album;
    if (save())
        return true;
    if (previous)
        p.album = previous;
    else
        delete p.album;
    return false;
}
export function routeSpecial(p, day) {
    return day === 3 ? (p.album?.debut ?? p.story.signature) : p.story.signature;
}
export function photoJob(p, plan = servicePlan(p)) {
    const shot = pickedShot(p, plan);
    if (!shot)
        return;
    if (plan.phase === 2)
        return { shot, seat: shot === 'eggs' ? 1 : 2 };
    const seat = plan.total - 1;
    const recipe = { batter: 1, egg: 1, scallion: 1, sweet: 1, crisp: 1 };
    switch (shot) {
        case 'catch': return { shot, seat, look: 0, recipe: { batter: 1 } };
        case 'eggs':
        case 'sunrise':
            recipe.egg = 2;
            break;
        case 'snap':
            recipe.crisp = 2;
            break;
        case 'herbs':
            recipe.cilantro = 1;
            break;
    }
    return { shot, seat, recipe, look: shot === 'usual' || shot === 'sunrise' ? 2 : shot === 'snap' ? 1 : 0 };
}
export function inFrame(c, pan, sweep = false) {
    switch (c.shot) {
        case 'sunrise':
        case 'eggs': return pan.mixedEggsFor(c.id);
        case 'catch': return pan.caughtFor === c.id;
        case 'snap': return pan.snappedFor === c.id && pan.ingredients.crisp === 2;
        case 'herbs': return pan.herbPairFor === c.id;
        case 'usual': return sweep;
        default: return false;
    }
}
export function shotName(shot, zh) {
    const titles = {
        eggs: ['双蛋同摊', 'Twin eggs'], catch: ['回铲接饼', 'Flip catch'], snap: ['双脆咔嚓', 'Snap crisps'],
        herbs: ['双料连撒', 'Herb swipe'], usual: ['老样子', 'His usual'], sunrise: ['双黄太阳', 'Two suns']
    };
    return titles[shot][zh ? 0 : 1];
}
export function shotTip(s, zh, auto = false) {
    if (s === 'catch' && auto)
        return zh ? '开摊前关闭自动翻面' : 'Turn off auto-flip before opening';
    const egg = zh ? '打两颗蛋，再一起摊满' : 'Crack both eggs before spreading';
    switch (s) {
        case 'eggs':
        case 'sunrise': return egg;
        case 'catch': return zh ? '锅边划到饼心，再拉回接住' : 'Swipe in from the rim, then back';
        case 'snap': return zh ? '拖脆片到饼心，再横划' : 'Drag a crisp to the middle, then across';
        case 'herbs': return zh ? '葱花划到香菜，别松手' : 'Swipe from scallions to cilantro';
        case 'usual': return zh ? '饼底划到老李，一笔递出' : 'Swipe from the bottom edge to Mr Li';
    }
}
export function photoLine(phase, guest, zh) {
    const last = guest.regular?.previous;
    if (last && last.outcome !== 'ready')
        return '';
    if (guest.shot)
        return (zh ? '抓拍 · ' : 'Shot · ') + shotName(guest.shot, zh);
    const id = guest.regular?.id;
    if (phase === 1 && id === 'wang')
        return zh ? '给我打包，赶六路！' : 'To go! I need the No. 6!';
    if (phase === 1 && id === 'mei')
        return zh ? '嘘，老李要退休啦。' : 'Psst! Mr Li’s retiring.';
    if (phase === 2 && id === 'li')
        return zh ? '不拍我，拍饼。' : 'Film the food, not me!';
    if (phase === 3 && id === 'li')
        return zh ? '明早带同事来！' : 'I’ll bring the crew!';
    if (phase === 4 && id === 'mei')
        return zh ? '我来按快门！' : 'I’ve got the shutter!';
    if (phase === 5 && id === 'wang')
        return zh ? '洗照片的店我熟！' : 'I’ll get prints made!';
    if (phase === 6 && id === 'li')
        return zh ? '今天我不赶车。' : 'No rush for once.';
    return '';
}
