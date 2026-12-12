import { ProfileStore, decorations, charm, patienceMultiplier, purchase, openShop, kitchenTools } from './systems/progress.js';
import { getLanguage, setLanguage, t, initialLanguage } from './i18n.js';
import { rotorEquipment, buyRotor, setRotor, equipmentPreparation, tickRotor, rotorWorking, buyWarmer, toggleWarmer, warmerAvailable, warmerCost, buyPan, panPrices, buyFlipper, setFlipper, flipperPrice, changeKitchenTool, kitchenPrices, setBrushDose } from './systems/equipment.js';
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
import { insideGriddle, nextAction, tutorialAllows } from './ui.js';
const canvas = document.querySelector('#game');
const languageButton = document.querySelector('#language');
const pauseButton = document.querySelector('#pause');
const soundButton = document.querySelector('#sound');
const help = document.querySelector('#accessible');
const titleKey = document.title, ariaKey = canvas.getAttribute('aria-label'), helpKey = help.textContent;
const scene = new Scene(canvas), sound = new Sound();
const loading = document.querySelector('#loading');
const saves = new ProfileStore(() => localStorage), profile = saves.profile;
let game = new Game(Math.random, profile), dragging = false, eggDragging = false, foldDragging = false, activePointer = null, last = { x: 0, y: 0 }, saved = false;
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
    pauseButton.textContent = game.paused ? '▶' : 'Ⅱ';
    pauseButton.setAttribute('aria-label', t(game.paused ? '继续营业' : '暂停'));
    if (equipmentDialog.open)
        renderEquipment();
    if (shopDialog.open)
        renderShop();
    renderPanControls();
}
let panControlState = '';
function renderPanControls() {
    const live = screen === 'service' && !game.tutorial && !game.paused;
    element('pans').hidden = !live || game.pans.length < 2;
    const timer = element('flip-timer'), seconds = Math.ceil(3 - game.cooking.autoFlipTime);
    timer.hidden = !live || game.cooking.autoFlipTime <= 0;
    if (!timer.hidden)
        timer.textContent = bi('自动翻面 · ' + seconds + ' 秒', 'Auto flip · ' + seconds + 's');
    if (!live || game.pans.length < 2) {
        panControlState = '';
        return;
    }
    const cn = getLanguage() === 'zh';
    const labels = { empty: ['空锅', 'Empty'], batter: ['摊糊', 'Batter'], egg: ['鸡蛋', 'Egg'], flipped: ['加料', 'Fill'], folding: ['折饼', 'Fold'], folded: ['待装袋', 'Pack'], bagged: ['待交餐', 'Serve'] };
    const markup = game.pans.map((p, i) => {
        const warning = p.stage !== 'empty' && p.stage !== 'bagged' && p.heat >= p.scorchAt - 8;
        const state = warning ? (p.doneness === 'ready' ? bi('快焦了', 'Hot') : p.doneness === 'charred' ? bi('糊透', 'Burnt') : bi('焦边', 'Scorched')) : labels[p.stage][cn ? 0 : 1];
        return `<button data-pan="${i}" data-hot="${warning}" aria-pressed="${game.activePan === i}">${cn ? '锅' : 'Pan '}${i + 1} · ${state}</button>`;
    }).join('');
    if (markup !== panControlState) {
        element('pans').innerHTML = markup;
        panControlState = markup;
    }
}
const equipmentDialog = document.querySelector('#equipment-dialog');
let benchGame = null, benchScene = null, benchPaused = false, benchPointer = null, benchLast = { x: 0, y: 0 };
const shopDialog = document.querySelector('#shop-dialog');
let previewItem = '';
let resumeAfterShop = false;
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
function stopGesture() { scene.dragging = false; dragging = false; eggDragging = false; foldDragging = false; game.cooking.releaseFold(); game.cooking.releaseEgg(); activePointer = null; game.cooking.endStroke(); }
function begin(tutorial = false) {
    if ((screen === 'service' && (!game.tutorial || tutorial)) || portal?.blocked)
        return;
    screen = 'service';
    pendingDiscard = null;
    stopGesture();
    game = new Game(Math.random, profile, tutorial, !tutorial && profile.days === 1);
    game.started = true;
    game.newCustomer();
    game.spawn = 9;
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
function warmerCard() {
    return ` <section class="equipment-details"><div><h3>${bi('保温台', 'Warming tray')}</h3><p>${bi('装袋后保温时间从 3 秒延长到 15 秒，冷了会影响评分和收入。', 'Keeps bagged orders hot for 15s instead of 3s. Cooler orders earn less and rate lower.')}</p></div><button data-action="warmer" ${!warmerAvailable(game) || (!profile.warmerOwned && profile.wallet < warmerCost) ? 'disabled' : ''}>${profile.warmerOwned ? (profile.warmerOn ? bi('保温已开 · 关闭', 'Warming on · Switch off') : bi('保温已关 · 开启', 'Warming off · Switch on')) : bi('购买保温台 · ¥', 'Buy warming tray · ¥') + warmerCost}</button></section>`;
}
function changeWarmer() {
    if (profile.warmerOwned)
        toggleWarmer(game);
    else if (buyWarmer(game)) {
        sound.start();
        sound.play('coin');
    }
}
function renderShop() {
    const active = game.started && !game.ended;
    const title = bi('装饰与经营', 'Decorate & grow');
    const body = document.querySelector('#shop-body');
    document.querySelector('#shop-title').textContent = title;
    document.querySelector('#shop-close').textContent = bi('返回经营中心', 'Back to management');
    body.innerHTML = `<p class="shop-balance">${bi('钱包', 'Wallet')} ¥${profile.wallet} · ${bi('魅力', 'Charm')} ${charm(profile)} · ${bi('新顾客等待', 'New customer patience')} +${Math.round((patienceMultiplier(profile) - 1) * 100)}%</p>
 ${warmerCard()}
 <p>${profile.shop ? bi('已完成开店目标', 'Shop goal complete') : bi('距离开店还差 ¥', 'Remaining to open: ¥') + Math.max(0, 180 - profile.wallet)}</p><p>${previewItem ? bi('正在预览：', 'Previewing: ') + (getLanguage() === 'zh' ? decorations.find(d => d.id === previewItem)?.zh : decorations.find(d => d.id === previewItem)?.en) : bi('当前摊位', 'Current stall')}</p><canvas id="decor-preview" width="640" height="360" aria-label="${bi('摊位装饰预览', 'Stall decoration preview')}"></canvas><p>${bi('预览不花钱，购买后才扣款。', 'Preview is free. Only buying spends coins.')}</p><p>${bi('魅力每点延长等待 2%，上限 50%；装饰可叠加，卸下后不再加成。', 'Each charm point adds 2% patience, up to 50%. Equipped decorations stack.')}</p>
 <section class="shop-settings"><div><h3>${bi('经营升级', 'Grow your business')}</h3><p>${profile.shop ? bi('已开店：最多五位顾客，每五秒来客。', 'Shop open: five customers, arrivals every five seconds.') : bi('¥180 开店：三位顾客 → 五位，来客更快。', 'Open for ¥180: three → five customers, faster arrivals.')}</p><button data-action="upgrade" ${profile.shop || profile.wallet < 180 ? 'disabled' : ''}>${profile.shop ? bi('已开店', 'Shop opened') : bi('开店 · ¥180', 'Open shop · ¥180')}</button></div>
 </section>

 <h3>${bi('节日活动', 'Festival events')}</h3><p>${bi('可随时选择主题体验，不受现实日期限制。当前主题正确出餐六份，即获限定奖励；进度跨局保留。', 'Choose any theme, regardless of the calendar. Serve six correct orders in a theme for its exclusive reward; progress carries over.')}</p><div class="festival-tabs">${['spring', 'dragon', 'autumn'].map((f, i) => `<button data-festival="${f}" aria-pressed="${profile.festival === f}" ${active ? 'disabled' : ''}>${getLanguage() === 'zh' ? ['春节', '端午', '中秋'][i] : ['Spring Festival', 'Dragon Boat', 'Mid-Autumn'][i]} · ${Math.min(6, profile.events[f])}/6</button>`).join('')}</div>
 <div class="decor-grid">${decorations.filter(d => !d.festival || d.festival === profile.festival).map(d => { const owned = profile.owned.includes(d.id), on = profile.equipped.includes(d.id), reward = d.id.endsWith('-reward'); return `<article><h3>${getLanguage() === 'zh' ? d.zh : d.en}</h3><p>+${d.charm} ${bi('魅力', 'charm')} · ${reward ? bi('活动奖励', 'Event reward') : '¥' + d.cost}</p><button data-preview="${d.id}">${bi('预览', 'Preview')}</button> <button data-item="${d.id}" ${!owned && (reward || profile.wallet < d.cost) ? 'disabled' : ''}>${owned ? (on ? bi('已装上 · 卸下', 'Equipped · Remove') : bi('装上', 'Equip')) : reward ? bi('六份正确订单解锁', 'Unlock: six correct orders') : bi('购买并装上', 'Buy & equip')}</button></article>`; }).join('')}</div>
 <p>${element('save-status').textContent || bi('钱包、装饰和活动进度自动保存在当前浏览器。教程不产生收入或活动进度。', 'Wallet, decorations and events save in this browser. Tutorials do not earn money or event progress.')}</p>`;
    const previewCanvas = document.querySelector('#decor-preview');
    const previewProfile = { ...profile, equipped: [...profile.equipped] };
    if (previewItem && !previewProfile.equipped.includes(previewItem))
        previewProfile.equipped.push(previewItem);
    const previewGame = new Game(() => .5, previewProfile);
    const previewScene = new Scene(previewCanvas);
    copyArtwork(previewScene);
    previewScene.ctx.scale(.5, .5);
    previewGame.started = true;
    previewScene.draw(previewGame, 0);
}
function showShop() { if (screen === 'service')
    return; resumeAfterShop = game.started && !game.ended && !game.paused; game.paused = game.started && !game.ended; stopGesture(); renderShop(); shopDialog.showModal(); toolbar(); }
document.querySelector('#shop-open').addEventListener('click', showShop);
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
function closeShop() { previewItem = ''; shopDialog.close(); if (resumeAfterShop)
    game.paused = false; toolbar(); }
document.querySelector('#shop-close').addEventListener('click', closeShop);
shopDialog.addEventListener('cancel', e => { e.preventDefault(); closeShop(); });
document.querySelector('#shop-body').addEventListener('click', e => {
    const button = e.target.closest('button');
    if (!button || button.disabled)
        return;
    if (button.dataset.preview) {
        previewItem = button.dataset.preview;
        renderShop();
        document.querySelector('#decor-preview').scrollIntoView({ block: 'center', behavior: 'smooth' });
        return;
    }
    const id = button.dataset.item;
    if (id) {
        if (profile.owned.includes(id)) {
            profile.equipped = profile.equipped.includes(id) ? profile.equipped.filter(v => v !== id) : [...profile.equipped, id];
        }
        else
            purchase(profile, id);
    }
    if (button.dataset.action === 'upgrade')
        openShop(profile);
    if (button.dataset.action === 'warmer')
        changeWarmer();
    if (button.dataset.mode === 'classic' || button.dataset.mode === 'tianjin') {
        game.switchMode(button.dataset.mode);
        scene.notify(game.message);
    }
    if ((!game.started || game.ended) && button.dataset.festival)
        profile.festival = button.dataset.festival;
    saveProgress();
    toolbar();
});
function copyArtwork(target) { target.trayFood = scene.trayFood; target.market = scene.market; target.background = scene.background; target.neighbors = scene.neighbors; target.kitchen = scene.kitchen; target.foodAtlas = scene.foodAtlas; target.hands = scene.hands; }
function benchReset() { if (!benchGame)
    return; benchGame.cooking = new Cooking(); benchGame.inventory.stock.batter = 8; benchGame.addFood('batter'); benchPaused = false; benchPointer = null; if (benchScene)
    benchScene.dragging = false; }
function kitchenUpgradeCards() {
    const details = {
        meteredBrush: [bi('定量酱刷', 'Metered sauce brush'), bi('选薄、标准或浓酱。刷到设定量后，刷头会带走后方的湿酱，往前推开。', 'Choose a light, regular or rich coat. At the set dose the brush moves wet sauce forward.')],
        heavyPlate: [bi('厚底匀热锅', 'Heavy griddle plate'), bi('同样约四秒熟，焦边从第 48 秒延后到第 68 秒。', 'Cooks in the same four seconds and delays scorching from 48 to 68 seconds.')],
        supplyCart: [bi('备料推车', 'Supply cart'), bi('老板推车补货，等候从五秒缩短到三秒。', 'The owner brings a cart and restocks in three seconds instead of five.')],
    };
    return kitchenTools.map(id => {
        const owned = profile.kitchenOwned.includes(id), on = profile.kitchenEnabled.includes(id), price = kitchenPrices[id], [name, desc] = details[id];
        const label = owned ? (on ? bi('已开启 · 关闭', 'On · Disable') : bi('已关闭 · 开启', 'Off · Enable')) : bi('购买', 'Buy') + ' · ¥' + price;
        const dose = id === 'meteredBrush' && on ? `<label class="brush-dose">${bi('每张出酱量', 'Dose per pancake')} <select id="brush-dose">${[bi('薄酱', 'Light'), bi('标准', 'Regular'), bi('浓酱', 'Rich')].map((s, i) => `<option value="${i + 1}" ${profile.brushSetting === i + 1 ? 'selected' : ''}>${s}</option>`).join('')}</select></label>` : '';
        return `<section class="equipment-details"><div><h3>${name}</h3><p>${desc}</p>${dose}</div><button data-kitchen="${id}" ${owned ? 'aria-pressed="' + on + '"' : ''} ${!owned && profile.wallet < price ? 'disabled' : ''}>${label}</button></section>`;
    }).join('');
}
function renderEquipment() {
    if (!benchGame) {
        benchGame = new Game(() => .5, { ...profile, owned: [...profile.owned], equipped: [...profile.equipped], events: { ...profile.events }, rotorOwned: true, rotorOn: true });
        benchGame.started = true;
        benchReset();
    }
    benchPointer = null;
    benchGame.cooking.endStroke();
    const owned = profile.rotorOwned, canBuy = equipmentPreparation(game) && !owned && profile.wallet >= rotorEquipment.cost, auto = benchGame.profile.rotorOn;
    document.querySelector('#equipment-title').textContent = bi('厨具升级屋', 'Equipment workshop');
    document.querySelector('#equipment-close').textContent = bi('返回经营中心', 'Back to management');
    document.querySelector('#equipment-body').innerHTML = `<p class="shop-balance">${bi('钱包', 'Wallet')} ¥${profile.wallet}</p>
 ${warmerCard()}
 <section class="equipment-details"><div><h3>${bi('自动旋转刮板', 'Rotating spreader')}</h3><p>${bi('当前等级', 'Current level')} ${owned ? '1' : '0'} → ${bi('试用外观 Lv.1', 'Trial appearance Lv.1')} · ${bi('钱包', 'Wallet')} ¥${profile.wallet}</p><p>${bi('约四秒自动绕圈摊糊；腾出手接单、补货和拦夹子。打蛋、配料和折叠由你完成。', 'Circles the batter in about four seconds, freeing your hand for customers, restock and claws. Eggs, fillings and folding stay yours.')}</p></div><div><button id="buy-rotor" ${canBuy ? '' : 'disabled'}>${owned ? bi('已安装 Lv.1', 'Installed Lv.1') : bi('确认升级 · ¥', 'Confirm upgrade · ¥') + rotorEquipment.cost}</button> <button id="rotor-switch" aria-pressed="${owned && profile.rotorOn}" ${owned && equipmentPreparation(game) ? '' : 'disabled'}>${profile.rotorOn ? bi('下次营业：自动开启', 'Next service: automatic ON') : bi('下次营业：手动制作', 'Next service: manual')}</button><p>${owned ? bi('开关与设备自动保存；教程始终手动。', 'Ownership and switch save automatically. Tutorial stays manual.') : bi('还差 ¥', 'Need ¥') + Math.max(0, rotorEquipment.cost - profile.wallet)}</p></div></section>
 <section class="equipment-details"><div><h3>${bi('加装煎锅', 'Extra griddle')}</h3><p>${bi('已有 ' + profile.panCount + ' 口锅。切换时，每张饼继续在自己的锅上制作。', 'Installed: ' + profile.panCount + '. Each pancake stays on its own griddle.')}</p></div><button id="buy-pan" ${profile.panCount >= 3 || profile.wallet < panPrices[profile.panCount - 1] ? 'disabled' : ''}>${profile.panCount >= 3 ? bi('已装满', 'Fully installed') : bi('加一口锅', 'Add griddle') + ' · ¥' + panPrices[profile.panCount - 1]}</button></section>
 <section class="equipment-details"><div><h3>${bi('定时翻面器', 'Timed flipper')}</h3><p>${bi('订单所需鸡蛋摊匀后，等三秒自动翻面。可提前手动翻面。', 'After the ordered eggs are spread, wait three seconds for a flip, or flip by hand.')}</p></div><button id="flipper" ${!profile.flipperOwned && profile.wallet < flipperPrice ? 'disabled' : ''}>${profile.flipperOwned ? (profile.flipperOn ? bi('自动已开 · 关闭', 'On · Disable') : bi('手动 · 开启自动', 'Off · Enable')) : bi('购买', 'Buy') + ' · ¥' + flipperPrice}</button></section>
 ${kitchenUpgradeCards()}
 <h3>${bi('免费比较手动 / 自动', 'Compare manual / automatic for free')}</h3><p>${bi('下方仅是摊糊试用台，不会购买设备、花钱、消耗真实库存或产生收入。可暂停观察，倒面糊重试。', 'This batter-only trial does not buy equipment, spend money, use real stock or earn income. Pause to inspect; pour again to retry.')}</p><canvas id="equipment-preview" width="1280" height="720" aria-label="${bi('旋转刮板免费试用台', 'Free rotating-spreader trial')}"></canvas>
 <div class="bench-controls" role="group" aria-label="${bi('选择试用方式', 'Choose trial method')}"><button id="bench-auto" aria-pressed="${auto}">${bi('自动试用', 'Try automatic')}</button><button id="bench-manual" aria-pressed="${!auto}">${bi('手动试用', 'Try manual')}</button><button id="bench-pour">${bi('倒面糊重试', 'Pour and retry')}</button><button id="bench-pause">${benchPaused ? bi('继续试用', 'Resume trial') : bi('暂停试用', 'Pause trial')}</button></div><p id="bench-status" role="status"></p>`;
    const el = document.querySelector('#equipment-preview');
    benchScene = new Scene(el);
    copyArtwork(benchScene);
    const point = (e) => { const r = el.getBoundingClientRect(); return { x: (e.clientX - r.left) * 1280 / r.width, y: (e.clientY - r.top) * 720 / r.height }; };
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
        return; benchGame.profile.rotorOn = auto; benchReset(); renderEquipment(); };
    document.querySelector('#bench-auto').addEventListener('click', () => select(true));
    document.querySelector('#bench-manual').addEventListener('click', () => select(false));
    document.querySelector('#bench-pour').addEventListener('click', () => { benchReset(); renderEquipment(); });
    document.querySelector('#bench-pause').addEventListener('click', () => { benchPaused = !benchPaused; renderEquipment(); });
    document.querySelector('#buy-rotor').addEventListener('click', () => { if (buyRotor(game)) {
        saveProgress();
        sound.start();
        sound.play('coin');
        benchReset();
        renderEquipment();
        if (benchScene)
            benchScene.upgradeAge = 1.2;
    } });
    document.querySelector('#rotor-switch').addEventListener('click', () => { if (setRotor(game, !profile.rotorOn)) {
        saveProgress();
        renderEquipment();
    } });
    equipmentDialog.querySelector('[data-action=warmer]').onclick = () => { changeWarmer(); saveProgress(); toolbar(); };
    element('buy-pan').addEventListener('click', () => { if (buyPan(game)) {
        saveProgress();
        toolbar();
    } });
    element('flipper').addEventListener('click', () => { if (profile.flipperOwned ? setFlipper(game, !profile.flipperOn) : buyFlipper(game)) {
        saveProgress();
        toolbar();
    } });
    document.querySelectorAll('[data-kitchen]').forEach(button => button.onclick = () => { if (changeKitchenTool(game, button.dataset.kitchen)) {
        saveProgress();
        renderEquipment();
    } });
    const dose = document.querySelector('#brush-dose');
    if (dose)
        dose.onchange = () => { if (setBrushDose(game, Number(dose.value)))
            saveProgress(); };
    updateBenchStatus();
    benchScene.drawWorkshop(benchGame, 0);
}
function updateBenchStatus() { if (!benchGame)
    return; const message = benchScene && benchScene.upgradeAge > 0 ? bi('正在安装旋转刮板…', 'Installing the rotating spreader…') : benchPaused ? bi('试用已暂停，面糊与设备保持当前位置', 'Trial paused: batter and machine stay in place') : benchGame.cooking.stage === 'egg' ? bi('摊好了！可以换一种方式比较，或倒面糊重试。', 'Batter spread! Compare the other method, or pour again.') : benchGame.profile.rotorOn ? bi('正在自动摊糊，等待刮板绕完一圈', 'Spreading automatically; let the blade complete its circle') : bi('按住试用铁板绕圈摊开面糊', 'Hold and circle the trial griddle to spread the batter'); const status = document.querySelector('#bench-status'); if (status && status.textContent !== message)
    status.textContent = message; }
function closeEquipment() { equipmentDialog.close(); benchGame = null; benchScene = null; benchPointer = null; benchPaused = false; toolbar(); }
document.querySelector('#equipment-open').addEventListener('click', () => { if (!equipmentPreparation(game))
    return; stopGesture(); sound.start(); renderEquipment(); equipmentDialog.showModal(); });
document.querySelector('#equipment-close').addEventListener('click', closeEquipment);
equipmentDialog.addEventListener('cancel', e => { e.preventDefault(); closeEquipment(); });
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
            success = game.cooking.flip();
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
            game.message = success ? '叮！夹子收回去，想吃得先点单！' : game.message;
            sound.play('flip');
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
    const p = position(e);
    if (activePointer !== null && activePointer !== e.pointerId)
        return;
    scene.pointer = p;
    const canCook = game.started && !game.ended && !game.paused;
    if (foldDragging && canCook && game.cooking.pullFold(p.x, p.y)) {
        foldDragging = false;
        game.message = '折好了，装进纸袋吧';
        scene.notify(game.message);
        sound.play('fold');
    }
    const eggPull = p.x - (game.cooking.eggGrabX ?? p.x);
    if (eggDragging && canCook && game.cooking.pullEgg(p.x, p.y, game.inventory)) {
        eggDragging = false;
        scene.dropEgg(game.cooking, eggPull);
        game.message = '鸡蛋落到饼上了，从蛋黄开始摊匀';
        scene.notify(game.message);
        sound.play('eggDrop');
    }
    if (dragging && canCook) {
        if (insideGriddle(p.x, p.y))
            game.cooking.drag(p.x, p.y, Math.min(65, Math.hypot(p.x - last.x, p.y - last.y)));
        else
            game.cooking.endStroke();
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
    if (equipmentDialog.open) {
        benchPaused = true;
        renderEquipment();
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
            if (benchScene.upgradeAge <= 0) {
                tickRotor(benchGame, dt);
                benchGame.cooking.tick(dt);
            }
            benchScene.drawWorkshop(benchGame, dt);
            updateBenchStatus();
        }
        if (screen === 'service') {
            if (game.ended && !saved)
                settle();
            else if (!game.paused) {
                const wasRefilling = game.inventory.refill > 0;
                game.tick(dt);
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
