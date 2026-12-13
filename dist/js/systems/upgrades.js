import { getLanguage } from '../i18n.js';
import { decorations, openShop, patienceMultiplier, purchase } from './progress.js';
import { rotorEquipment, buyRotor, setRotor, equipmentPreparation, buyWarmer, toggleWarmer, warmerCost, buyPan, panPrices, buyFlipper, setFlipper, flipperPrice, changeKitchenTool, kitchenPrices } from './equipment.js';
export function upgradeItems(g, room) {
    const p = g.profile, cn = getLanguage() === 'zh', say = (zh, en) => cn ? zh : en;
    if (room === 'shop') {
        const items = [{
                id: 'shop', name: say('街角小店', 'Corner shop'), label: say('开店', 'Shop'), cost: 180,
                description: say('接待位从 3 个增加到 5 个。每 5 秒来一位新顾客。', 'Serve up to five guests instead of three. New guests arrive every 5s.'),
                owned: p.shop, active: p.shop, toggle: false
            }];
        for (const d of decorations) {
            if (d.festival && d.festival !== p.festival)
                continue;
            const reward = d.id.endsWith('-reward'), active = p.equipped.includes(d.id);
            // Older saves may record the completed festival without its reward ID.
            const owned = p.owned.includes(d.id) || (reward && p.events[p.festival] >= 6);
            const equipped = active ? p.equipped : [...p.equipped, d.id];
            const patience = Math.round((patienceMultiplier({ ...p, equipped }) - 1) * 100);
            const label = (cn ? d.zh : d.en).split(' · ').pop();
            // Keep names short on the scene. Details and accessible names use the full title.
            const short = cn ? label : { plant: 'Plants', sign: 'Sign', awning: 'Awning', autumn: 'Moon lamp' }[d.id] || label;
            items.push({ id: d.id, name: label, label: short, cost: d.cost, owned, active, toggle: true, reward, charm: d.charm,
                requirement: reward && !owned ? say('正确出餐 ', 'Correct orders ') + Math.min(6, p.events[p.festival]) + '/6' : undefined,
                description: reward && !owned ? say('本节日正确出餐 6 份后免费挂上。', 'Serve 6 correct orders this festival to unlock it for free.') :
                    say('魅力 +' + d.charm + '。装上后新顾客耐心共增加 ' + patience + '%（上限 50%）。', '+' + d.charm + ' charm. Total patience with this item is +' + patience + '% (max 50%).') });
        }
        return items;
    }
    const installed = (id) => ({
        cost: kitchenPrices[id], owned: p.kitchenOwned.includes(id), active: p.kitchenEnabled.includes(id), toggle: true
    });
    return [
        { id: 'warmer', name: say('保温台', 'Warming tray'), label: say('保温台', 'Warmer'), cost: warmerCost, owned: p.warmerOwned, active: p.warmerOn, toggle: true,
            description: say('装袋后保温 15 秒，原本只有 3 秒。忙着做下一张也能留住热度。', 'Keeps a packed order hot for 15s instead of 3s while you make the next one.') },
        { id: 'rotor', name: say('自动旋转刮板', 'Rotating spreader'), label: say('自动摊糊', 'Spreader'), cost: rotorEquipment.cost, owned: p.rotorOwned, active: p.rotorOn, toggle: true,
            description: say('倒糊后约 4 秒自动摊开。打蛋、刷酱和折饼仍由你来。', 'Spreads batter in about 4s. Crack eggs, brush sauce and fold by hand.') },
        { id: 'flipper', name: say('自动翻面铲', 'Auto flipper'), label: say('自动翻面', 'Flipper'), cost: flipperPrice, owned: p.flipperOwned, active: p.flipperOn, toggle: true,
            description: say('摊匀面糊和订单要求的全部鸡蛋，立即翻面。小料翻面后也能加。', 'Flips as soon as the batter and all ordered eggs are spread. You can still add herbs and sesame.') },
        { id: 'swatter', name: say('自动苍蝇拍', 'Auto swatter'), label: say('苍蝇拍', 'Swatter'), ...installed('swatter'),
            description: say('啪！自动拍回偷吃的夹子，保护全部食材。关闭后可手动拦截。', 'Swats away sneaky tongs before they take any food. Turn it off to guard the counter by hand.') },
        { id: 'pan2', name: say('第二口煎锅', 'Second griddle'), label: say('二号锅', 'Pan 2'), cost: panPrices[0], owned: p.panCount >= 2, active: p.panCount >= 2, toggle: false,
            description: say('能同时做两张饼。切换煎锅时，订单跟着原来的锅。', 'Cook two pancakes at once. Each griddle keeps its own order.') },
        { id: 'heavyPlate', name: say('厚底匀热锅', 'Heavy griddle'), label: say('厚底锅', 'Thick plate'), ...installed('heavyPlate'),
            description: say('所有煎锅约 4 秒就熟，焦边从第 48 秒推迟到第 68 秒。', 'All pans cook in 4s. Scorching starts at 68s instead of 48s.') },
        { id: 'pan3', name: say('第三口煎锅', 'Third griddle'), label: say('三号锅', 'Pan 3'), cost: panPrices[1], owned: p.panCount >= 3, active: p.panCount >= 3, toggle: false,
            requirement: p.panCount < 2 ? say('先装二号锅', 'Install Pan 2 first') : undefined,
            description: say('再添一个独立锅位。三口锅同时加热，注意每张饼的火候。', 'Cook on three griddles. Watch the heat on each one.') },
        { id: 'supplyCart', name: say('备料推车', 'Supply cart'), label: say('补货车', 'Cart'), ...installed('supplyCart'),
            description: say('点老板补货，推车 3 秒送到。每趟省下 2 秒。', 'Tap the owner to restock in 3s. Saves 2s on every trip.') },
        { id: 'meteredBrush', name: say('定量酱刷', 'Metered brush'), label: say('定量刷', 'Brush'), ...installed('meteredBrush'),
            description: say('刷够一份就停出酱，继续拖动只把湿酱推匀。', 'Stops adding sauce at your chosen dose. Keep brushing to spread it.') },
    ];
}
// Recheck ownership, prerequisites and price at confirmation. A stale Buy cannot switch an item off.
export function applyUpgrade(g, room, id, action) {
    if (!equipmentPreparation(g))
        return false;
    const item = upgradeItems(g, room).find(v => v.id === id);
    if (!item || item.requirement)
        return false;
    const p = g.profile, buy = action === 'buy';
    if (buy) {
        if (item.owned || item.reward || !Number.isFinite(p.wallet) || p.wallet < item.cost)
            return false;
    }
    else if (!item.owned || !item.toggle || action !== (item.active ? 'disable' : 'enable'))
        return false;
    switch (id) {
        case 'warmer': return buy ? buyWarmer(g) : toggleWarmer(g);
        case 'rotor': return buy ? buyRotor(g) : setRotor(g, !p.rotorOn);
        case 'flipper': return buy ? buyFlipper(g) : setFlipper(g, !p.flipperOn);
        case 'pan2':
        case 'pan3': return buy && buyPan(g);
        case 'swatter':
        case 'meteredBrush':
        case 'heavyPlate':
        case 'supplyCart': return changeKitchenTool(g, id);
        case 'shop': return buy && openShop(p);
        default:
            if (buy)
                return purchase(p, id);
            if (item.reward && !p.owned.includes(id))
                p.owned.push(id);
            p.equipped = item.active ? p.equipped.filter(k => k !== id) : [...p.equipped, id];
            return true;
    }
}
