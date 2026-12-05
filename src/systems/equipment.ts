import type {Cooking,Game} from './game.js';

export const rotorEquipment={id:'rotor',cost:90,secondsPerTurn:3.2} as const;
export const warmerCost=12;
export function warmerAvailable(g:Game){return equipmentPreparation(g);}
export function buyWarmer(g:Game){
 const p=g.profile;
 if(g.tutorial||!warmerAvailable(g)||p.warmerOwned||!Number.isFinite(p.wallet)||p.wallet<warmerCost)return false;
 p.wallet-=warmerCost;p.warmerOwned=true;p.warmerOn=true;return true;
}
export function toggleWarmer(g:Game){
 if(g.tutorial||!warmerAvailable(g)||!g.profile.warmerOwned)return false;
 g.profile.warmerOn=!g.profile.warmerOn;return true;
}
export function equipmentPreparation(g:Game){return !g.started||g.ended;}
export function buyRotor(g:Game){
 const p=g.profile;
 if(!equipmentPreparation(g)||p.rotorOwned||!Number.isFinite(p.wallet)||p.wallet<rotorEquipment.cost)return false;
 p.wallet-=rotorEquipment.cost;p.rotorOwned=true;p.rotorOn=true;return true;
}
export function setRotor(g:Game,on:boolean){if(!equipmentPreparation(g)||!g.profile.rotorOwned)return false;g.profile.rotorOn=on;return true;}
export function rotorWorking(g:Game,p:Cooking=g.cooking){return !!(g.profile.rotorOwned&&g.profile.rotorOn&&!g.tutorial&&p.stage==='batter');}
export function tickRotor(g:Game,dt:number,p:Cooking=g.cooking){
 if(!g.started||g.ended||g.paused||!Number.isFinite(dt)||dt<=0)return;dt=Math.min(dt,.1);
 const working=rotorWorking(g,p);
 p.rotorDeploy=Math.min(1,Math.max(0,p.rotorDeploy+(working?1:-1)*dt*3));
 if(!working||p.rotorDeploy<1)return;
 p.rotorAngle+=dt*Math.PI*2/rotorEquipment.secondsPerTurn;
 // The moving blade uses the same local spreading rule as the player's tool.
 p.spreadBatter(640+Math.cos(p.rotorAngle)*135,505+Math.sin(p.rotorAngle)*58,dt*135);
}

export const panPrices=[65,185] as const;
export const flipperPrice=145;
export function buyPan(g:Game){
 const profile=g.profile,cost=panPrices[profile.panCount-1];
 if(!equipmentPreparation(g)||g.tutorial||cost===undefined||profile.wallet<cost)return false;
 profile.wallet-=cost;profile.panCount++;return true;
}
export function buyFlipper(g:Game){
 const profile=g.profile;
 if(!equipmentPreparation(g)||g.tutorial||profile.flipperOwned||profile.wallet<flipperPrice)return false;
 profile.wallet-=flipperPrice;profile.flipperOwned=true;profile.flipperOn=true;return true;
}
export function setFlipper(g:Game,on:boolean){
 if(!equipmentPreparation(g)||!g.profile.flipperOwned)return false;
 g.profile.flipperOn=on;return true;
}
