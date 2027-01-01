import { LineSix } from './render/line-six.js';
import { shotName, printFee } from './systems/route.js';
import { ProfileStore, decorations } from './systems/progress.js';
import { servicePlan, serviceTitle, serviceIntro, canChooseSpecial } from './systems/neighborhood.js';
import { getLanguage, setLanguage, t, initialLanguage, foodLabel } from './i18n.js';
import { warmerCost, equipmentPreparation, tickRotor, rotorWorking, setBrushDose } from './systems/equipment.js';
import { upgradeItems, applyUpgrade } from './systems/upgrades.js';
import { workshopPaints, workshopSlot, workshopDetails, paintRoom, festivalMenu } from './render/workshop.js';
import { Game, Cooking, cookTimes, customerComment, missingBrush } from './systems/game.hot.js';
import { Sound, beatStep, beatWav } from './systems/audio.hot.js';
import { moveTip, stampLevels, stampName } from './systems/receipt.js';
import { rushCall } from './systems/rush.js';
import { FirstPan, FirstTrace, firstPoint, offerFirstPan, PourArc, batterPoint, circleToPour, beginHerbSlide, wantsHerbPair } from './systems/first.js';
import { RushRecord } from './systems/pace.js';
import { bustFrame } from './render/clay.hot.js';
import { panTicketView, onFold, brushContact, carryEgg, rushResultText, canSweep, sweepFold, pullToGuest, inHerbTray } from './ui.hot.js';
import { Scene } from './render/scene.hot.js';
import { StallJournal } from './render/journal.js';
import { closingReport, cookingGoalLine, savedGoal } from './systems/closing.js';
import { regularCard } from './systems/regulars.js';
import { drawPortrait, portraitPoint, portraitPull, portraitTicketFood, phoneHerbHit } from './render/portrait.hot.js';
const portal = globalThis.stallPortal;
const shell = document.querySelector('#game-shell');
const phoneCanvas = document.querySelector('#portrait');
const tall = globalThis.matchMedia?.('(orientation: portrait)');
let portrait = false;
let pendingDiscard = null;
let discardDeadline = 0;
import { FlipReturn, CrispSnap, yolkCrossing, edgeDirection, rimGrab, rimSweep, insideGriddle, trialPoint, nextAction, tutorialAllows, toolEnabled } from './ui.hot.js';
const canvas = document.querySelector('#game');
const languageButton = document.querySelector('#language');
const pauseButton = document.querySelector('#pause');
const soundButton = document.querySelector('#sound');
const help = document.querySelector('#accessible');
const titleKey = document.title, ariaKey = canvas.getAttribute('aria-label'), helpKey = help.textContent;
const scene = new Scene(canvas), sound = new Sound();
scene.finder.onClick = () => sound.shutter();
const firstCanvas = document.querySelector('#first-pan');
const firstScene = new Scene(firstCanvas, scene);
const reducedMotion = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)');
let first = null, firstFinger = null, firstChant = null;
let firstPaint = -Infinity;
let pendingEdge = null;
let pickup = null;
let sweepPan = null;
let circleStart = null, herbSlide = null;
let edgePass = null;
let snap = null;
let rimStart = null;
let flipReturn = null;
let queuedBag = null;
let deliveryPoint = null;
let replayUntil = 0, replayRequest = 0;
let replayStart = 0;
let currentBeat = '';
const beatWords = {
    pour: ['下锅', 'Pour'], spread: ['摊匀', 'Spread'], egg: ['敲蛋', 'Crack'], eggDrop: ['开壳', 'Split'],
    flip: ['翻面', 'Flip'], brush: ['刷酱', 'Brush'], sprinkle: ['撒料', 'Sprinkle'], crisp: ['放脆', 'Crunch'],
    fold: ['收边', 'Fold'], bag: ['装袋', 'Bag'], coin: ['收钱', 'Ching'], slap: ['啪', 'Tap'], error: ['哎呀', 'Oops']
};
const beatLog = [];
function rememberBeat(cue) {
    if (beatLog.length >= 300)
        beatLog.shift();
    beatLog.push(cue);
}
function cookSound(cue) {
    if (cue !== 'error' && cue !== 'slap')
        rememberBeat(cue);
    sound.play(cue);
}
const rushRecords = {
    classic: new RushRecord('classic', () => localStorage),
    tianjin: new RushRecord('tianjin', () => localStorage)
};
let newRushBest = false;
const loading = document.querySelector('#loading');
const saves = new ProfileStore(() => localStorage), profile = saves.profile;
const firstTrace = new FirstTrace(profile, () => localStorage);
let game = new Game(Math.random, profile), dragging = false, eggDragging = false, returnToYolk = false, foldDragging = false, activePointer = null, last = { x: 0, y: 0 }, saved = false;
let savedLanguage = null;
try {
    savedLanguage = localStorage.getItem('jianbing-legend:language');
    sound.muted = localStorage.getItem('jianbing-legend:muted') === 'true';
    sound.musicOn = localStorage.getItem('jianbing-legend:music') !== 'false';
    sound.callsOn = localStorage.getItem('jianbing-legend:calls') !== 'false';
    scene.trayPins = localStorage.getItem('jianbing-legend:tray-pins') !== 'false';
    scene.ringGuide = firstScene.ringGuide = localStorage.getItem('jianbing-legend:ring-guide') !== 'false';
}
catch { }
setLanguage(initialLanguage(savedLanguage, globalThis.navigator?.language || 'zh'));
scene.tutorialDone = profile.tutorial;
let screen = 'home';
let lobbyBackdrop = '';
const element = (id) => document.querySelector('#' + id);
const journal = new StallJournal({
    game: () => game, portraits: scene.neighbors, save: saveProgress, refresh: toolbar,
    go: goal => {
        if (goal.code === 'streak') {
            begin();
            return;
        }
        if (goal.id === 'practice') {
            begin(true);
            return;
        }
        openRoom('equipment');
        if (equipmentDialog.open)
            selectUpgrade(goal.id);
    }
});
const routeBook = new LineSix({ scene, profile, save: saveProgress, refresh: () => streetCard(getLanguage() === 'zh', screen === 'summary'),
    click: cue => { sound.start(); if (cue === 'crisp')
        sound.shutter();
    else
        sound.play(cue); }, download: !portal });
function streetCard(zh, summary) {
    const state = profile.story, card = element('street-card'), choice = element('street-choice');
    card.hidden = screen === 'service' || (summary && (game.tutorial || !!game.rush));
    if (card.hidden) {
        routeBook.update(game, summary, zh, true);
        return;
    }
    element('street-day').textContent = bi('第 ' + profile.days + ' 天', 'Day ' + profile.days);
    const plan = servicePlan(profile);
    element('street-title').textContent = serviceTitle(plan.phase, zh) + ' ' + plan.done + '/' + plan.total;
    const report = summary && !game.soldOut ? bi('未送完的单明天接着做。', 'Finish the rest tomorrow.') : '';
    element('street-intro').textContent = first && screen === 'home' ?
        bi('今天 2 位，送完自动收摊。第一张要蛋、甜面酱和' + foodLabel('crisp', profile.mode === 'tianjin') + '，涂满能赚 ¥13。', '2 guests, then auto-close. Egg, sweet sauce and a crisp. Full spread earns ¥13.') :
        (report || serviceIntro(profile, zh));
    const daily = regularCard(profile, zh, summary ? game.regularDay : profile.days);
    if (!summary && (!first || screen !== 'home') && profile.regulars.last[daily.id]) {
        element('street-intro').textContent = daily.name + ' · ' + daily.line + ' ' + element('street-intro').textContent;
    }
    const stamps = stampLevels.filter(n => n <= profile.recordStreak);
    element('stamps').hidden = screen === 'home' || !stamps.length;
    element('stamps').textContent = stamps.map(n => '★ ' + stampName(n, zh)).join('　');
    choice.hidden = !canChooseSpecial(state);
    for (const signature of ['egg', 'crisp']) {
        const button = element('special-' + signature);
        button.textContent = signature === 'egg' ? bi('双蛋同摊', 'Twin eggs') : bi('双脆咔嚓', 'Snap crisps');
        button.setAttribute('aria-pressed', String(signature === state.signature));
    }
    routeBook.update(game, summary, zh, false);
}
element('street-choice').addEventListener('click', e => {
    const signature = e.target.closest('button')?.dataset.signature;
    if (screen === 'service' || !canChooseSpecial(profile.story))
        return;
    if (signature !== 'egg' && signature !== 'crisp')
        return;
    profile.story.signature = signature;
    saveProgress();
    streetCard(getLanguage() === 'zh', screen === 'summary');
});
function toolbar() {
    const live = screen === 'service';
    saveNotice();
    shell.setAttribute('data-screen', screen);
    portrait = live && !!tall?.matches;
    phoneCanvas.hidden = !portrait;
    canvas.hidden = portrait;
    phoneCanvas.setAttribute('aria-label', t(ariaKey));
    if (!live || game.paused)
        stopReplay();
    element('lobby').hidden = live;
    const home = screen === 'home', summary = screen === 'summary', cn = getLanguage() === 'zh';
    const rushSummary = summary ? game.rush : undefined, record = rushRecords[profile.mode];
    const showFirst = home && offerFirstPan(profile);
    if (showFirst)
        first ?? (first = new FirstPan(profile));
    else {
        stopFirst();
        first = null;
    }
    element('first-serve').hidden = !showFirst;
    shell.setAttribute('data-first', String(showFirst));
    element('pace-recap').hidden = !rushSummary;
    if (rushSummary)
        element('pace-recap').textContent = (game.swept ? bi('一笔出餐 ' + game.swept + ' 次 · ', game.swept + ' one-sweep · ') : '') + rushResultText(game, cn);
    if (showFirst) {
        firstCaption();
        firstPaint = -Infinity;
    }
    const paused = live && game.paused;
    const offerWarmer = summary && game.roster?.firstDay && !profile.warmerOwned && profile.wallet >= warmerCost;
    element('pause-menu').hidden = !paused;
    element('toolbar').hidden = !live || paused;
    element('pause-title').textContent = t('休息一下');
    element('pause-report').textContent = game.rush ? bi('早市快手　' + game.rush.score + ' 分　剩余 ' + Math.ceil(game.time) + ' 秒', 'Rush · ' + game.rush.score + ' pts · ' + Math.ceil(game.time) + 's left') : game.tutorial ? bi('练习不限时，可随时继续', 'Untimed practice') : bi('已出餐 ' + game.served + ' 份　今日收入 ¥' + game.money, game.served + ' served · ¥' + game.money + ' earned');
    const goalNote = paused ? cookingGoalLine(game, cn) : '';
    if (paused && game.roster)
        element('pause-report').textContent += bi(' · 还剩 ' + game.roster.left + ' 位，送完收摊', ' · ' + game.roster.left + ' left until closing');
    if (goalNote)
        element('pause-report').textContent += ' · ' + goalNote;
    element('resume-service').textContent = t('继续营业');
    element('end-day').hidden = !live || !game.paused || game.tutorial || game.ended;
    element('end-day').textContent = game.rush ? bi('退出挑战，不计纪录', 'Quit without saving score') : bi('提前收摊并结算', 'Close early and settle');
    element('pause-settings').hidden = !game.paused;
    element('pause-settings').textContent = bi('设置', 'Settings');
    element('leave-practice').hidden = !game.paused || !game.tutorial;
    element('leave-practice').textContent = bi('退出练习', 'Leave practice');
    const shownDay = summary && !game.tutorial ? Math.max(1, profile.days - 1) : profile.days;
    document.documentElement.lang = cn ? 'zh-CN' : 'en';
    document.title = t(titleKey);
    canvas.setAttribute('aria-label', t(ariaKey));
    help.textContent = t(helpKey);
    element('lobby-day').textContent = rushSummary ? bi('早市快手 · 90 秒', 'Morning rush · 90s') : bi('第 ' + shownDay + ' 天', 'DAY ' + shownDay) + '   ·   ¥' + profile.wallet;
    element('lobby-title').textContent = rushSummary ? (game.closedEarly ? bi('挑战结束', 'Run ended') : record.sessionOnly ? bi('纪录仅本次有效', 'Session best only') : newRushBest ? bi('新纪录！', 'New record!') : bi('早市收摊', 'Time’s up!')) : home ? bi('煎饼摊传奇', 'Jianbing Legend') : summary ? (game.tutorial ? bi('练习完成', 'Practice complete') : bi('今日收摊', 'Stall closed')) : bi('我的摊位', 'My stall');
    const receipt = element('day-receipt'), goal = element('festival-goal');
    receipt.hidden = !summary || game.tutorial;
    goal.hidden = home || live || summary;
    if (summary) {
        element('lobby-summary').textContent = rushSummary ? rushSummary.score + bi(' 分', ' points') + (game.closedEarly ? bi(' · 提前结束，不计纪录', ' · Unranked') : '') : game.tutorial ? bi('手艺练好了，开摊吧！', 'Ready for your first shift!') : bi('今日收入 ¥', 'Earned ¥') + game.money;
        const rating = game.ratings.length ? game.satisfaction + '%' : '—';
        const fields = rushSummary ? [
            [bi('出餐', 'Served'), rushSummary.orders], [bi('做对', 'Correct'), rushSummary.correct],
            [bi('满涂', 'Full spread'), rushSummary.perfect], [bi('最高连单', 'Best chain'), rushSummary.bestChain],
            [record.sessionOnly ? bi('本次最佳', 'Session best') : bi('本机最佳', 'Local best'), record.best || '—'], [bi('菜单', 'Menu'), profile.mode === 'classic' ? bi('普通', 'Classic') : bi('天津', 'Tianjin')],
        ] : [
            [bi('出餐', 'Served'), game.served], [bi('满意度', 'Rating'), rating],
            [bi('做对', 'Correct'), game.cleanServed], [bi('离开', 'Left'), game.lost],
            game.movesEarned ? [bi('满涂 · 手艺', 'Full · Skill'), game.crafted + ' · +¥' + game.crafted] : [bi('满涂', 'Full spread'), game.crafted],
            game.movesEarned ? [bi('新招奖励', 'Move bonus'), '+¥' + game.movesEarned] : [bi('手艺奖励', 'Skill bonus'), '¥' + game.crafted],
            [bi('街坊印章', 'Stamps'), profile.regulars.stamps + (profile.regulars.lastStampDay === game.regularDay ? ' ✓' : '')],
            [bi('试算净利', 'Est. profit'), '¥' + closingReport(game, cn).profit],
        ];
        if (!rushSummary && game.newPhoto)
            fields.push([bi('抓拍 · ', 'Photo · ') + shotName(game.newPhoto, cn), '+¥' + printFee]);
        if (!rushSummary && game.catches)
            fields.push([bi('回铲接饼', 'Flip catches'), game.catches], [bi('其中回铲', 'From catches'), '+¥' + game.catches * moveTip('catch')]);
        receipt.innerHTML = fields.map(([title, value]) => '<div>' + title + '<b>' + value + '</b></div>').join('');
    }
    else {
        element('lobby-summary').textContent = bi(profile.mode === 'classic' ? '普通模式' : '天津模式', profile.mode === 'classic' ? 'Classic recipes' : 'Tianjin recipes') + '   ·   ' + bi(profile.panCount + ' 口煎锅', profile.panCount + ' griddle' + (profile.panCount > 1 ? 's' : ''));
    }
    if (home && first)
        element('lobby-summary').textContent = rushCall(1, cn);
    if (home && record.best) {
        const label = record.sessionOnly ? bi('本次最佳', 'Session best') : bi('早市最佳', 'Morning best');
        element('lobby-summary').textContent = label + ' · ' + record.best + bi(' 分', ' pts');
    }
    if (!goal.hidden) {
        const reward = decorations.find(item => item.id === profile.festival + '-reward');
        const name = cn ? reward.zh : reward.en, count = profile.events[profile.festival];
        goal.textContent = count < 6 ? bi(name + '　正确出餐 ' + count + '/6', name + ' · ' + count + '/6 correct') : bi(name + ' 已解锁', name + ' unlocked');
        if (offerWarmer)
            goal.textContent = bi('保温台能把装袋保温时间从 3 秒延长到 15 秒', 'A warming tray keeps bags hot for 15s, up from 3s.');
        if (screen === 'hub' && profile.recordStreak)
            goal.textContent += bi('　连对纪录 ' + profile.recordStreak, ' · Record ' + profile.recordStreak);
    }
    streetCard(cn, summary);
    journal.update(screen);
    element('rush-start').hidden = !home && !rushSummary;
    element('rush-start').textContent = rushSummary ? bi('再战 90 秒', 'Retry · 90s') : bi('早市快手 · 90 秒', 'Morning rush · 90s');
    const playBeats = summary && !game.tutorial && !!beatLog.length;
    element('beat-actions').hidden = !playBeats;
    element('replay').hidden = !playBeats;
    element('save-beat').hidden = !playBeats || !!portal || !URL.createObjectURL;
    element('save-beat').textContent = bi('保存节拍', 'Save beat');
    element('save-beat').title = bi('仅保存本局的器乐版 WAV 到本机', 'Download this instrumental as a WAV file');
    element('beat-cue').hidden = true;
    replayLabel();
    element('open-day').textContent = rushSummary ? bi('去经营', 'Open stall') : home ? bi('开始营业', 'Open the stall') : bi('第 ' + profile.days + ' 天 · 开摊', 'Open day ' + profile.days);
    element('hub-open').hidden = !home;
    element('hub-open').textContent = bi('摊位经营', 'Manage stall');
    element('learn').hidden = !home;
    element('settings-open').hidden = !home;
    const homeButton = element('home-open'), homeLabel = bi('返回主菜单', 'Return to main menu');
    homeButton.hidden = home || live;
    homeButton.title = homeLabel;
    homeButton.setAttribute('aria-label', homeLabel);
    for (const id of ['equipment-open', 'shop-open', 'mode-open'])
        element(id).hidden = home || !!rushSummary;
    element('equipment-open').setAttribute('data-offer', String(!!offerWarmer));
    element('equipment-open').textContent = offerWarmer ? bi('看保温台 · ¥', 'Warmer · ¥') + warmerCost : bi('设备商店', 'Equipment');
    element('shop-open').textContent = bi('装饰与经营', 'Decor & business');
    element('mode-open').textContent = bi('玩法模式', 'Recipe mode');
    element('learn').textContent = bi('新手练习', 'Practice');
    element('settings-open').textContent = bi('设置', 'Settings');
    element('settings-title').textContent = bi('设置', 'Settings');
    element('settings-close').textContent = bi('返回', 'Back');
    languageButton.textContent = bi('语言　中文 / English', 'Language　English / 中文');
    soundButton.textContent = bi('全部声音　', 'All sound　') + (sound.muted ? bi('关', 'Off') : bi('开', 'On'));
    soundButton.setAttribute('aria-pressed', String(!sound.muted));
    for (const [id, label, on] of [['music', bi('背景音乐', 'Background music'), sound.musicOn], ['calls', bi('摊主叫卖', 'Stall calls'), sound.callsOn],
        ['ring-guide', bi('摊饼圆环', 'Spreading guide'), scene.ringGuide],
        ['tray-pins', bi('料盘缺料标记', 'Tray counts'), scene.trayPins],
        ['ghost-guide', bi('首张虚线引导', 'First pancake trail'), firstTrace.enabled]]) {
        element(id).textContent = label + '　' + (on ? bi('开', 'On') : bi('关', 'Off'));
        element(id).setAttribute('aria-pressed', String(on));
    }
    element('pans').setAttribute('aria-label', bi('煎锅', 'Griddles'));
    pauseButton.textContent = game.paused ? '▶' : 'Ⅱ';
    pauseButton.setAttribute('aria-label', t(game.paused ? '继续营业' : '暂停'));
    renderPanControls();
}
function renderPanControls() {
    const live = screen === 'service' && !game.tutorial && !game.paused && !game.ended;
    const strip = element('pans');
    strip.hidden = !live || game.pans.length < 2;
    if (strip.hidden)
        return;
    if (strip.childElementCount !== game.pans.length) {
        strip.innerHTML = game.pans.map((_, i) => `<button type="button" data-pan="${i}"><span class="pan-head" aria-hidden="true"><canvas width="72" height="72"></canvas><b></b><span></span></span><span class="pan-step" aria-hidden="true"><span></span><span></span></span></button>`).join('');
    }
    for (const ticket of panTicketView(game)) {
        const button = strip.children[ticket.index];
        const pressed = String(ticket.selected);
        if (button.getAttribute('aria-pressed') !== pressed)
            button.setAttribute('aria-pressed', pressed);
        if (button.title === ticket.label && button.dataset.preview === String(ticket.preview))
            continue;
        button.title = ticket.label;
        button.setAttribute('aria-label', ticket.label);
        button.dataset.preview = String(ticket.preview);
        button.dataset.customer = String(ticket.id ?? '');
        button.dataset.hot = String(ticket.heat);
        button.dataset.reroute = String(ticket.reroute);
        const head = button.firstElementChild, face = head.firstElementChild;
        face.hidden = ticket.look === undefined;
        if (ticket.look !== undefined && scene.neighbors.naturalWidth) {
            const c = face.getContext('2d'), f = bustFrame(ticket.look, 'order');
            c.clearRect(0, 0, 72, 72);
            c.drawImage(scene.neighbors, f.x + f.w * .11, f.y + 1, f.w * .78, f.h * .78, 0, 0, 72, 72);
        }
        head.children[1].textContent = (ticket.reroute ? '↻' : '') + '#' + ticket.number;
        head.lastElementChild.textContent = ticket.guest;
        const step = button.lastElementChild;
        step.firstElementChild.textContent = ticket.state;
        step.lastElementChild.textContent = ticket.short;
    }
}
const equipmentDialog = document.querySelector('#equipment-dialog');
let benchGame = null, benchScene = null, benchPaused = false, benchPointer = null, benchLast = { x: 0, y: 0 };
const shopDialog = document.querySelector('#shop-dialog');
function saveNotice() {
    const messages = {
        ok: '',
        restored: bi('已从本机备份恢复进度', 'Progress recovered from a local backup'),
        unavailable: t('浏览器无法保存，进度仅在本次打开期间保留'),
        invalid: bi('存档损坏，已保留原档。本次进度不会保存', 'Save unreadable. Original kept. This session will not save.'),
        newer: bi('存档来自更新版本，已停止写入。请刷新游戏', 'Newer save found. Reload before continuing.'),
        changed: bi('其他窗口已更新存档。请刷新以继续保存', 'Progress changed in another tab. Reload to resume saving.'),
        'no-backup': bi('进度已保存，本机备份空间不足', 'Progress saved. Local backup unavailable.')
    };
    element('save-status').textContent = messages[saves.status];
}
function saveProgress() {
    if (profile.tomorrow && !savedGoal(profile, true))
        delete profile.tomorrow;
    const saved = saves.save();
    saveNotice();
    return saved;
}
function stopGesture(released = false) {
    scene.trayPass.release(game.cooking, scene.clock);
    flipReturn = null;
    scene.returning = null;
    circleStart = null;
    herbSlide = null;
    snap = null;
    edgePass = null;
    pendingEdge = null;
    pickup = null;
    rimStart = null;
    deliveryPoint = null;
    sweepPan = null;
    scene.sweeping = false;
    scene.carrying = false;
    scene.dragging = false;
    dragging = false;
    eggDragging = false;
    returnToYolk = false;
    foldDragging = false;
    const pan = game.cooking;
    pan.releaseFold();
    pan.releaseEgg();
    activePointer = null;
    if (released)
        pan.finishStroke();
    else {
        pan.endStroke();
        queuedBag = null;
    }
}
function begin(tutorial = false, rush = false) {
    if ((screen === 'service' && (!game.tutorial || tutorial)) || portal?.blocked)
        return;
    const carry = screen === 'home' && !tutorial && !rush ? first?.take() : null;
    stopReplay();
    beatLog.length = 0;
    queuedBag = null;
    newRushBest = false;
    const record = rushRecords[profile.mode];
    if (rush)
        record.refresh();
    scene.idleSeconds = 0;
    screen = 'service';
    pendingDiscard = null;
    stopGesture();
    game = rush ? Game.rushHour(profile.mode, record.best, record.trail) : tutorial ? new Game(Math.random, profile, true) : carry ?? Game.openStall(profile);
    game.started = true;
    game.newCustomer();
    saved = false;
    scene.effects = [];
    scene.flipAge = 1;
    scene.toastAge = 0;
    scene.touchAge = 0;
    scene.refillPrevious = 0;
    scene.refillFlash = 0;
    scene.pointer = { x: -100, y: -100 };
    scene.arrivals.clear();
    scene.previousCustomers = [];
    scene.tutorialDone = profile.tutorial && !tutorial;
    firstChant = !tutorial && !rush && offerFirstPan(profile) && !game.flipperActive ? game.cooking : null;
    if (!tutorial && !rush && offerFirstPan(profile))
        firstTrace.transfer(game.cooking);
    else if (!tutorial && !rush)
        firstTrace.retire();
    scene.departures = [];
    previous = performance.now();
    sound.start();
    toolbar();
    if (carry) {
        rememberBeat('pour');
        progressCues();
    }
    if (rush) {
        scene.notify(bi('倒面糊开始 90 秒 · 做对 +100，涂满再加 50', 'Pour to start 90s · Correct +100 · Full +50'));
        scene.toastAge = 5;
    }
    drawService(0);
    portal?.start();
    scene.preparePlate(() => { lobbyBackdrop = ''; });
}
const bi = (zh, en) => getLanguage() === 'zh' ? zh : en;
function firstCaption() {
    if (!first)
        return;
    const p = first.pan;
    const hint = first.ready ? bi('松手开摊！', 'Release to open!') : p.spread ?
        bi('补齐饼边 · ' + Math.floor(p.spread * 100) + '%', 'Fill the gaps · ' + Math.floor(p.spread * 100) + '%') :
        bi('在锅上划一圈，直接开摊', 'Circle the griddle to start');
    element('first-tip').textContent = hint;
    firstCanvas.setAttribute('aria-label', bi('摊开第一张饼，或按回车直接开摊', 'Spread your first pancake, or press Enter to open'));
}
function firstPosition(e) {
    const r = firstCanvas.getBoundingClientRect();
    return firstPoint((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height);
}
function stopFirst() {
    if (firstFinger !== null) {
        first?.release();
        sound.activity(false);
    }
    firstFinger = null;
    firstScene.dragging = false;
}
function moveFirst(e) {
    if (!first || firstFinger !== e.pointerId)
        return;
    const before = first.pan.spread;
    first.move(firstPosition(e));
    if (before !== first.pan.spread)
        firstCaption();
}
firstCanvas.addEventListener('pointerdown', e => {
    if (!first || screen !== 'home' || !e.isPrimary || e.button !== 0 || firstFinger !== null || portal?.blocked)
        return;
    const point = firstPosition(e);
    if (!point || !first.down(point))
        return;
    firstFinger = e.pointerId;
    firstCanvas.setPointerCapture(e.pointerId);
    firstScene.dragging = true;
    sound.start();
    sound.play(first.pan.spread ? 'spread' : 'pour');
});
firstCanvas.addEventListener('pointermove', e => {
    if (firstFinger !== e.pointerId)
        return;
    const samples = e.getCoalescedEvents?.();
    if (samples?.length)
        for (const sample of samples)
            moveFirst(sample);
    else
        moveFirst(e);
});
firstCanvas.addEventListener('pointerup', e => {
    if (!first || firstFinger !== e.pointerId)
        return;
    moveFirst(e);
    stopFirst();
    if (first.ready)
        begin();
    else if (!first.pan.spread)
        element('first-tip').textContent = firstScene.ringGuide ?
            bi('按住亮点，沿圆圈拖动', 'Hold the dot and trace the circle') : bi('沿铁板边缘绕一圈', 'Circle the iron');
});
for (const kind of ['pointercancel', 'lostpointercapture'])
    firstCanvas.addEventListener(kind, e => {
        if (firstFinger === e.pointerId)
            stopFirst();
    });
firstCanvas.addEventListener('keydown', e => {
    if (first && screen === 'home' && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        begin();
    }
});
const modeDialog = document.querySelector('#mode-dialog');
const settings = document.querySelector('#settings-dialog');
function modeOptions() {
    if (replayUntil)
        stopReplay();
    element('mode-title').textContent = bi('玩法模式', 'Recipe mode');
    element('mode-close').textContent = bi('返回', 'Back');
    element('mode-options').innerHTML = ['classic', 'tianjin'].map(m => `<button data-mode="${m}" aria-pressed="${profile.mode === m}">${m === 'classic' ? bi('普通模式 · 全部配料', 'Classic · All ingredients') : bi('天津模式 · 果子、果篦儿与传统小料', 'Tianjin · Youtiao, guobier and traditional toppings')}</button>`).join('');
}
element('mode-open').addEventListener('click', () => { if (screen === 'service')
    return; modeOptions(); modeDialog.showModal(); });
element('mode-options').addEventListener('click', e => { const m = e.target.closest('button')?.dataset.mode; if (screen !== 'service' && (m === 'classic' || m === 'tianjin')) {
    game.switchMode(m);
    saveProgress();
    modeOptions();
    toolbar();
} });
element('mode-close').addEventListener('click', () => modeDialog.close());
element('rush-start').addEventListener('click', () => { if (screen !== 'service')
    begin(false, true); });
function playBeatLabel() {
    const seconds = (sound.ctx?.currentTime ?? 0) - replayStart;
    const step = beatStep(beatLog, seconds);
    if (currentBeat === step)
        return;
    currentBeat = step ?? '';
    const cue = element('beat-cue'), zh = getLanguage() === 'zh';
    cue.hidden = !step;
    if (step)
        cue.textContent = step === 'hook' ? rushCall(1, zh) : beatWords[step][zh ? 0 : 1];
}
function replayLabel() {
    const active = replayUntil > 0;
    if (!active) {
        currentBeat = '';
        element('beat-cue').hidden = true;
    }
    element('replay').setAttribute('aria-pressed', String(active));
    element('replay').textContent = active ? bi('■　停止播放', '■　Stop') : sound.muted ? bi('♪　已静音 · 声音设置', '♪　Muted · Settings') : bi('♪　听听这局', '♪　Play my beat');
}
function stopReplay() {
    replayRequest++;
    sound.hush();
    replayUntil = 0;
    replayLabel();
}
element('replay').addEventListener('click', async () => {
    if (screen !== 'summary' || portal?.blocked)
        return;
    if (sound.muted) {
        settings.showModal();
        return;
    }
    if (replayUntil) {
        stopReplay();
        return;
    }
    const request = ++replayRequest, result = game;
    await sound.start();
    if (request !== replayRequest || screen !== 'summary' || result !== game || sound.muted || document.hidden || portal?.blocked)
        return;
    const duration = sound.replay(beatLog, getLanguage());
    if (duration) {
        replayUntil = performance.now() + duration * 1000;
        replayStart = sound.ctx?.currentTime ?? 0;
        replayLabel();
        playBeatLabel();
    }
    else
        element('replay').textContent = bi('声音未就绪 · 再试一次', 'Audio unavailable · Retry');
});
element('save-beat').addEventListener('click', async () => {
    const button = element('save-beat');
    if (button.disabled || screen !== 'summary' || !beatLog.length || portal)
        return;
    const result = game;
    button.disabled = true;
    try {
        const wave = await beatWav(beatLog.slice());
        if (result !== game || screen !== 'summary')
            return;
        const a = document.createElement('a'), url = URL.createObjectURL(wave);
        a.href = url;
        a.download = bi('我的煎饼节拍', 'Jianbing-beat') + '-' + (game.rush ? game.rush.score + bi('分', 'pts') : game.served + bi('单', 'orders')) + '.wav';
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 30000);
    }
    catch {
        button.textContent = bi('保存失败 · 重试', 'Try saving again');
    }
    finally {
        button.disabled = false;
    }
});
element('settings-open').addEventListener('click', () => settings.showModal());
element('end-day').addEventListener('click', () => { if (screen === 'service' && game.closeDay()) {
    stopGesture();
    toolbar();
} });
element('pause-settings').addEventListener('click', () => { if (game.paused)
    settings.showModal(); });
element('leave-practice').addEventListener('click', () => { if (!game.paused || !game.tutorial)
    return; stopGesture(); game = new Game(Math.random, profile); screen = 'hub'; toolbar(); });
element('settings-close').addEventListener('click', () => settings.close());
element('hub-open').addEventListener('click', () => { screen = 'hub'; toolbar(); });
element('home-open').addEventListener('click', () => { if (game.rush)
    game = new Game(Math.random, profile); screen = 'home'; toolbar(); });
let breakOffered = false;
element('open-day').addEventListener('click', async () => {
    if (portal?.blocked || screen === 'service')
        return;
    if (portal && screen === 'summary' && !game.tutorial && !game.closedEarly && game.money > 0 && !breakOffered) {
        breakOffered = true;
        await portal.betweenDays();
    }
    begin(false);
});
element('retry').addEventListener('click', () => location.reload());
tall?.addEventListener('change', () => { lobbyBackdrop = ''; stopFirst(); queuedBag = null; stopGesture(); toolbar(); if (screen === 'service')
    drawService(0); });
function pauseService(paused) {
    if (screen !== 'service' || game.ended || game.paused === paused)
        return;
    game.paused = paused;
    pendingDiscard = null;
    queuedBag = null;
    stopGesture();
    toolbar();
    if (!paused) {
        previous = performance.now();
        sound.start();
    }
    element(paused ? 'resume-service' : 'pause').focus({ preventScroll: true });
}
element('resume-service').addEventListener('click', () => pauseService(false));
element('pans').addEventListener('click', e => {
    const button = e.target.closest('button');
    if (!button || activePointer !== null)
        return;
    if (game.switchPan(Number(button.dataset.pan))) {
        queuedBag = null;
        stopGesture();
        pendingDiscard = null;
        scene.toastAge = 0;
        scene.touchAge = 0;
        drawService(0);
        renderPanControls();
    }
});
let room = 'equipment';
let selected = 'warmer';
const roomDialog = () => room === 'equipment' ? equipmentDialog : shopDialog;
function resetTrial() {
    benchGame = null;
    benchScene = null;
    benchPaused = false;
    benchPointer = null;
}
function leaveRoom() {
    resetTrial();
    const dialog = roomDialog();
    if (dialog.open)
        dialog.close();
    element(room + '-body').replaceChildren();
    dialog.querySelector('nav')?.remove();
}
function openRoom(next) {
    if (screen === 'service' || !equipmentPreparation(game) || portal?.blocked)
        return;
    if (replayUntil)
        stopReplay();
    stopGesture();
    if (roomDialog().open)
        leaveRoom();
    room = next;
    const list = upgradeItems(game, room);
    selected = (list.find(v => !v.owned && !v.requirement && v.cost <= profile.wallet) ||
        list.filter(v => !v.owned && !v.requirement).sort((a, b) => a.cost - b.cost)[0] || list[0]).id;
    renderRoom();
    roomDialog().showModal();
}
function renderRoom(installed) {
    const isKitchen = room === 'equipment', dialog = roomDialog(), back = element(room + '-close');
    dialog.classList.add('stall-room');
    element(room + '-title').textContent = isKitchen ? bi('厨具升级', 'Equipment') : bi('装饰与经营', 'Decor & business');
    back.setAttribute('aria-label', bi('返回经营中心', 'Back to management'));
    back.innerHTML = '<svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12H4m7-7-7 7 7 7"/></svg>';
    let nav = dialog.querySelector('nav');
    if (!nav) {
        nav = document.createElement('nav');
        back.after(nav);
    }
    nav.innerHTML = `<button data-room="equipment" aria-pressed="${isKitchen}">${bi('厨具升级', 'Equipment')}</button>
  <button data-room="shop" aria-pressed="${!isKitchen}">${bi('装饰与经营', 'Decor')}</button>
  <span class="ws-wallet" aria-label="${bi('钱包', 'Wallet')} ¥${profile.wallet}"><b>¥</b>${profile.wallet}</span>`;
    const items = upgradeItems(game, room);
    if (!items.some(item => item.id === selected))
        selected = items[0].id;
    element(room + '-body').innerHTML = workshopPaints() + `<div class="ws-layout">
  <div class="ws-stage" role="group" aria-label="${bi('点实物查看升级', 'Select an item to see upgrades')}">
   <canvas width="1040" height="680" aria-hidden="true"></canvas>
   ${items.map(v => workshopSlot(v, v.id === selected, v.id === installed)).join('')}
   ${isKitchen ? '' : festivalMenu(game)}
  </div>
  <aside class="ws-note"></aside>
 </div>`;
    paintRoom(dialog.querySelector('.ws-stage canvas'), scene.background, room);
    selectUpgrade(selected, !!installed);
}
function selectUpgrade(id, installed = false) {
    const item = upgradeItems(game, room).find(v => v.id === id);
    if (!item)
        return;
    selected = id;
    const dialog = roomDialog();
    dialog.querySelectorAll('[data-slot]').forEach(slot => {
        slot.setAttribute('aria-pressed', String(slot.dataset.slot === id));
        slot.classList.remove('ws-preview');
    });
    dialog.querySelector('.ws-note').innerHTML = workshopDetails(game, room, item, installed);
    showSaveWarning();
}
function showSaveWarning() {
    if (saves.status === 'ok' || saves.status === 'restored')
        return;
    const hint = roomDialog().querySelector('.ws-hint');
    if (hint) {
        hint.dataset.short = 'true';
        hint.textContent = element('save-status').textContent;
    }
}
function returnToTools() {
    resetTrial();
    renderRoom();
    equipmentDialog.querySelector('[data-trial]')?.focus({ preventScroll: true });
}
function roomClick(e) {
    const btn = e.target.closest('button');
    if (!btn || btn.disabled || !roomDialog().open || !roomDialog().contains(btn) || portal?.blocked || screen === 'service')
        return;
    const d = btn.dataset;
    if (btn.id === room + '-close') {
        leaveRoom();
        toolbar();
        element(room + '-open').focus();
        return;
    }
    if (d.room) {
        if (room !== d.room)
            openRoom(d.room);
        else if (benchGame)
            returnToTools();
        return;
    }
    if (d.slot) {
        selectUpgrade(d.slot);
        return;
    }
    if (d.festival && ['spring', 'dragon', 'autumn'].includes(d.festival)) {
        if (profile.festival === d.festival)
            return;
        profile.festival = d.festival;
        selected = profile.festival;
        saveProgress();
        toolbar();
        renderRoom();
        roomDialog().querySelector('[data-festival="' + d.festival + '"]')?.focus();
        return;
    }
    if (d.preview !== undefined) {
        const slot = roomDialog().querySelector('[data-slot="' + selected + '"]');
        const on = slot.classList.toggle('ws-preview');
        btn.setAttribute('aria-pressed', String(on));
        btn.textContent = on ? bi('结束预览', 'End preview') : bi('预览效果', 'Preview');
        return;
    }
    if (d.trial !== undefined) {
        renderTrial();
        return;
    }
    if (d.return !== undefined) {
        returnToTools();
        return;
    }
    if (d.confirm && d.target === selected) {
        const buy = d.confirm === 'buy';
        if (!applyUpgrade(game, room, selected, d.confirm))
            return;
        saveProgress();
        toolbar();
        sound.start();
        sound.play(buy ? 'coin' : 'fold');
        renderRoom(buy ? selected : undefined);
        const off = buy && roomDialog().querySelector('[data-confirm="disable"]:enabled');
        if (off) {
            off.disabled = true;
            setTimeout(() => { if (off.isConnected)
                off.disabled = false; }, 360);
        }
        roomDialog().querySelector('[data-slot="' + selected + '"]')?.focus({ preventScroll: true });
    }
}
for (const [id, dialog] of [['equipment', equipmentDialog], ['shop', shopDialog]]) {
    element(id + '-open').addEventListener('click', () => openRoom(id));
    dialog.addEventListener('click', roomClick);
    dialog.addEventListener('cancel', e => {
        e.preventDefault();
        if (benchGame)
            returnToTools();
        else {
            leaveRoom();
            toolbar();
            element(room + '-open').focus();
        }
    });
}
equipmentDialog.addEventListener('change', e => {
    const select = e.target;
    if (select.id === 'brush-dose' && selected === 'meteredBrush' && setBrushDose(game, Number(select.value))) {
        saveProgress();
        showSaveWarning();
    }
});
function benchReset() { if (!benchGame)
    return; benchGame.cooking = new Cooking(); benchGame.inventory.stock.batter = 8; benchGame.addFood('batter'); benchPaused = false; benchPointer = null; if (benchScene)
    benchScene.dragging = false; }
function renderTrial() {
    if (!benchGame) {
        benchGame = new Game(() => .5, { ...profile, owned: [...profile.owned], equipped: [...profile.equipped], events: { ...profile.events }, rotorOwned: true, rotorOn: true });
        benchGame.started = true;
        benchReset();
    }
    benchPointer = null;
    benchGame.cooking.endStroke();
    const auto = benchGame.profile.rotorOn;
    if (benchScene) {
        benchScene.dragging = false;
        element('bench-auto').setAttribute('aria-pressed', String(auto));
        element('bench-manual').setAttribute('aria-pressed', String(!auto));
        element('bench-pause').textContent = benchPaused ? bi('继续试用', 'Resume trial') : bi('暂停试用', 'Pause trial');
        updateBenchStatus();
        benchScene.drawWorkshop(benchGame, 0);
        return;
    }
    element('equipment-body').innerHTML = `<div class="ws-trial">
 <button data-return>‹ ${bi('返回厨具', 'Back to tools')}</button>
 <canvas id="equipment-preview" width="1280" height="720" aria-label="${bi('旋转刮板免费试用台', 'Free rotating-spreader trial')}"></canvas>
 <div class="bench-controls" role="group" aria-label="${bi('选择试用方式', 'Choose trial method')}"><button id="bench-auto" aria-pressed="${auto}">${bi('自动试用', 'Try automatic')}</button><button id="bench-manual" aria-pressed="${!auto}">${bi('手动试用', 'Try manual')}</button><button id="bench-pour">${bi('倒面糊重试', 'Pour and retry')}</button><button id="bench-pause">${benchPaused ? bi('继续试用', 'Resume trial') : bi('暂停试用', 'Pause trial')}</button></div><p id="bench-status" role="status"></p></div>`;
    const el = document.querySelector('#equipment-preview');
    benchScene = new Scene(el, scene);
    const point = (e) => { const r = el.getBoundingClientRect(); return trialPoint((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height); };
    el.addEventListener('pointerdown', e => { if (!benchGame || !benchScene || benchPaused || benchGame.profile.rotorOn || benchPointer !== null)
        return; const p = point(e); if (!insideGriddle(p.x, p.y))
        return; benchGame.cooking.endStroke(); benchPointer = e.pointerId; benchLast = p; benchScene.dragging = true; benchScene.pointer = p; el.setPointerCapture(e.pointerId); });
    el.addEventListener('pointermove', e => { if (!benchGame || !benchScene || benchPaused || benchPointer !== e.pointerId)
        return; const p = point(e); benchScene.pointer = p; benchGame.cooking.drag(p.x, p.y, Math.hypot(p.x - benchLast.x, p.y - benchLast.y)); benchLast = p; });
    const release = (e) => { if (benchPointer === null || benchPointer === e.pointerId) {
        benchPointer = null;
        benchGame?.cooking.endStroke();
        if (benchScene)
            benchScene.dragging = false;
    } };
    for (const name of ['pointerup', 'pointercancel', 'lostpointercapture'])
        el.addEventListener(name, release);
    const select = (auto) => { if (!benchGame)
        return; benchGame.profile.rotorOn = auto; benchReset(); renderTrial(); };
    document.querySelector('#bench-auto').addEventListener('click', () => select(true));
    document.querySelector('#bench-manual').addEventListener('click', () => select(false));
    document.querySelector('#bench-pour').addEventListener('click', () => { benchReset(); renderTrial(); });
    document.querySelector('#bench-pause').addEventListener('click', () => { benchPaused = !benchPaused; renderTrial(); });
    updateBenchStatus();
    benchScene.drawWorkshop(benchGame, 0);
    equipmentDialog.querySelector('[data-return]')?.focus({ preventScroll: true });
}
function updateBenchStatus() { if (!benchGame)
    return; const message = benchPaused ? bi('试用已暂停，面糊与设备保持当前位置', 'Trial paused: batter and machine stay in place') : benchGame.cooking.stage === 'egg' ? bi('摊好了！可以换一种方式比较，或倒面糊重试。', 'Batter spread! Compare the other method, or pour again.') : benchGame.profile.rotorOn ? bi('正在自动摊糊，等待刮板绕完一圈', 'Spreading automatically; let the blade complete its circle') : bi('按住试用铁板绕圈摊开面糊', 'Hold and circle the trial griddle to spread the batter'); const status = document.querySelector('#bench-status'); if (status && status.textContent !== message)
    status.textContent = message; }
document.querySelector('#learn').addEventListener('click', () => { if (screen !== 'service')
    begin(true); });
toolbar();
languageButton.addEventListener('click', () => { setLanguage(getLanguage() === 'zh' ? 'en' : 'zh'); toolbar(); try {
    localStorage.setItem('jianbing-legend:language', getLanguage());
}
catch { } });
pauseButton.addEventListener('pointerdown', e => {
    if (e.pointerType === 'touch' && e.isPrimary && e.button === 0) {
        e.preventDefault();
        pauseService(true);
    }
});
pauseButton.addEventListener('click', () => pauseService(true));
let mutedByPlayer = sound.muted;
soundButton.addEventListener('click', () => { mutedByPlayer = !mutedByPlayer; sound.muted = mutedByPlayer; if (!sound.muted)
    sound.start(); toolbar(); try {
    localStorage.setItem('jianbing-legend:muted', String(sound.muted));
}
catch { } });
element('ghost-guide').addEventListener('click', () => {
    firstTrace.setEnabled(!firstTrace.enabled);
    toolbar();
});
for (const id of ['music', 'calls', 'ring-guide', 'tray-pins'])
    element(id).addEventListener('click', () => {
        let on;
        if (id === 'music')
            on = sound.musicOn = !sound.musicOn;
        else if (id === 'calls')
            on = sound.callsOn = !sound.callsOn;
        else if (id === 'tray-pins')
            on = scene.trayPins = !scene.trayPins;
        else
            on = firstScene.ringGuide = scene.ringGuide = !scene.ringGuide;
        try {
            localStorage.setItem('jianbing-legend:' + id, String(on));
        }
        catch { }
        toolbar();
    });
function trayPointer(e) {
    const surface = portrait ? phoneCanvas : canvas, r = surface.getBoundingClientRect();
    return { x: (e.clientX - r.left) * surface.width / r.width, y: (e.clientY - r.top) * surface.height / r.height, phone: portrait };
}
function position(e, pull = false) {
    const r = (portrait ? phoneCanvas : canvas).getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    return portrait ? (pull ? portraitPull : portraitPoint)(game, x * 720, y * 1360) : { x: x * 1280, y: y * 720 };
}
function pointerHit(p, e) {
    if (portrait && e) {
        const r = phoneCanvas.getBoundingClientRect();
        const id = portraitTicketFood(game, (e.clientX - r.left) * 720 / r.width, (e.clientY - r.top) * 1360 / r.height);
        if (id)
            return 'order:' + id;
    }
    return [...scene.hits].reverse().find(h => p.x >= h.x && p.x < h.x + h.w && p.y >= h.y && p.y < h.y + h.h)?.id;
}
function capture(e) {
    activePointer = e.pointerId;
    e.currentTarget.setPointerCapture(e.pointerId);
}
function hint(message, seconds = 1.15, effect = '') {
    game.message = message;
    scene.notify(message, effect, game);
    scene.toastAge = seconds;
}
function serveTicket(oneStroke = false, drop = deliveryPoint) {
    if (game.cooking.stage !== 'bagged' || !game.target || game.ended || game.paused)
        return;
    if (!game.tutorial && !game.rush)
        firstTrace.retire();
    const servedPan = game.cooking, opening = firstChant === servedPan;
    const accepted = game.serve(oneStroke), r = game.reaction;
    if (opening)
        firstChant = null;
    if (!r)
        return;
    if (r.receipt.photo)
        scene.finder.expose(servedPan, r.customer, scene.clock);
    scene.passToGuest(game, servedPan, portrait, drop);
    const win = game.rush ? r.points > 0 : accepted;
    if (r.shout)
        sound.callout(opening ? bi('三开饭！', 'Dig in!') : r.shout, getLanguage());
    else if (r.taste.doneness !== 'ready')
        sound.speakReview(customerComment(r.customer, r.actual, r.taste), getLanguage());
    cookSound(win ? 'coin' : 'error');
    if (win && !game.tutorial && r.taste.doneness === 'ready')
        sound.reward('serve', game.streak);
    if (win && game.tutorial) {
        game.ended = true;
        scene.tutorialDone = true;
    }
    if (!game.rush && !game.soldOut)
        saveProgress();
    scene.notify(game.message, win && !game.rush ? 'serve' : '', game);
    scene.toastAge = 0;
    scene.touchAge = 0;
    if (game.soldOut) {
        finishCounter();
        return;
    }
    if (game.ended) {
        settle();
        if (win && game.tutorial)
            sound.reward('serve');
    }
    else {
        drawService(0);
        renderPanControls();
    }
}
function turnPancake() {
    const pan = game.cooking;
    if (!pan.flip(game.requiredEggs, game.tutorial)) {
        hint(pan.stage === 'egg' && pan.eggSpread >= 1 && game.needsEgg ? '至少还要一颗蛋，按订单补齐再翻面' : nextAction(game).detail);
        sound.play('error');
        return;
    }
    cookSound('flip');
    if (pan === firstChant) {
        sound.callout(bi('二翻！', 'Flip!'), getLanguage(), false);
        hint(bi('二翻！拿甜酱刷匀', 'Flip! Spread the sweet sauce'), 1.35, 'flip');
    }
    else if (flipReturn)
        scene.toastAge = scene.touchAge = 0;
    else
        hint(nextAction(game).detail, .65, 'flip');
}
function packPancake() {
    if (!toolEnabled(game, 'bag') || !game.cooking.bag())
        return false;
    cookSound('bag');
    hint('装袋完成，点击顾客交餐', .8, 'bag');
    drawService(0);
    return true;
}
function checkQueuedBag() {
    const order = queuedBag;
    if (!order)
        return;
    const { pan, guest, sweep } = order;
    if (pan !== game.cooking || pan.stage !== 'folded' || game.ended || game.paused || guest && guest !== game.target?.id) {
        queuedBag = null;
        return;
    }
    if ((guest || sweep) && pan.doneness === 'raw')
        return;
    if (!packPancake())
        return;
    queuedBag = null;
    if (guest)
        serveTicket(sweep, order.drop);
}
function pressingFold() {
    return edgePass?.fromFold && edgePass.pan === game.cooking && edgePass.guest === game.target?.id &&
        game.canPressFold && onFold(scene.pointer) ? edgePass : undefined;
}
function bagPress(e) {
    const pan = game.cooking;
    queuedBag = null;
    if (e && canSweep(game)) {
        pickup = 'wrap';
        sweepPan = pan;
        capture(e);
        hint(bi('沿饼底向上划，一口气递给客人', 'Swipe up through the pancake to your guest'), 1.35);
        return;
    }
    const brownFirst = sweepPan === pan && pan.doneness === 'raw';
    if (pan.stage !== 'bagged' && (brownFirst || !packPancake())) {
        if (pan.stage !== 'folded') {
            hint('先把饼折好再装袋');
            return;
        }
        if (game.protectRaw && pan.heat < cookTimes.ready - 1 && sweepPan !== pan) {
            hint(bi('再烙 ' + Math.ceil(cookTimes.ready - pan.heat) + ' 秒就能装袋', 'Cook ' + Math.ceil(cookTimes.ready - pan.heat) + 's longer'));
            return;
        }
        queuedBag = { pan, sweep: sweepPan === pan };
        const wait = pan.secondsUntilReady();
        if (sweepPan === pan && wait > .35)
            hint(bi('拖到客人，熟了自动递出', 'Drop on a guest to serve when cooked'), wait);
        else
            hint(bi('纸袋就位，马上装好', 'Bag ready · Packing soon'), .6);
    }
    pickup = 'bag';
    if (e)
        capture(e);
}
function openShell(p) {
    const pan = game.cooking, held = pan.heldEgg;
    if (!held)
        return false;
    const intact = held.phase === 'held';
    if (!tutorialAllows(game, intact ? 'egg:crack' : 'egg:open') || !pan.beginEgg(p.x, p.y))
        return false;
    if (intact) {
        scene.crackEgg(pan);
        cookSound('egg');
    }
    hint('按住蛋壳，向左或右拉开', .85);
    eggDragging = true;
    return true;
}
function startStroke(p) {
    const pan = game.cooking;
    pan.finishStroke();
    pan.beginBrush(p.x, p.y);
    dragging = true;
}
function onPress(e) {
    if (e.button !== 0 || portal?.blocked || !e.isPrimary || activePointer !== null)
        return;
    if (screen !== 'service' || !game.started || game.ended || game.paused)
        return;
    const p = position(e), pan = game.cooking;
    last = p;
    scene.pointer = p;
    scene.idleSeconds = 0;
    let id = pointerHit(p, e);
    if (id?.startsWith('order:') && game.foldOmissions.includes(id.slice(6)))
        id = 'food:' + id.slice(6);
    if (id !== 'discard')
        pendingDiscard = null;
    if (id === 'skip' && game.tutorial) {
        begin(false);
        return;
    }
    sound.start();
    if (pan.heldEgg && (insideGriddle(p.x, p.y) || pan.heldEgg.phase === 'cracked' && Math.abs(p.x - pan.heldEgg.x) <= 85 && Math.abs(p.y - (pan.heldEgg.y - 20)) <= 65)) {
        if (openShell(p))
            capture(e);
        else
            hint(pan.heldEgg.phase === 'held' ? '点饼面中央敲蛋，边缘容易滑落' : '按住蛋壳，向左或右拉开');
        return;
    }
    if (id === 'fold:edge' && tutorialAllows(game, id)) {
        if (canSweep(game))
            edgePass = { pan, guest: game.target.id };
        if (pan.stage === 'flipped' && pan.activeSauce) {
            pendingEdge = p;
            capture(e);
        }
        else if (pan.beginFold(p.x, p.y)) {
            foldDragging = true;
            capture(e);
        }
        else
            hint('按住饼的下沿，向上拖拢');
        return;
    }
    if (!id && onFold(p) && game.canCarryFold) {
        edgePass = { pan, guest: game.target.id, fromFold: true };
        capture(e);
        scene.toastAge = scene.touchAge = 0;
        if (!game.canPressFold && !queuedBag)
            hint(bi('往上拖给客人', 'Drag up to the guest'), .65);
        return;
    }
    if (pan.stage === 'bagged' && Math.abs(p.x - 640) < 108 && p.y >= 416 && p.y < 602) {
        pickup = 'bag';
        capture(e);
        return;
    }
    if (!id && rimGrab(p) && toolEnabled(game, 'flip') && tutorialAllows(game, 'flip')) {
        pickup = 'flip';
        rimStart = p;
        scene.setBlade(pan, p.x);
        capture(e);
        return;
    }
    if (!id) {
        const ironTouch = Math.hypot((p.x - 640) / 205, (p.y - 505) / 94) <= 1.17;
        if (ironTouch && circleToPour(game)) {
            circleStart = new PourArc(game, p);
            capture(e);
            return;
        }
        if (pan.stage === 'empty' && insideGriddle(p.x, p.y)) {
            if (!game.inventory.stock.batter) {
                hint(nextAction(game).detail);
                return;
            }
            hint(bi('先拖面糊壶到锅里，再绕一圈', 'Drag the batter jug onto the griddle, then circle'), 1.2);
            return;
        }
        if (!pan.heldEgg && (insideGriddle(p.x, p.y) || pan.stage === 'batter' && ironTouch) && toolEnabled(game, 'scrape') && tutorialAllows(game, 'scrape')) {
            startStroke(p);
            capture(e);
        }
        return;
    }
    if (id.startsWith('order:') || id === 'food:sweet' || id === 'food:chili') {
        const food = id.split(':')[1], ticket = id.startsWith('order:');
        scene.touchFocus = id;
        scene.touchAge = 1.3;
        if (ticket && game.liftExtra(food)) {
            hint(game.rush ? bi('已夹走一份', 'Extra portion removed') : bi('夹走一份 · 不退回食材盘', 'Removed · Used stock stays spent'), .85);
            sound.play('sprinkle');
            drawService(0);
            return;
        }
        if ((food === 'sweet' || food === 'chili') && (ticket ? pan.selectSauce(food) : game.reloadSauce(food))) {
            hint(food === 'sweet' ? bi('换回甜酱刷 · 不加量', 'Sweet brush · No extra portion') : bi('换回辣酱刷 · 不加量', 'Chili brush · No extra portion'), .8);
            pickup = 'spread';
            capture(e);
            return;
        }
        if (ticket)
            return;
    }
    if (!tutorialAllows(game, id) && !(id === 'bag' && pan.stage === 'folded')) {
        hint('请先完成箭头指向的步骤');
        return;
    }
    if (id.startsWith('food:')) {
        const food = id.slice(5), before = game.inventory.stock[food], held = pan.heldEgg;
        const link = beginHerbSlide(game, food);
        if (link?.redirect) {
            if (!pan.ingredients.scallion && game.inventory.stock.scallion) {
                herbSlide = link;
                capture(e);
                hint(bi('这单不要香菜，滑到葱花', 'No cilantro. Slide to scallions'), .92);
            }
            else
                hint(bi('这单不要香菜', 'No cilantro on this one'), .9);
            return;
        }
        const topUp = game.foldOmissions.includes(food);
        const startingClock = !!game.rush && !game.rushLive;
        const message = game.addFood(food);
        if (startingClock && game.rushLive)
            previous = performance.now();
        const success = food === 'egg' ? held !== pan.heldEgg : game.inventory.stock[food] < before;
        if (!success) {
            hint(message);
            sound.play('error');
            return;
        }
        if (topUp)
            queuedBag = null;
        const toFold = game.guidedOrder && canSweep(game) && pan.sauce === 1;
        const response = toFold ? nextAction(game).detail : topUp ? bi('展开补上啦！', 'Added to the open pancake!') : message;
        hint(response, toFold ? 1.15 : game.rush ? .38 : .62, food === 'egg' ? '' : id);
        if (food === 'egg' && pan.heldEgg) {
            pickup = 'egg';
            last = position(e, true);
        }
        if (food !== 'egg') {
            const liquid = food === 'batter' || food === 'sweet' || food === 'chili';
            cookSound(food === 'crisp' ? 'crisp' : liquid ? 'pour' : 'sprinkle');
            if (liquid)
                pickup = 'spread';
        }
        herbSlide = link;
        if (food === 'crisp')
            snap = CrispSnap.start(game);
        const lifted = scene.takeFromTray(game, food, trayPointer(e));
        if (pickup || herbSlide || snap || lifted)
            capture(e);
        drawService(0);
        return;
    }
    if (id.startsWith('customer:')) {
        const oldPan = game.activePan, selected = Number(id.slice(9));
        if (!game.selectCustomer(selected))
            return;
        if (oldPan !== game.activePan) {
            queuedBag = null;
            scene.toastAge = 0;
            scene.touchAge = 0;
            drawService(0);
            renderPanControls();
            return;
        }
        if (pan.stage === 'bagged')
            serveTicket();
        else if (queuedBag?.pan === pan) {
            if (queuedBag.guest && queuedBag.guest !== selected)
                queuedBag = null;
            else
                queuedBag.guest = selected;
        }
        else
            hint('已接单，请看铁板上方的完整订单');
        return;
    }
    if (id === 'flip') {
        turnPancake();
        return;
    }
    if (id === 'bag') {
        bagPress(e);
        return;
    }
    if (id === 'boss') {
        if (game.rush)
            return;
        const success = game.inventory.request();
        hint(success ? (game.inventory.refillSeconds === 3 ? bi('老板：推车来了，三秒补齐！', 'Supply cart coming. Three seconds!') : '老板：来了来了，五秒补齐！') : '老板：库存还满着，或正在路上！');
        sound.play(success ? 'fold' : 'error');
    }
    else if (id === 'fold') {
        queuedBag = null;
        const undo = ['folding', 'folded'].includes(pan.stage), success = undo ? pan.undoFold() : pan.fold();
        hint(success ? (undo ? '已展开，可以重新折饼' : '按住饼的下沿，向上拖拢') : nextAction(game).detail);
        if (!success)
            sound.play('error');
    }
    else if (id === 'discard') {
        if (pan.stage === 'empty') {
            hint('这口锅还空着');
            return;
        }
        if (pendingDiscard !== pan || performance.now() > discardDeadline) {
            pendingDiscard = pan;
            discardDeadline = performance.now() + 2000;
            hint('再点一次丢弃这张饼', 2);
            return;
        }
        pendingDiscard = null;
        queuedBag = null;
        stopGesture();
        if (game.discard())
            hint(game.rush ? bi('重做这一单，计时继续', 'Same ticket · Clock still running') : '清空铁板，已用食材不会退回');
    }
    else if (id === 'slap') {
        if (game.slap()) {
            sound.play('slap');
            hint(game.message);
        }
    }
    else if (id === 'scrape') {
        hint(nextAction(game).detail);
        if (toolEnabled(game, 'scrape') && (pan.stage === 'batter' || (pan.stage === 'egg' && pan.eggLayers.length) || pan.activeSauce)) {
            pickup = 'spread';
            capture(e);
        }
    }
    drawService(0);
}
const finishes = new WeakMap();
function progressCues() {
    const pan = game.cooking;
    if (pan.stage === 'empty')
        return;
    let prior = finishes.get(pan);
    if (!prior) {
        prior = { batter: false, eggs: 0, sauce: false };
        finishes.set(pan, prior);
    }
    if (pan.spread === 1 && !prior.batter) {
        prior.batter = true;
        cookSound('spread');
        sound.reward('batter');
        scene.toastAge = 0;
        scene.touchAge = 0;
        if (pan === firstChant) {
            sound.callout(bi('一摊！', 'Spread!'), getLanguage(), false);
            hint(bi('一摊！点鸡蛋，在饼上敲开', 'Spread! Pick an egg and crack it on the pancake'), 1.6);
        }
    }
    if (pan.eggSpread === 1 && pan.eggLayers.length > prior.eggs) {
        prior.eggs = pan.eggLayers.length;
        cookSound('spread');
        if (!game.needsEgg) {
            sound.reward('egg');
            if (wantsHerbPair(game))
                hint(bi('摊蛋 100% · 从葱花划到香菜', 'Egg 100% · Swipe across both herbs'), .84);
            else if (game.achievedMove === 'eggs' || game.houseTrick === 'egg')
                hint(bi('摊蛋 100% · 双蛋同摊！', 'Egg 100% · Twin eggs!'), .84);
            else if (nextAction(game).key === '撒上小料')
                hint(bi('摊蛋 100% · 趁热撒小料', 'Egg 100% · Sprinkle the herbs'), .65);
            else
                hint(bi('摊蛋 100% · 可以翻面', 'Egg 100% · Ready to flip'), .65);
        }
    }
    if (pan.sauce === 1 && !prior.sauce && !missingBrush(pan) && (!game.target?.recipe.chili || pan.ingredients.chili) && (!game.target?.recipe.sweet || pan.ingredients.sweet)) {
        prior.sauce = true;
        cookSound('brush');
        sound.reward('sauce');
        const next = nextAction(game);
        hint(next.key === '双脆咔嚓' ? bi('刷酱 100% · ', 'Sauce 100% · ') + next.detail : bi('刷酱 100% · 涂匀了！', 'Sauce 100% · Even coat!'), .63);
    }
}
function hitNextHerb(e, point, id) {
    if (!portrait)
        return inHerbTray(id, point.x, point.y);
    const r = phoneCanvas.getBoundingClientRect();
    return phoneHerbHit(game, id, (e.clientX - r.left) * 720 / r.width, (e.clientY - r.top) * 1360 / r.height);
}
function updateDelivery(e) {
    const surface = portrait ? phoneCanvas : canvas, r = surface.getBoundingClientRect();
    deliveryPoint = { x: (e.clientX - r.left) * surface.width / r.width, y: (e.clientY - r.top) * surface.height / r.height,
        over: pointerHit(position(e), e) === 'customer:' + game.target?.id };
}
function moveGesture(e) {
    if (portal?.blocked || screen !== 'service' || game.paused)
        return;
    if (activePointer !== null && activePointer !== e.pointerId)
        return;
    const p = position(e, !!edgePass || pickup === 'wrap' || pickup === 'egg' || !!snap), pan = game.cooking, canCook = game.started && !game.ended;
    scene.pointer = p;
    if (canCook && activePointer === e.pointerId) {
        if (scene.trayPass.moving)
            scene.trayPass.move(pan, trayPointer(e), p);
        if (circleStart) {
            if (circleStart.advance(game, p)) {
                circleStart = null;
                dragging = true;
                cookSound('pour');
                hint(bi('顺着圈继续摊', 'Keep circling'), .48, 'food:batter');
            }
            last = p;
            return;
        }
        if (snap) {
            if (snap.advance(game, p)) {
                scene.trayPass.release(pan, scene.clock);
                snap = null;
                scene.crunch(pan, p.x);
                cookSound('crisp');
                hint(game.houseTrick ? bi('咔嚓！招牌做对多赚 ¥1', 'Snap! +¥1 on a correct special') : bi('咔嚓！两份放齐了', 'Snap! Both crisps in'), .78, 'food:crisp');
                drawService(0);
            }
            last = p;
            return;
        }
        if (herbSlide && hitNextHerb(e, p, herbSlide.other)) {
            const link = herbSlide;
            herbSlide = null;
            if (link.finish()) {
                cookSound('sprinkle');
                const reward = game.achievedMove === 'herbs';
                hint(link.redirect ? bi('只撒葱花，正合适！', 'Just scallions!') : reward ? bi('双料连撒！做对多拿 ¥1', 'Herb swipe! +¥1 if served right') : bi('葱花香菜，一划撒齐！', 'Two herbs in one swipe!'), .94, 'food:' + link.other);
                scene.takeFromTray(game, link.other);
                drawService(0);
            }
        }
        if (pickup === 'wrap' && sweepPan === pan) {
            if (sweepFold(pan, last, p)) {
                cookSound('fold');
                pickup = null;
                bagPress();
            }
        }
        if (pickup === 'bag')
            updateDelivery(e);
        if (pendingEdge) {
            const direction = edgeDirection(pendingEdge, p);
            if (direction === 'pending')
                return;
            const start = pendingEdge;
            pendingEdge = null;
            if (direction === 'fold')
                foldDragging = pan.beginFold(start.x, start.y);
            else {
                edgePass = null;
                startStroke({ x: start.x, y: Math.min(570, start.y) });
            }
        }
        if (pickup === 'flip' && rimStart && rimSweep(rimStart, p)) {
            flipReturn = FlipReturn.start(game, rimStart, p);
            pickup = null;
            rimStart = null;
            turnPancake();
        }
        else if (pickup === 'spread' && insideGriddle(p.x, p.y)) {
            pickup = null;
            startStroke(p);
        }
        else if (pickup === 'egg') {
            if (!carryEgg(pan, last, p, openShell))
                pickup = null;
        }
        if (flipReturn) {
            if (flipReturn.advance(game, p)) {
                scene.catchLanded(pan, flipReturn.side);
                sound.catchPan();
                hint(bi('接住了！做对这张多赚 ¥2', 'Caught! Serve it right for +¥2'), .95);
            }
            if (!flipReturn.live(game))
                flipReturn = null;
        }
    }
    if (foldDragging && canCook && (edgePass ? pullToGuest(pan, last, p) : pan.pullFold(p.x, p.y))) {
        foldDragging = false;
        cookSound('fold');
        hint(edgePass ? bi('继续拖到客人，松手递出', 'Keep dragging to your guest') : nextAction(game).detail, .6);
        drawService(0);
    }
    if (edgePass?.pan === pan && pan.stage === 'folded' && edgePass.guest === game.target?.id) {
        updateDelivery(e);
    }
    if (eggDragging && canCook) {
        const eggPull = p.x - (pan.eggGrabX ?? p.x);
        if (pan.pullEgg(p.x, p.y, game.inventory)) {
            pickup = null;
            eggDragging = false;
            returnToYolk = true;
            scene.dropEgg(pan, eggPull);
            if ((game.openingMove === 'eggs' || game.target?.special === 'egg') && game.needsEgg)
                hint(bi('先别摊，再敲一颗！', 'Crack another before spreading!'), .85);
            else
                hint('鸡蛋落到饼上了，从蛋黄开始摊匀', .55);
            cookSound('eggDrop');
        }
    }
    else if (returnToYolk && canCook) {
        const yolk = pan.eggLayers[pan.eggLayers.length - 1];
        const crossed = yolk && yolkCrossing(last, p, yolk);
        if (crossed && tutorialAllows(game, 'scrape')) {
            returnToYolk = false;
            dragging = true;
            pan.beginBrush(crossed.x, crossed.y);
            pan.drag(p.x, p.y, Math.hypot(p.x - crossed.x, p.y - crossed.y));
        }
    }
    else if (dragging && canCook) {
        const point = pan.stage === 'batter' ? batterPoint(p.x, p.y) : brushContact(p);
        if (point) {
            scene.pointer = point;
            pan.drag(point.x, point.y, Math.hypot(p.x - last.x, p.y - last.y));
            progressCues();
        }
        else
            pan.endStroke();
    }
    if (dragging)
        scene.toolAngle += ((Math.max(-.5, Math.min(.5, (p.x - last.x) * .04))) - scene.toolAngle) * .25;
    last = p;
    (portrait ? phoneCanvas : canvas).style.cursor = scene.hits.some(h => p.x >= h.x && p.x < h.x + h.w && p.y >= h.y && p.y < h.y + h.h) ? 'pointer' : insideGriddle(p.x, p.y) ? 'crosshair' : 'default';
}
for (const surface of [canvas, phoneCanvas]) {
    surface.addEventListener('pointerdown', onPress);
    surface.addEventListener('pointermove', e => {
        const samples = activePointer === e.pointerId ? e.getCoalescedEvents?.() : undefined;
        if (samples?.length) {
            for (const sample of samples)
                moveGesture(sample);
        }
        else
            moveGesture(e);
    });
    surface.addEventListener('pointerup', e => {
        if (activePointer !== e.pointerId)
            return;
        const p = position(e);
        if (snap || herbSlide || edgePass || pickup === 'wrap' || pickup === 'egg' || p.x !== last.x || p.y !== last.y)
            moveGesture(e);
        scene.trayPass.release(game.cooking, scene.clock, portrait ? position(e, true) : p);
        if (edgePass && edgePass.pan === game.cooking && edgePass.pan.stage === 'folded' &&
            !game.paused && !game.ended && edgePass.guest === game.target?.id && pointerHit(p, e) === 'customer:' + edgePass.guest) {
            queuedBag = { pan: edgePass.pan, guest: edgePass.guest, drop: deliveryPoint, sweep: !edgePass.fromFold ||
                    queuedBag?.pan === edgePass.pan && queuedBag.guest === edgePass.guest && queuedBag.sweep };
            scene.toastAge = scene.touchAge = 0;
            checkQueuedBag();
        }
        if (pickup === 'bag' && !game.paused && !game.ended) {
            const id = pointerHit(p, e);
            if (id === 'customer:' + game.target?.id) {
                if (queuedBag) {
                    queuedBag.guest = game.target.id;
                    queuedBag.drop = deliveryPoint;
                    scene.toastAge = 0;
                }
                else
                    serveTicket(sweepPan === game.cooking);
            }
            else if (deliveryPoint && game.cooking.stage === 'bagged') {
                hint(bi('再把袋子拖到橙色名牌的客人那里', 'Drag the bag to the guest with the orange tag'), 1.25);
            }
        }
        stopGesture(true);
    });
    surface.addEventListener('pointerleave', () => { if (activePointer === null)
        scene.pointer = { x: -100, y: -100 }; });
    for (const type of ['pointercancel', 'lostpointercapture']) {
        surface.addEventListener(type, e => { if (activePointer === e.pointerId)
            stopGesture(); });
    }
}
document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !e.repeat && !portal?.blocked && !settings.open && !modeDialog.open && !shopDialog.open && !equipmentDialog.open)
        pauseService(!game.paused);
});
function silence() {
    stopFirst();
    stopGesture();
    stopReplay();
    queuedBag = null;
    if (benchGame) {
        benchGame.cooking.endStroke();
        benchPointer = null;
        if (benchScene)
            benchScene.dragging = false;
    }
}
globalThis.addEventListener?.('blur', () => {
    stopFirst();
    if (screen === 'summary')
        stopReplay();
    if (screen === 'service' && !portal?.blocked && !game.paused)
        pauseService(true);
});
document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
        previous = performance.now();
        sound.muted = !!portal?.blocked || mutedByPlayer;
        return;
    }
    silence();
    sound.muted = true;
    if (equipmentDialog.open && benchGame) {
        benchPaused = true;
        renderTrial();
    }
    if (!portal?.blocked)
        pauseService(true);
});
if (portal) {
    portal.onBlock = blocked => {
        if (blocked)
            silence();
        document.body.inert = blocked;
        sound.muted = document.hidden || blocked || mutedByPlayer;
        previous = performance.now();
    };
}
function drawService(dt) {
    scene.lifting = !!rimStart;
    scene.crispAim = snap?.pan === game.cooking ? snap : null;
    scene.returning = flipReturn?.live(game) ? flipReturn : null;
    scene.pressing = !!pressingFold();
    scene.queued = !!queuedBag?.guest && queuedBag.pan === game.cooking && queuedBag.guest === game.target?.id;
    scene.priming = circleStart?.previewTurn ?? null;
    scene.idleSeconds = activePointer !== null || game.paused || reducedMotion?.matches ? 0 : scene.idleSeconds + dt;
    scene.dragging = dragging;
    scene.muted = sound.muted;
    scene.sweeping = pickup === 'wrap';
    scene.reduced = !!reducedMotion?.matches;
    scene.carrying = !!deliveryPoint && (game.cooking.stage === 'bagged' ||
        (edgePass?.pan === game.cooking && game.cooking.stage === 'folded' && (deliveryPoint.over || deliveryPoint.y < (portrait ? 420 : 409))));
    scene.traceAlpha = !game.tutorial && !game.rush && scene.ringGuide && !game.paused ?
        firstTrace.opacity(game.cooking, dt, scene.reduced) : 0;
    scene.draw(game, dt, portrait);
    if (portrait)
        drawPortrait(phoneCanvas, scene, game);
    scene.drawParcel(portrait ? phoneCanvas : canvas, game, portrait);
    if (scene.carrying && deliveryPoint)
        scene.drawHandOff(portrait ? phoneCanvas : canvas, game.cooking, deliveryPoint);
}
let finalHandoffUntil = 0;
function commitShift() {
    if (!game.settleService())
        return;
    const stored = saveProgress();
    const receipt = { version: 2, money: game.money, served: game.served, satisfaction: game.satisfaction, bonusPoints: game.bonusPoints, bestStreak: game.bestStreak, perfect: game.cleanServed, date: new Date().toISOString() };
    if (stored)
        try {
            localStorage.setItem('jianbing-legend:last-day', JSON.stringify(receipt));
        }
        catch { }
}
function finishCounter() {
    if (saved || finalHandoffUntil || !game.roster)
        return;
    commitShift();
    stopGesture();
    renderPanControls();
    element('toolbar').hidden = true;
    const done = element('shift-complete');
    done.textContent = bi('今天的 ' + game.roster.total + ' 位客人都拿到饼啦！', 'All ' + game.roster.total + ' guests served!');
    done.hidden = false;
    finalHandoffUntil = performance.now() + (reducedMotion?.matches ? 530 : 1370);
    drawService(0);
}
function settle() {
    if (saved)
        return;
    finalHandoffUntil = 0;
    element('shift-complete').hidden = true;
    saved = true;
    screen = 'summary';
    stopGesture();
    silence();
    if (game.rush) {
        if (!game.closedEarly)
            newRushBest = rushRecords[profile.mode].finish(game.rush.score, game.pace);
    }
    else if (!game.tutorial)
        commitShift();
    toolbar();
    journal.celebrate(!!reducedMotion?.matches);
    breakOffered = false;
}
let previous = performance.now();
function frame(now) {
    const elapsed = Math.max(0, (now - previous) / 1000), dt = Math.min(.1, elapsed);
    previous = Math.max(previous, now);
    if (!document.hidden && !portal?.blocked) {
        if (replayUntil && now >= replayUntil) {
            replayUntil = 0;
            replayLabel();
        }
        else if (replayUntil)
            playBeatLabel();
        const trying = equipmentDialog.open && benchGame && benchScene;
        if (trying && benchGame && benchScene && !benchPaused) {
            tickRotor(benchGame, dt);
            if (benchGame.cooking.stage === 'batter')
                benchGame.cooking.tick(dt);
            benchScene.drawWorkshop(benchGame, dt);
            updateBenchStatus();
        }
        if (screen === 'service') {
            if (finalHandoffUntil) {
                if (now >= finalHandoffUntil)
                    settle();
                else {
                    if (game.reaction)
                        game.reaction.age += dt;
                    drawService(dt);
                }
            }
            else if (game.ended && !saved)
                settle();
            else if (!game.paused) {
                const wasRefilling = game.inventory.refill > 0;
                const wasSpreadingEgg = game.cooking.stage === 'egg' || game.cooking.stage === 'batter', wasBlocked = game.theft?.slapped;
                const leftBefore = game.lost;
                game.tick(game.rush ? elapsed : dt, pressingFold());
                if (game.lost > leftBefore && !game.tutorial && !game.rush)
                    saveProgress();
                if (!game.ended) {
                    progressCues();
                    checkQueuedBag();
                }
                if (wasSpreadingEgg && game.cooking.stage === 'flipped') {
                    stopGesture();
                    cookSound('flip');
                    scene.notify('自动翻面完成', 'flip', game);
                    scene.toastAge = .72;
                    scene.touchAge = 0;
                }
                if (!wasBlocked && game.swatterActive && game.theft?.slapped)
                    sound.play('slap');
                if (wasRefilling && !game.inventory.refill)
                    sound.play('sprinkle');
                if (game.ended && !saved && !finalHandoffUntil)
                    settle();
                else if (!game.ended) {
                    sound.tick(dt, !['empty', 'bagged'].includes(game.cooking.stage), dragging || !!pressingFold(), game.cooking.stage === 'flipped', game.cooking, game.streak, !!game.rush);
                    lobbyBackdrop = '';
                    drawService(dt);
                    renderPanControls();
                }
            }
        }
        sound.motorActivity(trying && benchGame ? (!benchPaused && rotorWorking(benchGame)) : screen === 'service' && !game.paused && rotorWorking(game));
        if (screen !== 'service' && lobbyBackdrop !== screen) {
            scene.drawLobby(screen === 'summary', !!first, !element('route-open').hidden);
            lobbyBackdrop = screen;
        }
        if (screen === 'home' && first && (!Number.isFinite(firstPaint) || firstFinger !== null || now - firstPaint > 45)) {
            const elapsed = Number.isFinite(firstPaint) ? Math.min(.08, (now - firstPaint) / 1000) : 0;
            firstScene.traceAlpha = firstScene.ringGuide ? firstTrace.opacity(first.pan, elapsed, !!reducedMotion?.matches) : 0;
            firstScene.drawFirstPan(first.pan, elapsed, !!reducedMotion?.matches);
            firstPaint = now;
            if (firstFinger !== null)
                sound.activity(true, true, false, first.pan);
        }
        if (!loading.hidden) {
            loading.hidden = true;
            if (!first)
                requestAnimationFrame(() => scene.preparePlate(() => { lobbyBackdrop = ''; }));
        }
    }
    requestAnimationFrame(frame);
}
const artwork = [scene.background, scene.neighbors, scene.kitchen, scene.foodAtlas, scene.hands, scene.market, scene.trayFood];
const loadingBar = document.querySelector('#loading-progress');
const loadingPercent = document.querySelector('#loading-percent');
const loadingStatus = document.querySelector('#loading-status');
function showLoadingProgress(value) {
    portal?.progress(value);
    loadingBar.value = value;
    loadingPercent.textContent = value + '%';
}
let decoded = 0;
loadingStatus.textContent = bi('正在摆好摊位…', 'Setting up the stall…');
showLoadingProgress(90);
Promise.all(artwork.map(async (image) => {
    await image.decode();
    showLoadingProgress(90 + Math.round(++decoded * 10 / artwork.length));
})).then(async () => {
    if (portal) {
        await portal.ready();
        portal.onBlock?.(portal.blocked);
    }
    previous = performance.now();
    requestAnimationFrame(frame);
}, () => { loadingStatus.textContent = bi('美术加载失败', 'Artwork could not load'); element('retry').textContent = bi('重新加载', 'Retry'); element('retry').hidden = false; });
