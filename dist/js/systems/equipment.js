export const rotorEquipment = { id: 'rotor', cost: 90, secondsPerTurn: 3.2 };
export const warmerCost = 12;
export function warmerAvailable(g) { return equipmentPreparation(g); }
export function buyWarmer(g) {
    const p = g.profile;
    if (!warmerAvailable(g) || p.warmerOwned || !Number.isFinite(p.wallet) || p.wallet < warmerCost)
        return false;
    p.wallet -= warmerCost;
    p.warmerOwned = true;
    p.warmerOn = true;
    return true;
}
export function toggleWarmer(g) {
    if (!warmerAvailable(g) || !g.profile.warmerOwned)
        return false;
    g.profile.warmerOn = !g.profile.warmerOn;
    return true;
}
export function equipmentPreparation(g) { return g.ended || (!g.tutorial && !g.started); }
export function buyRotor(g) {
    const p = g.profile;
    if (!equipmentPreparation(g) || p.rotorOwned || !Number.isFinite(p.wallet) || p.wallet < rotorEquipment.cost)
        return false;
    p.wallet -= rotorEquipment.cost;
    p.rotorOwned = true;
    p.rotorOn = true;
    return true;
}
export function setRotor(g, on) { if (!equipmentPreparation(g) || !g.profile.rotorOwned)
    return false; g.profile.rotorOn = on; return true; }
export function rotorWorking(g, p = g.cooking) { return !!(g.profile.rotorOwned && g.profile.rotorOn && !g.tutorial && p.stage === 'batter'); }
export function tickRotor(g, dt, p = g.cooking) {
    if (!g.started || g.ended || g.paused || !Number.isFinite(dt) || dt <= 0)
        return;
    dt = Math.min(dt, .1);
    const working = rotorWorking(g, p);
    p.rotorDeploy = Math.min(1, Math.max(0, p.rotorDeploy + (working ? 1 : -1) * dt * 3));
    if (!working || p.rotorDeploy < 1)
        return;
    p.rotorAngle += dt * Math.PI * 2 / rotorEquipment.secondsPerTurn;
    // The moving blade uses the same local spreading rule as the player's tool.
    p.spreadBatter(640 + Math.cos(p.rotorAngle) * 135, 505 + Math.sin(p.rotorAngle) * 58, dt * 135);
}
export const panPrices = [65, 185];
export const flipperPrice = 145;
export function buyPan(g) {
    const profile = g.profile, cost = panPrices[profile.panCount - 1];
    if (!equipmentPreparation(g) || cost === undefined || profile.wallet < cost)
        return false;
    profile.wallet -= cost;
    profile.panCount++;
    return true;
}
export function buyFlipper(g) {
    const profile = g.profile;
    if (!equipmentPreparation(g) || profile.flipperOwned || profile.wallet < flipperPrice)
        return false;
    profile.wallet -= flipperPrice;
    profile.flipperOwned = true;
    profile.flipperOn = true;
    return true;
}
export function setFlipper(g, on) {
    if (!equipmentPreparation(g) || !g.profile.flipperOwned)
        return false;
    g.profile.flipperOn = on;
    return true;
}
export const kitchenPrices = { meteredBrush: 32, heavyPlate: 68, supplyCart: 48, swatter: 58 };
export function changeKitchenTool(g, id) {
    if (!equipmentPreparation(g))
        return false;
    const p = g.profile, price = kitchenPrices[id];
    if (!p.kitchenOwned.includes(id)) {
        if (!Number.isFinite(price) || !Number.isFinite(p.wallet) || p.wallet < price)
            return false;
        p.wallet -= price;
        p.kitchenOwned.push(id);
        p.kitchenEnabled.push(id);
    }
    else if (p.kitchenEnabled.includes(id))
        p.kitchenEnabled = p.kitchenEnabled.filter(item => item !== id);
    else
        p.kitchenEnabled.push(id);
    return true;
}
export function setBrushDose(g, value) {
    if (!equipmentPreparation(g) || !g.profile.kitchenEnabled.includes('meteredBrush') || (value !== 1 && value !== 2 && value !== 3))
        return false;
    g.profile.brushSetting = value;
    return true;
}
