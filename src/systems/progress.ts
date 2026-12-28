import {CounterSave,servicePlan} from './neighborhood.js';
import {Neighborhood,readNeighborhood} from './neighborhood.js';
import {GoalRecord,readGoal} from './closing.js';
import {RegularBook,freshRegulars,readRegulars,validRegulars} from './regulars.js';
export type Festival='spring'|'dragon'|'autumn';
export type Mode='classic'|'tianjin';
export const kitchenTools=['meteredBrush','heavyPlate','supplyCart','swatter'] as const;
export type KitchenTool=typeof kitchenTools[number];
export interface Profile {
 tomorrow?:GoalRecord;
 firstTraceSeen?:boolean;
 counter?:CounterSave;
 carryStreak?:number;
 regulars:RegularBook;
 version:1;story:Neighborhood;recordStreak:number;brushSetting:1|2|3;kitchenOwned:KitchenTool[];kitchenEnabled:KitchenTool[];wallet:number;shop:boolean;owned:string[];equipped:string[];festival:Festival;events:Record<Festival,number>;mode:Mode;days:number;tutorial:boolean;rotorOwned:boolean;rotorOn:boolean;warmerOwned:boolean;warmerOn:boolean;panCount:number;flipperOwned:boolean;flipperOn:boolean;
}
export const decorations=[
 {id:'sign',zh:'手写招牌',en:'Hand-painted sign',cost:35,charm:2,festival:''},
 {id:'plant',zh:'桌边绿植',en:'Counter plants',cost:60,charm:3,festival:''},
 {id:'awning',zh:'暖色遮阳棚',en:'Warm canvas awning',cost:100,charm:5,festival:''},
 {id:'spring',zh:'春节限定 · 红灯笼',en:'Spring Festival · Lanterns',cost:45,charm:4,festival:'spring'},
 {id:'dragon',zh:'端午限定 · 粽叶挂饰',en:'Dragon Boat · Leaf charms',cost:45,charm:4,festival:'dragon'},
 {id:'autumn',zh:'中秋限定 · 月兔灯',en:'Mid-Autumn · Moon lantern',cost:45,charm:4,festival:'autumn'},
 {id:'spring-reward',zh:'春节奖励 · 福字',en:'Spring reward · Fortune',cost:0,charm:3,festival:'spring'},
 {id:'dragon-reward',zh:'端午奖励 · 彩绳',en:'Dragon Boat reward · Ribbons',cost:0,charm:3,festival:'dragon'},
 {id:'autumn-reward',zh:'中秋奖励 · 星灯',en:'Mid-Autumn reward · Stars',cost:0,charm:3,festival:'autumn'}
] as const;
export function freshProfile():Profile{return {version:1,firstTraceSeen:false,story:readNeighborhood(),recordStreak:0,brushSetting:2,kitchenOwned:[],kitchenEnabled:[],wallet:0,shop:false,owned:[],equipped:[],festival:'spring',events:{spring:0,dragon:0,autumn:0},mode:'classic',days:1,tutorial:false,rotorOwned:false,rotorOn:false,warmerOwned:false,warmerOn:false,panCount:1,flipperOwned:false,flipperOn:false,
 regulars:freshRegulars(),
};}
export function restoreProfile(raw:string|null):Profile{const p=freshProfile();try{const v=JSON.parse(raw||'null');if(!v||v.version!==1)return p;p.firstTraceSeen=v.firstTraceSeen!==false;const n=(x:unknown)=>typeof x==='number'&&Number.isFinite(x)?Math.min(1e8,Math.max(0,Math.floor(x))):0;p.story=readNeighborhood(v.story);p.brushSetting=v.brushSetting===1||v.brushSetting===3?v.brushSetting:2;p.kitchenOwned=kitchenTools.filter(id=>Array.isArray(v.kitchenOwned)&&v.kitchenOwned.includes(id));p.kitchenEnabled=p.kitchenOwned.filter(id=>Array.isArray(v.kitchenEnabled)&&v.kitchenEnabled.includes(id));p.wallet=n(v.wallet);p.recordStreak=n(v.recordStreak);p.panCount=Math.min(3,Math.max(1,n(v.panCount)));p.flipperOwned=v.flipperOwned===true;p.flipperOn=p.flipperOwned&&v.flipperOn===true;p.rotorOwned=v.rotorOwned===true;p.rotorOn=p.rotorOwned&&v.rotorOn===true;p.warmerOwned=v.warmerOwned===true;p.warmerOn=p.warmerOwned&&v.warmerOn===true;p.shop=v.shop===true;p.days=Math.max(1,n(v.days));p.tutorial=v.tutorial===true;p.mode=v.mode==='tianjin'?'tianjin':'classic';p.festival=['spring','dragon','autumn'].includes(v.festival)?v.festival:'spring';p.owned=Array.isArray(v.owned)?[...new Set<string>(v.owned.filter((id:unknown)=>decorations.some(d=>d.id===id)))]:[];p.equipped=Array.isArray(v.equipped)?[...new Set<string>(v.equipped.filter((id:string)=>p.owned.includes(id)))]:[];for(const f of ['spring','dragon','autumn'] as Festival[])p.events[f]=n(v.events?.[f]);
 if(v.counter&&typeof v.counter==='object'){
  const plan=servicePlan({...p,counter:v.counter}),extra=plan.bits&plan.extraMask;
  if(extra||plan.origin!==p.days)p.counter={day:p.days,phase:plan.phase,extra,origin:plan.origin};
 }
 if(n(v.carryStreak))p.carryStreak=Math.min(p.recordStreak,n(v.carryStreak));
 p.regulars=readRegulars(v.regulars,p.days);
 const tomorrow=readGoal(v.tomorrow);
 if(tomorrow)p.tomorrow=tomorrow;
 return p;
 }catch{return p;}
}
export function charm(p:Profile){return decorations.filter(d=>p.equipped.includes(d.id)).reduce((sum,d)=>sum+d.charm,0);}
export function patienceMultiplier(p:Profile){return 1+Math.min(50,charm(p)*2)/100;}
export function purchase(p:Profile,id:string){const d=decorations.find(d=>d.id===id);if(!d||p.owned.includes(id)||d.id.endsWith('-reward')||p.wallet<d.cost||(d.festival&&d.festival!==p.festival))return false;p.wallet-=d.cost;p.owned.push(id);p.equipped.push(id);return true;}
export function openShop(p:Profile){if(p.shop||p.wallet<180)return false;p.wallet-=180;p.shop=true;return true;}
export function rewardService(p:Profile,earned:number,correct:boolean){
 p.wallet+=earned;
 if(!correct)return;
 const id=p.festival+'-reward';
 if(++p.events[p.festival]>=6&&!p.owned.includes(id)){
  p.owned.push(id);p.equipped.push(id);return id;
 }
}

// A second local copy protects the most recent completed transaction, not a live pan.
const progressKey='jianbing-legend:progress';
const backupKey=progressKey+':backup';
type ProfileStorage=Pick<Storage,'getItem'|'setItem'>;
function snapshotState(raw:string|null){
 if(raw===null)return 'empty';
 try{
  const value=JSON.parse(raw);
  if(Number.isInteger(value?.version)&&value.version>1)return 'newer';
  if(value?.version===1&&Number.isFinite(value.wallet)&&value.wallet>=0)return 'ok';
 }catch{}
 return 'invalid';
}
export class ProfileStore {
 private storage?:ProfileStorage;
 private expected:string|null=null;
 status:'ok'|'restored'|'unavailable'|'invalid'|'newer'|'changed'|'no-backup'='ok';
 readonly profile:Profile;
 constructor(getStorage:()=>ProfileStorage){
  let raw:string|null=null;
  try{
   this.storage=getStorage();
   raw=this.expected=this.storage.getItem(progressKey);
   const state=snapshotState(raw);
   if(state==='ok'&&raw){
    // An otherwise intact save can have a damaged house-special field.
    // Keep its newer sales. Restore only a matching day's actual choice.
    const record=JSON.parse(raw),day=record.story;
    // The calendar stamp is idempotent even when the primary guest
    // notebook is damaged. Never copy a wallet or a different day's target.
    if(!validRegulars(record.regulars,record.days)){
     const copy=this.storage.getItem(backupKey);
     if(copy&&snapshotState(copy)==='ok'){
      const old=JSON.parse(copy);
      if(old.days===record.days&&validRegulars(old.regulars,old.days)&&
         old.regulars.lastStampDay>=readRegulars(record.regulars,record.days).lastStampDay){
       record.regulars=old.regulars;raw=JSON.stringify(record);this.status='restored';
      }
     }
    }
    if(day&&day.signature!=='crisp'&&day.signature!=='egg'){
     const backup=this.storage.getItem(backupKey);
     if(backup&&snapshotState(backup)==='ok'){
      const old=JSON.parse(backup).story;
      if(old&&old.step===day.step&&(old.signature==='crisp'||old.signature==='egg')){
       day.signature=old.signature;raw=JSON.stringify(record);this.status='restored';
      }
     }
    }
   }else if(state==='newer')this.status='newer';
   else if(state!=='ok'){
    const backup=this.storage.getItem(backupKey);
    if(snapshotState(backup)==='ok'){
     raw=backup;this.status='restored';
    }else if(state==='invalid'||backup!==null)this.status='invalid';
   }
  }catch{this.status='unavailable';this.storage=undefined;}
  this.profile=restoreProfile(raw);
 }
 save(){
  if(!this.storage||this.status==='invalid'||this.status==='newer'||this.status==='changed')return false;
  const raw=JSON.stringify(this.profile);
  try{
   // Another tab may have completed a day since this copy was loaded.
   if(this.storage.getItem(progressKey)!==this.expected){this.status='changed';return false;}
   if(raw===this.expected&&this.status==='ok')return true;
   this.storage.setItem(progressKey,raw);
   this.expected=raw;this.status='ok';
  }catch{this.status='unavailable';return false;}
  try{this.storage.setItem(backupKey,raw);}catch{this.status='no-backup';}
  return true;
 }
}
