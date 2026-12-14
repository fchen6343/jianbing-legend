import { ProfileStore, decorations } from './systems/progress.js';
import { storyProgress, storyIntro, storySignature } from './systems/neighborhood.js';
import { getLanguage, setLanguage, t, initialLanguage } from './i18n.js';
import { equipmentPreparation, tickRotor, rotorWorking, setBrushDose } from './systems/equipment.js';
import { upgradeItems, applyUpgrade } from './systems/upgrades.js';
import { workshopPaints, workshopSlot, workshopDetails, paintRoom, festivalMenu } from './render/workshop.js';
import { Game, Cooking, customerComment } from './systems/game.js';
import { Sound } from './systems/audio.js';
import { Scene } from './render/scene.js';
import { drawPortrait, portraitPoint } from './render/portrait.js';
const portal = globalThis.stallPortal;
const shell = document.querySelector('#game-shell');
const phoneCanvas = document.querySelector('#portrait');
const tall = globalThis.matchMedia?.('(orientation: portrait)');
let portrait = false;
let pendingDiscard = null;
let discardDeadline = 0;
import { insideGriddle, trialPoint, nextAction, tutorialAllows } from './ui.js';
const canvas = document.querySelector('#game');
const languageButton = document.querySelector('#language');
const pauseButton = document.querySelector('#pause');
const soundButton = document.querySelector('#sound');
const help = document.querySelector('#accessible');
const titleKey = document.title, ariaKey = canvas.getAttribute('aria-label'), helpKey = help.textContent;
const scene = new Scene(canvas), sound = new Sound();
const loading = document.querySelector('#loading');
const saves = new ProfileStore(() => localStorage), profile = saves.profile;
let game = new Game(Math.random, profile), dragging = false, eggDragging = false, returnToYolk = false, foldDragging = false, activePointer = null, last = { x: 0, y: 0 }, saved = false;
let savedLanguage = null;
try {
    savedLanguage = localStorage.getItem('jianbing-legend:language');
    sound.muted = localStorage.getItem('jianbing-legend:muted') === 'true';
}
catch { }
setLanguage(initialLanguage(savedLanguage, globalThis.navigator?.language || 'zh'));
scene.tutorialDone = profile.tutorial;
let screen = 'home';
let lobbyBackdrop = '';
const element = (id) => document.querySelector('#' + id);
function streetCard(zh, summary) {
    const state = profile.story, card = element('street-card'), choice = element('street-choice');
    card.hidden = screen === 'service' || (summary && game.tutorial);
    if (card.hidden)
        return;
    element('street-day').textContent = state.step <= 5 ? bi('街坊五日', 'The neighborhood') + '  ' + state.step + '/5' : bi('自由经营', 'Free play');
    element('street-title').textContent = storyProgress(state, zh);
    const report = summary && game.story ? game.story.report(zh) : '';
    element('street-intro').textContent = [report, storyIntro(state, zh)].filter(Boolean).join(' ');
    choice.hidden = state.step !== 4 || state.served !== 0;
    for (const signature of ['egg', 'crisp']) {
        const button = element('special-' + signature);
        button.textContent = storySignature({ ...state, signature }, zh);
        button.setAttribute('aria-pressed', String(signature === state.signature));
    }
}
element('street-choice').addEventListener('click', e => {
    const signature = e.target.closest('button')?.dataset.signature;
    if (screen === 'service' || profile.story.step !== 4 || profile.story.served !== 0)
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
        sound.stopReview();
    element('lobby').hidden = live;
    const home = screen === 'home', summary = screen === 'summary', cn = getLanguage() === 'zh';
    const paused = live && game.paused;
    element('pause-menu').hidden = !paused;
    element('toolbar').hidden = !live || paused;
    element('pause-title').textContent = t('休息一下');
    element('pause-report').textContent = game.tutorial ? bi('练习不限时，可随时继续', 'Untimed practice') : bi('已出餐 ' + game.served + ' 份　今日收入 ¥' + game.money, game.served + ' served · ¥' + game.money + ' earned');
    element('resume-service').textContent = t('继续营业');
    element('end-day').hidden = !live || !game.paused || game.tutorial || game.ended;
    element('end-day').textContent = bi('提前收摊并结算', 'Close early and settle');
    element('pause-settings').hidden = !game.paused;
    element('pause-settings').textContent = bi('设置', 'Settings');
    element('leave-practice').hidden = !game.paused || !game.tutorial;
    element('leave-practice').textContent = bi('退出练习', 'Leave practice');
    const shownDay = summary && !game.tutorial ? Math.max(1, profile.days - 1) : profile.days;
    document.documentElement.lang = cn ? 'zh-CN' : 'en';
    document.title = t(titleKey);
    canvas.setAttribute('aria-label', t(ariaKey));
    help.textContent = t(helpKey);
    element('lobby-day').textContent = bi('第 ' + shownDay + ' 天', 'DAY ' + shownDay) + '   ·   ¥' + profile.wallet;
    element('lobby-title').textContent = home ? bi('煎饼摊传奇', 'Jianbing Legend') : summary ? (game.tutorial ? bi('练习完成', 'Practice complete') : bi('今日收摊', 'Stall closed')) : bi('我的摊位', 'My stall');
    const receipt = element('day-receipt'), goal = element('festival-goal');
    receipt.hidden = !summary || game.tutorial;
    goal.hidden = home || live || (summary && game.tutorial);
    if (summary) {
        element('lobby-summary').textContent = game.tutorial ? bi('手艺练好了，开摊吧！', 'Ready for your first shift!') : bi('今日收入 ¥', 'Earned ¥') + game.money;
        const rating = game.ratings.length ? game.satisfaction + '%' : '—';
        const fields = [
            [bi('出餐', 'Served'), game.served], [bi('满意度', 'Rating'), rating],
            [bi('完美出餐', 'Perfect'), game.cleanServed], [bi('离开', 'Left'), game.lost],
            [bi('最高连对', 'Best streak'), game.bestStreak], [bi('连单分', 'Combo pts'), game.bonusPoints],
        ];
        receipt.innerHTML = fields.map(([title, value]) => '<div>' + title + '<b>' + value + '</b></div>').join('');
    }
    else {
        element('lobby-summary').textContent = bi(profile.mode === 'classic' ? '普通模式' : '天津模式', profile.mode === 'classic' ? 'Classic recipes' : 'Tianjin recipes') + '   ·   ' + bi(profile.panCount + ' 口煎锅', profile.panCount + ' griddle' + (profile.panCount > 1 ? 's' : ''));
    }
    if (!goal.hidden) {
        const reward = decorations.find(item => item.id === profile.festival + '-reward');
        const name = cn ? reward.zh : reward.en, count = profile.events[profile.festival];
        goal.textContent = count < 6 ? bi(name + '　正确出餐 ' + count + '/6', name + ' · ' + count + '/6 correct') : bi(name + ' 已解锁', name + ' unlocked');
        if (screen === 'hub' && profile.recordStreak)
            goal.textContent += bi('　连对纪录 ' + profile.recordStreak, ' · Record ' + profile.recordStreak);
    }
    streetCard(cn, summary);
    element('open-day').textContent = home ? bi('开始营业', 'Open the stall') : bi('第 ' + profile.days + ' 天 · 开摊', 'Open day ' + profile.days);
    element('hub-open').hidden = !home;
    element('hub-open').textContent = bi('摊位经营', 'Manage stall');
    element('learn').hidden = !home;
    element('settings-open').hidden = !home;
    const homeButton = element('home-open'), homeLabel = bi('返回主菜单', 'Return to main menu');
    homeButton.hidden = home || live;
    homeButton.title = homeLabel;
    homeButton.setAttribute('aria-label', homeLabel);
    for (const id of ['equipment-open', 'shop-open', 'mode-open'])
        element(id).hidden = home;
    element('equipment-open').textContent = bi('设备商店', 'Equipment');
    element('shop-open').textContent = bi('装饰与经营', 'Decor & business');
    element('mode-open').textContent = bi('玩法模式', 'Recipe mode');
    element('learn').textContent = bi('新手练习', 'Practice');
    element('settings-open').textContent = bi('设置', 'Settings');
    element('settings-title').textContent = bi('设置', 'Settings');
    element('settings-close').textContent = bi('返回', 'Back');
    languageButton.textContent = bi('语言　中文 / English', 'Language　English / 中文');
    soundButton.textContent = bi('游戏音效　', 'Game sound　') + (sound.muted ? bi('关', 'Off') : bi('开', 'On'));
    soundButton.setAttribute('aria-pressed', String(!sound.muted));
    element('pans').setAttribute('aria-label', bi('煎锅', 'Griddles'));
    pauseButton.textContent = game.paused ? '▶' : 'Ⅱ';
    pauseButton.setAttribute('aria-label', t(game.paused ? '继续营业' : '暂停'));
    renderPanControls();
}
let panControlState = '';
function renderPanControls() {
    const live = screen === 'service' && !game.tutorial && !game.paused;
    element('pans').hidden = !live || game.pans.length < 2;
    if (!live || game.pans.length < 2) {
        panControlState = '';
        return;
    }
    const cn = getLanguage() === 'zh';
    const labels = { empty: ['空锅', 'Empty'], batter: ['摊糊', 'Batter'], egg: ['鸡蛋', 'Egg'], flipped: ['加料', 'Fill'], folding: ['折饼', 'Fold'], folded: ['待装袋', 'Pack'], bagged: ['待交餐', 'Serve'] };
    const markup = game.pans.map((p, i) => {
        const warning = p.stage !== 'empty' && p.stage !== 'bagged' && p.heat >= p.scorchAt - 8;
        const state = warning ? (p.doneness === 'ready' ? bi('快焦了', 'Hot') : p.doneness === 'charred' ? bi('糊透', 'Burnt') : bi('焦边', 'Scorched')) : labels[p.stage][cn ? 0 : 1];
        const name = (cn ? '锅' : 'Pan ') + (i + 1);
        const short = state === 'Scorched' ? 'Scorch' : state;
        return `<button aria-label="${name} · ${state}" data-pan="${i}" data-hot="${warning}" aria-pressed="${game.activePan === i}"><span>${name}</span><span>${short}</span></button>`;
    }).join('');
    if (markup !== panControlState) {
        element('pans').innerHTML = markup;
        panControlState = markup;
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
function saveProgress() { const saved = saves.save(); saveNotice(); return saved; }
function stopGesture() { scene.dragging = false; dragging = false; eggDragging = false; returnToYolk = false; foldDragging = false; game.cooking.releaseFold(); game.cooking.releaseEgg(); activePointer = null; game.cooking.endStroke(); }
function begin(tutorial = false) {
    if ((screen === 'service' && (!game.tutorial || tutorial)) || portal?.blocked)
        return;
    screen = 'service';
    pendingDiscard = null;
    stopGesture();
    game = tutorial ? new Game(Math.random, profile, true) : Game.openStall(profile);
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
    scene.departures = [];
    previous = performance.now();
    sound.start();
    toolbar();
    drawService(0);
    portal?.start();
}
const bi = (zh, en) => getLanguage() === 'zh' ? zh : en;
const modeDialog = document.querySelector('#mode-dialog');
const settings = document.querySelector('#settings-dialog');
function modeOptions() {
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
element('home-open').addEventListener('click', () => { screen = 'home'; toolbar(); });
let breakOffered = false;
element('open-day').addEventListener('click', async () => {
    if (portal?.blocked || screen === 'service')
        return;
    // Let the player read their receipt. A timer or an early close never calls the ad API.
    if (portal && screen === 'summary' && !game.tutorial && !game.closedEarly && game.money > 0 && !breakOffered) {
        breakOffered = true;
        await portal.betweenDays();
    }
    begin(false);
});
element('retry').addEventListener('click', () => location.reload());
tall?.addEventListener('change', () => { stopGesture(); toolbar(); if (screen === 'service')
    drawService(0); });
function pauseService(paused) {
    if (screen !== 'service' || game.ended || game.paused === paused)
        return;
    game.paused = paused;
    pendingDiscard = null;
    stopGesture();
    toolbar();
    if (paused) {
        sound.activity(false);
        sound.motorActivity(false);
    }
    else
        previous = performance.now();
    element(paused ? 'resume-service' : 'pause').focus({ preventScroll: true });
}
element('resume-service').addEventListener('click', () => pauseService(false));
element('pans').addEventListener('click', e => {
    const button = e.target.closest('button');
    if (!button || activePointer !== null)
        return;
    if (game.switchPan(Number(button.dataset.pan))) {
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
        // A double tap on Buy must not also press Turn off in the same spot.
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
pauseButton.addEventListener('click', () => pauseService(true));
let mutedByPlayer = sound.muted;
soundButton.addEventListener('click', () => { mutedByPlayer = !mutedByPlayer; sound.muted = mutedByPlayer; if (!sound.muted)
    sound.start(); toolbar(); try {
    localStorage.setItem('jianbing-legend:muted', String(sound.muted));
}
catch { } });
function position(e) {
    const r = (portrait ? phoneCanvas : canvas).getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    return portrait ? portraitPoint(game, x * 720, y * 1360) : { x: x * 1280, y: y * 720 };
}
function onPress(e) {
    if (e.button !== 0 || portal?.blocked || !e.isPrimary)
        return;
    if (activePointer !== null || screen !== 'service')
        return;
    const p = position(e);
    last = p;
    scene.pointer = p;
    const hit = [...scene.hits].reverse().find(h => p.x >= h.x && p.x < h.x + h.w && p.y >= h.y && p.y < h.y + h.h);
    if (!game.started || game.ended || game.paused)
        return;
    if (hit?.id !== 'discard')
        pendingDiscard = null;
    if (hit?.id === 'skip' && game.tutorial) {
        begin(false);
        return;
    }
    sound.start();
    if (game.cooking.heldEgg && (insideGriddle(p.x, p.y) || game.cooking.heldEgg.phase === 'cracked' && Math.abs(p.x - game.cooking.heldEgg.x) <= 85 && Math.abs(p.y - (game.cooking.heldEgg.y - 20)) <= 65)) {
        const held = game.cooking.heldEgg, focus = held.phase === 'held' ? 'egg:crack' : 'egg:open';
        if (!tutorialAllows(game, focus))
            return;
        if (game.cooking.beginEgg(p.x, p.y)) {
            if (focus === 'egg:crack') {
                scene.crackEgg(game.cooking);
                sound.play('egg');
            }
            game.message = '按住蛋壳，向左或右拉开';
            scene.notify(game.message);
            eggDragging = true;
            activePointer = e.pointerId;
            e.currentTarget.setPointerCapture(e.pointerId);
        }
        else
            scene.notify(held.phase === 'held' ? '点饼面中央敲蛋，边缘容易滑落' : '按住蛋壳，向左或右拉开');
        return;
    }
    if (hit?.id === 'fold:edge' && tutorialAllows(game, 'fold:edge')) {
        if (game.cooking.beginFold(p.x, p.y)) {
            foldDragging = true;
            activePointer = e.pointerId;
            e.currentTarget.setPointerCapture(e.pointerId);
        }
        else
            scene.notify('按住饼的下沿，向上拖拢');
        return;
    }
    let effect = '', success = true;
    if (hit) {
        const id = hit.id;
        if (!tutorialAllows(game, id)) {
            scene.notify('请先完成箭头指向的步骤');
            return;
        }
        if (id.startsWith('food:')) {
            const food = id.slice(5), before = game.inventory.stock[food], held = game.cooking.heldEgg;
            game.message = game.addFood(food);
            success = food === 'egg' ? held !== game.cooking.heldEgg : game.inventory.stock[food] < before;
            effect = success && food !== 'egg' ? id : '';
            scene.touchFocus = id;
            scene.touchAge = 1.5;
        }
        else if (id.startsWith('customer:')) {
            const oldPan = game.activePan;
            if (!game.selectCustomer(Number(id.split(':')[1])))
                return;
            if (oldPan !== game.activePan) {
                scene.toastAge = 0;
                scene.touchAge = 0;
                drawService(0);
                renderPanControls();
                return;
            }
            if (game.cooking.stage === 'bagged') {
                success = game.serve();
                const review = game.reaction;
                if (review && (review.taste.salty || review.taste.doneness !== 'ready'))
                    sound.speakReview(customerComment(review.customer, review.actual, review.taste), getLanguage());
                effect = success ? 'serve' : '';
                sound.play(success ? 'coin' : 'error');
                if (success && game.tutorial) {
                    game.ended = true;
                    scene.tutorialDone = true;
                    toolbar();
                }
                saveProgress();
            }
            else
                game.message = '已接单，请看铁板上方的完整订单';
        }
        else if (id === 'boss') {
            success = game.inventory.request();
            game.message = success ? (game.inventory.refillSeconds === 3 ? bi('老板：推车来了，三秒补齐！', 'Supply cart coming. Three seconds!') : '老板：来了来了，五秒补齐！') : '老板：库存还满着，或正在路上！';
            if (success)
                sound.play('fold');
        }
        else if (id === 'flip') {
            const requiresAnother = game.needsEgg;
            if (game.cooking.stage === 'egg' && game.cooking.eggSpread >= 1 && requiresAnother) {
                scene.notify('至少还要一颗蛋，按订单补齐再翻面');
                sound.play('error');
                return;
            }
            success = game.cooking.flip(game.target?.recipe.egg);
            game.message = success && !game.tutorial ? '翻面完成，开始刷酱加配料' : nextAction(game).detail;
            effect = success ? id : '';
        }
        else if (id === 'fold') {
            const undo = ['folding', 'folded'].includes(game.cooking.stage);
            success = undo ? game.cooking.undoFold() : game.cooking.fold();
            game.message = success ? (undo ? '已展开，可以重新折饼' : '按住饼的下沿，向上拖拢') : nextAction(game).detail;
        }
        else if (id === 'bag') {
            success = game.cooking.bag();
            effect = success ? 'bag' : '';
            game.message = success ? '装袋完成，点击顾客交餐' : game.cooking.stage === 'folded' ? '饼边还在合拢，马上就能装袋' : '先把饼折好再装袋';
        }
        else if (id === 'discard') {
            if (game.cooking.stage === 'empty') {
                scene.notify('这口锅还空着');
                return;
            }
            if (pendingDiscard !== game.cooking || performance.now() > discardDeadline) {
                pendingDiscard = game.cooking;
                discardDeadline = performance.now() + 2000;
                scene.notify('再点一次丢弃这张饼');
                scene.toastAge = 2;
                return;
            }
            pendingDiscard = null;
            stopGesture();
            game.cooking = game.newPan();
            game.message = '清空铁板，已用食材不会退回';
        }
        else if (id === 'slap') {
            success = game.slap();
            if (success)
                sound.play('slap');
        }
        else if (id === 'scrape')
            game.message = nextAction(game).detail;
        else if (id.startsWith('order:')) {
            scene.touchFocus = id;
            scene.touchAge = 2;
            return;
        }
        if (!id.startsWith('order:')) {
            scene.notify(game.message, effect, game);
            if (success && effect && effect !== 'serve')
                scene.toastAge = .78;
            if (!effect && (id.startsWith('food:') || ['scrape', 'flip', 'fold', 'bag', 'discard'].includes(id))) {
                scene.touchFocus = id;
                scene.touchAge = 1.5;
            }
            if (!success)
                sound.play('error');
            else if (id.startsWith('food:') && id !== 'food:egg')
                sound.play(id === 'food:crisp' ? 'crisp' : id === 'food:batter' || id === 'food:sweet' || id === 'food:chili' ? 'pour' : 'sprinkle');
            else if (id === 'flip' || id === 'bag')
                sound.play(id);
        }
    }
    if (!game.cooking.heldEgg && game.cooking.stage !== 'folding' && insideGriddle(p.x, p.y) && tutorialAllows(game, 'scrape')) {
        game.cooking.endStroke();
        game.cooking.beginBrush(p.x, p.y);
        dragging = true;
        activePointer = e.pointerId;
        e.currentTarget.setPointerCapture(e.pointerId);
    }
}
function moveGesture(e) {
    if (portal?.blocked || screen !== 'service' || game.paused)
        return;
    if (activePointer !== null && activePointer !== e.pointerId)
        return;
    const p = position(e), pan = game.cooking, canCook = game.started && !game.ended;
    scene.pointer = p;
    if (foldDragging && canCook && pan.pullFold(p.x, p.y)) {
        foldDragging = false;
        game.message = '折好了，装进纸袋吧';
        scene.notify(game.message);
        sound.play('fold');
    }
    if (eggDragging && canCook) {
        const eggPull = p.x - (pan.eggGrabX ?? p.x);
        if (pan.pullEgg(p.x, p.y, game.inventory)) {
            eggDragging = false;
            returnToYolk = true;
            scene.dropEgg(pan, eggPull);
            game.message = '鸡蛋落到饼上了，从蛋黄开始摊匀';
            scene.notify(game.message);
            sound.play('eggDrop');
        }
    }
    else if (returnToYolk && canCook) {
        // Opening the shell is a separate movement. Only pick up the yolk on
        // the way back, and never connect the pull to the first coating stroke.
        const yolk = pan.eggLayers[pan.eggLayers.length - 1];
        if (yolk && Math.hypot(p.x - yolk.x, (p.y - yolk.y) * 2.2) < 38 && tutorialAllows(game, 'scrape')) {
            returnToYolk = false;
            dragging = true;
            pan.beginBrush(p.x, p.y);
        }
    }
    else if (dragging && canCook) {
        if (insideGriddle(p.x, p.y))
            pan.drag(p.x, p.y, Math.min(65, Math.hypot(p.x - last.x, p.y - last.y)));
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
        if (p.x !== last.x || p.y !== last.y)
            moveGesture(e);
        stopGesture();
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
    stopGesture();
    sound.stopReview();
    sound.activity(false);
    sound.motorActivity(false);
    if (benchGame) {
        benchGame.cooking.endStroke();
        benchPointer = null;
        if (benchScene)
            benchScene.dragging = false;
    }
}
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
    scene.dragging = dragging;
    scene.muted = sound.muted;
    scene.draw(game, dt, portrait);
    if (portrait)
        drawPortrait(phoneCanvas, scene, game);
}
function settle() {
    saved = true;
    screen = 'summary';
    stopGesture();
    silence();
    if (!game.tutorial) {
        game.story?.settle();
        profile.days++;
        const stored = saveProgress();
        const receipt = { version: 2, money: game.money, served: game.served, satisfaction: game.satisfaction, bonusPoints: game.bonusPoints, bestStreak: game.bestStreak, perfect: game.cleanServed, date: new Date().toISOString() };
        if (stored)
            try {
                localStorage.setItem('jianbing-legend:last-day', JSON.stringify(receipt));
            }
            catch { }
    }
    toolbar();
    breakOffered = false;
}
let previous = performance.now();
function frame(now) {
    const dt = Math.min(.1, Math.max(0, (now - previous) / 1000));
    previous = now;
    if (!document.hidden && !portal?.blocked) {
        const trying = equipmentDialog.open && benchGame && benchScene;
        if (trying && benchGame && benchScene && !benchPaused) {
            tickRotor(benchGame, dt);
            if (benchGame.cooking.stage === 'batter')
                benchGame.cooking.tick(dt);
            benchScene.drawWorkshop(benchGame, dt);
            updateBenchStatus();
        }
        if (screen === 'service') {
            if (game.ended && !saved)
                settle();
            else if (!game.paused) {
                const wasRefilling = game.inventory.refill > 0;
                const wasSpreadingEgg = game.cooking.stage === 'egg', wasBlocked = game.theft?.slapped;
                game.tick(dt);
                if (wasSpreadingEgg && game.cooking.stage === 'flipped') {
                    stopGesture();
                    sound.play('flip');
                    scene.notify('自动翻面完成', 'flip', game);
                    scene.toastAge = .72;
                    scene.touchAge = 0;
                }
                if (!wasBlocked && game.swatterActive && game.theft?.slapped)
                    sound.play('slap');
                if (wasRefilling && !game.inventory.refill)
                    sound.play('sprinkle');
                if (game.ended && !saved)
                    settle();
                else {
                    sound.tick(dt, !['empty', 'bagged', 'folded'].includes(game.cooking.stage), dragging, game.cooking.stage === 'flipped');
                    lobbyBackdrop = '';
                    drawService(dt);
                    renderPanControls();
                }
            }
        }
        sound.motorActivity(trying && benchGame ? (!benchPaused && rotorWorking(benchGame)) : screen === 'service' && !game.paused && rotorWorking(game));
        if (screen !== 'service' && lobbyBackdrop !== screen) {
            scene.drawLobby(screen === 'summary');
            lobbyBackdrop = screen;
        }
        if (!loading.hidden)
            loading.hidden = true;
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
