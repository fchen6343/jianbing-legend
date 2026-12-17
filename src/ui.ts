import {rotorWorking} from './systems/equipment.js';
import {Game,Cooking,Food,foods,cookTimes,isPlain,theftReach,foldTarget,missingBrush} from './systems/game.js';
import {receiptLine} from './systems/receipt.js';
export {foldTarget};
export function coatingStatus(p:Cooking,zh:boolean){
 const egg=p.stage==='egg'&&p.eggLayers.length;
 const sauce=['flipped','folding','folded'].includes(p.stage)&&p.activeSauce;
 if(!egg&&!sauce&&p.stage!=='batter')return null;
 const value=egg?p.eggSpread:sauce?p.sauce:p.spread;
 const label=egg?(zh?'摊蛋':'Egg'):sauce?(zh?'刷酱':'Sauce'):(zh?'面糊':'Batter');
 const missing=sauce&&value===1&&missingBrush(p);
 const text=label+' '+Math.floor(value*100)+'%'+(missing?(missing==='chili'?(zh?' · 还缺辣':' · Add chili'):(zh?' · 还缺甜':' · Add sweet')):value===1?' ✓':'');
 return {text,value};
}
export function coatingReview(r:NonNullable<Game['reaction']>,zh:boolean){
 const {egg,sauce,full}=r.craft;
 if(full||(!r.points&&(!r.earned||r.receipt.deductions.some(d=>d.reason!=='cold'))))return '';
 const gaps:string[]=[];
 if(egg!==null&&egg<1)gaps.push((zh?'蛋 ':'Egg ')+Math.floor(100*egg)+'%');
 if(sauce!==null&&sauce<1)gaps.push((zh?'酱 ':'Sauce ')+Math.floor(100*sauce)+'%');
 if(!gaps.length&&sauce===1)return zh?'双酱各刷一笔':'Brush with both sauces';
 return gaps.join(' · ');
}
export function serviceLine(g:Game,r:NonNullable<Game['reaction']>,zh:boolean){
 if(!g.rush)return receiptLine(r,zh);
 if(!r.points)return zh?'本单 0 分 · 再来一张！':'0 points · Try the next one!';
 const combo=Math.min(5,g.rush.chain-1)*10,skill=r.craft.full?50:0,speed=r.points-100-combo-skill;
 return ['+'+r.points+(zh?' 分':' pts'),skill?(zh?'涂满 +50':'Full +50'):'',speed?(zh?'快手 +':'Speed +')+speed:'',combo?(zh?'连单 +':'Chain +')+combo:''].filter(Boolean).join(' · ');
}
export function serviceStats(g:Game,step:number,zh:boolean):[string,string][]{
 const seconds=Math.ceil(g.time);
 const clock=Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
 if(g.rush)return [[zh?'挑战得分':'Rush score',String(g.rush.score)],['剩余时间',g.rushLive?clock:zh?'倒糊开表':'Pour to start'],[zh?'连续出餐':'Chain','×'+g.rush.chain]];
 return [['今日收入','¥ '+g.money],[g.tutorial?'新手练习':'剩余时间',g.tutorial?step+' / '+tutorialStepCount:clock],['顾客满意',g.ratings.length?g.satisfaction+'%':'—']];
}

export interface Rect {x:number;y:number;w:number;h:number;}
// Use the same projection for the zoomed-in griddle and pointer coordinates.
export const trialView:Rect={x:332,y:322,w:640,h:360};
export function trialPoint(u:number,v:number){
 return {x:trialView.x+u*trialView.w,y:trialView.y+v*trialView.h};
}
export const griddle={x:640,y:505,rx:205,ry:94};
export function insideGriddle(x:number,y:number){return ((x-griddle.x)/griddle.rx)**2+((y-griddle.y)/griddle.ry)**2<=1;}
// Start a flip on the exposed iron, so a stroke along the dough still paints.
type Point={x:number;y:number};
export function rimGrab(p:Point){
 const edge=Math.abs(p.x-griddle.x);
 return edge>=griddle.rx-2&&edge<=griddle.rx+49&&Math.abs(p.y-griddle.y)<=54;
}
export function rimSweep(start:Point,end:Point){
 const inward=(end.x-start.x)*Math.sign(griddle.x-start.x);
 return rimGrab(start)&&inward>=74&&Math.abs(end.y-start.y)<65&&insideGriddle(end.x,end.y);
}
export function yolkCrossing(start:Point,end:Point,yolk:Point){
 // A fast return through the yolk can fall between two pointer samples.
 if(!insideGriddle(start.x,start.y)||!insideGriddle(end.x,end.y))return null;
 const dx=end.x-start.x,dy=(end.y-start.y)*2.2;
 const k=Math.max(0,Math.min(1,((yolk.x-start.x)*dx+(yolk.y-start.y)*2.2*dy)/(dx*dx+dy*dy||1)));
 const x=start.x+k*dx,y=start.y+k*(end.y-start.y);
 return Math.hypot(x-yolk.x,(y-yolk.y)*2.2)<38?{x,y}:null;
}
export function edgeDirection(start:Point,end:Point):'fold'|'brush'|'pending'{
 const across=Math.abs(end.x-start.x),up=start.y-end.y;
 if(Math.hypot(across,up)<9)return 'pending';
 return up>across*1.15?'fold':'brush';
}
const stations:Record<Food,Rect>={
 batter:{x:18,y:330,w:148,h:130}, sweet:{x:174,y:370,w:89,h:81}, chili:{x:274,y:370,w:89,h:81},
 scallion:{x:17,y:469,w:174,h:67}, cilantro:{x:17,y:543,w:174,h:65}, sesame:{x:17,y:615,w:174,h:64},
 egg:{x:202,y:466,w:162,h:107}, crisp:{x:203,y:579,w:157,h:51}, pork:{x:203,y:637,w:157,h:49},
 chicken:{x:944,y:329,w:314,h:69}, ham:{x:944,y:403,w:314,h:65}, sausage:{x:944,y:473,w:314,h:65},
 lettuce:{x:944,y:543,w:314,h:67}, youtiao:{x:944,y:615,w:314,h:67},
};
export function stationRect(index:number):Rect{return stations[foods[index][0]];}
export const ticketSpace:Rect={x:386,y:329,w:508,h:59};
export const toolIds=['scrape','flip','fold','bag','discard'] as const;
export function toolRect(index:number):Rect{return {x:369+index*111,y:631,w:101,h:51};}
export function nextAction(g:Game){if(g.tutorial)return tutorialAction(g);
 const p=g.cooking,c=g.target;
 if(p.heldEgg)return eggAction(g,2);
 if(p.stage==='empty')return {step:1,key:'倒入面糊',detail:g.rush?'从面糊壶拖到铁板，顺势绕圈':'点击面糊壶，开始制作',focus:['food:batter'],progress:0};
 if(p.stage==='batter'&&rotorWorking(g))return {step:1,key:'自动摊开中',detail:'旋转刮板正在绕圈，可先接单或补货',focus:[],progress:p.spread};
 if(p.stage==='batter')return {step:1,key:'摊开煎饼',detail:'按住铁板绕圈移动，让面糊铺满',focus:['scrape'],progress:p.spread};
 if(p.stage==='egg'){
  if(c&&!g.requiredEggs&&!p.ingredients.egg){
   return g.flipperActive?
    {step:2,key:'无蛋自动翻面',detail:'这单不加蛋，摊匀就会翻面',focus:[],progress:1}:
    {step:2,key:'不用加蛋',detail:'从饼侧向内一铲，或点铲子翻面',focus:['flip'],progress:1};
  }
  if(g.flipperActive&&c){
   if(g.needsEgg)return {step:2,key:'按订单加蛋',detail:'摊匀所有鸡蛋后自动翻面',focus:['food:egg'],progress:0};
   return {step:2,key:'摊匀后自动翻面',detail:'从蛋黄开始拖动，小料翻面后也能加',focus:['scrape'],progress:p.eggSpread};
  }
  if(g.needsEgg)return {step:2,key:'按订单加蛋',detail:'点蛋盘拿蛋，饼面敲开，横拉蛋壳',focus:['food:egg'],progress:0};
  if(p.eggLayers.length&&p.eggSpread<1){
   const ready=p.canFlip(g.requiredEggs);
   return {step:2,key:'抹匀鸡蛋',detail:ready?'可以翻面了，补满蛋液有奖':'从蛋黄起手，向饼边一圈圈摊开',focus:ready?['scrape','flip']:['scrape'],progress:p.eggSpread};
  }
  const herbs=foods.filter(([id])=>['scallion','sesame','cilantro'].includes(id)&&(c?.recipe[id]||0)>(p.ingredients[id]||0)).map(([id])=>'food:'+id);
  return herbs.length?{step:2,key:'撒上小料',detail:'现在撒煎出香味，翻面后也能加',focus:[...herbs,'flip'],progress:1}:
   {step:2,key:'可以翻面了',detail:'从饼侧向内一铲，或点铲子翻面',focus:['flip'],progress:1};
 }
 if(p.stage==='flipped'){
  const extra=g.extraFilling;
  if(extra)return {step:3,key:'夹走多放的料',detail:'点小票里的红色食材，可取下一份',focus:['order:'+extra],progress:0};
  if(c&&isPlain(c.recipe)&&!p.ingredients.egg){
   return p.doneness==='raw'?
    {step:3,key:'白饼还没熟',detail:'等饼面变金黄再装袋，生饼不收钱',focus:[],progress:0}:
    {step:3,key:'白饼可以折了',detail:'不用加料，从饼底向上折',focus:['fold','fold:edge'],progress:0};
  }
  const needed=foods.filter(([id])=>id!=='batter'&&(c?.recipe[id]||0)>(p.ingredients[id]||0)).map(([id])=>'food:'+id);
  const missing=missingBrush(p);
  if(missing&&missing!==p.activeSauce&&p.strokes.some(m=>m.sauce===p.activeSauce)){
   return {step:3,key:'换一把酱刷',detail:missing==='sweet'?'点甜酱碗换刷，不会多加酱':'点辣酱碗换刷，不会多加酱',focus:['food:'+missing,'order:'+missing],progress:p.sauce};
  }
  if(p.activeSauce&&(missing||p.sauce<.65)){
   if(p.sauce===1&&missing)return {step:3,key:'刷匀酱料',detail:'两种酱各刷一笔就能拿满涂奖励',focus:['scrape'],progress:p.sauce};
   return sauceBrushAction(p.sauce,3);
  }
  return {step:3,key:needed.length?'补齐订单配料':'向上折饼',detail:needed.length?'发光的食材是这张订单还缺的':p.activeSauce&&p.sauce<1?'可直接上折，也能补满酱面拿奖励':'按住饼的下沿，向上拖拢',focus:needed.length?needed:['fold','fold:edge'],progress:0};
 }
 if(p.stage==='folding')return foldAction(g);
 if(p.stage==='folded'&&g.protectRaw&&p.doneness==='raw')return waitForHeat(g);
 if(p.stage==='folded')return {step:4,key:p.foldTime<.22?'正在折叠':'装进纸袋',detail:p.foldTime<.22?'稍等一下，热煎饼马上包好':'点击纸袋，或把纸袋拖给顾客',focus:p.foldTime<.22?[]:['bag'],progress:Math.min(1,p.foldTime/.22)};
 return {step:5,key:'交给这位顾客',detail:'点击橙色名牌的顾客交餐',focus:g.target?['customer:'+g.target.id]:[],progress:1};
}
export function ingredientStatus(g:Game,id:Food){const expected=g.target?.recipe[id]||0,actual=g.cooking.ingredients[id]||0;return actual>expected?'extra':actual>=expected&&expected>0?'done':'needed';}
// Both layouts reserve two lines for requests. Keep quantities next to the
// food even on tickets with two special requests and an extra topping.
export function ticketHeader(g:Game,zh:boolean){
 const target=g.target!;
 const r=target.recipe,added=g.cooking.ingredients;
 const doubleEgg=r.egg===2,crisps=r.crisp||0;
 const eggText=doubleEgg?(zh?'双蛋':crisps>1?'2 eggs':'Double egg'):'';
 const crispText=crisps<2?'':zh?(crisps===2?'双脆':'三脆'):crisps===2&&!doubleEgg?'Double crisp':crisps+' crisps';
 const avoid=target.noCilantro&&!g.tutorial;
 let missing=0,extra=0;
 for(const [id] of foods){
  if(id==='batter')continue;
  const diff=(r[id]||0)-(added[id]||0);
  if(diff>0)missing+=diff;
  if(diff<0)extra-=diff;
 }
 if(isPlain(r))return {top:zh?'白饼一张':'Plain',bottom:extra?(zh?'多放 '+extra+' 份':extra+' extra'):(zh?'不加蛋和料':'No toppings'),alert:true};
 const top=[!r.egg?(zh?'不要鸡蛋':'No egg'):eggText,crispText].filter(Boolean).join(' + ')||(zh?'当前订单':'Order');
 const bottom=avoid?(zh?'不要香菜':'No cilantro'):extra?(zh?'多放 '+extra+' 份':extra+' extra'):missing?(zh?'还缺 '+missing+' 份':missing+' to add'):(zh?'配料已齐':'All set');
 return {top,bottom,alert:avoid||extra>0||!r.egg};
}
export function ticketMark(g:Game,id:Food){
 const count=g.cooking.ingredients[id]||0,need=g.target?.recipe[id]||0;
 return count>need?'! +'+(count-need):count===need?'✓ '+count+'/'+need:count+'/'+need;
}
function waitForHeat(g:Game){return {step:g.tutorial?10:4,key:'再烙一会儿',detail:'等饼面金黄就能装袋',focus:[] as string[],progress:Math.min(1,g.cooking.heat/cookTimes.ready)};}
export function toolEnabled(g:Game,id:string){const p=g.cooking;if(p.heldEgg)return id==='discard';return id==='discard'?p.stage!=='empty':id==='scrape'?['batter','egg','flipped'].includes(p.stage):id==='flip'?p.canFlip(g.requiredEggs,g.tutorial):id==='fold'?(['folding','folded'].includes(p.stage)||p.canFold()):id==='bag'?p.stage==='folded'&&p.foldTime>=.22&&!(g.protectRaw&&p.doneness==='raw'):true;}

export function customerX(index:number,shop:boolean){return shop?373+index*137:445+index*190;}

export function eggAction(g:Game,step:number){const egg=g.cooking.heldEgg!;return {step,key:egg.phase==='held'?'敲开鸡蛋':'拉开蛋壳',detail:egg.phase==='held'?'点饼面中央敲蛋，再按住向两侧拉开':'按住蛋壳，向左或右拉开',focus:[egg.phase==='held'?'egg:crack':'egg:open'],progress:0};}
export function sauceBrushAction(progress:number,step:number){return {step,key:'刷匀酱料',detail:step===7?'上中下横刷，刷满整张饼':'横刷补空白，刷满有奖，随时可收手',focus:['scrape'],progress};}
export function foldAction(g:Game){return {step:g.tutorial?9:4,key:'向上折饼',detail:'按住饼的下沿，向上拖拢',focus:['fold:edge'],progress:g.cooking.foldProgress};}
const tutorialSteps = [
 ['倒入面糊','点击面糊壶，开始制作','food:batter'],
 ['摊开煎饼','沿铁板上的环形轨道拖动，补齐亮点附近的缺口','scrape'],
 ['拿一颗鸡蛋','点击蛋盘拿一颗鸡蛋','food:egg'],
 ['抹匀鸡蛋','从蛋黄开始拖动，把蛋液涂到整张饼','scrape'],
 ['可以翻面了','点击铲子，把煎饼翻过来','flip'],
 ['加一份甜面酱','点甜面酱，先把酱放到饼上','food:sweet'],
 ['刷匀酱料','上中下横刷，刷满整张饼','scrape'],
 ['放入果篦儿','点击脆片托盘，加一片果篦儿','food:crisp'],
 ['向上折饼','按住饼的下沿，向上拖拢','fold'],
 ['装进纸袋','点击纸袋，或把纸袋拖给顾客','bag'],
 ['交给这位顾客','点击橙色名牌的顾客交餐','customer'],
] as const;
export const tutorialStepCount=tutorialSteps.length;

export function tutorialAction(g:Game){
 const p=g.cooking;
 if(p.heldEgg)return eggAction(g,3);
 if(p.stage==='folding')return foldAction(g);

 if(p.stage==='folded'&&p.doneness==='raw')return waitForHeat(g);
 const indexByStage={
  empty:0,
  batter:1,
  egg:!p.ingredients.egg?2:p.eggSpread<1?3:4,
  flipped:!p.ingredients.sweet?5:p.sauce<1?6:!p.ingredients.crisp?7:8,
  folded:9,
  bagged:10,
 };
 const i=indexByStage[p.stage];
 if(i===6)return sauceBrushAction(p.sauce,7);
 const [key,detail,target]=tutorialSteps[i];
 const focus=target==='customer'?(g.target?['customer:'+g.target.id]:[]):target==='fold'?['fold','fold:edge']:[target];
 const progress=i===1?p.spread:i===3?p.eggSpread:0;
 return {step:i+1,key,detail,focus:p.stage==='folded'&&p.foldTime<.22?[]:focus,progress};
}
export function tutorialAllows(g:Game,id:string){return !g.tutorial||(id==='scrape'&&g.cooking.stage==='flipped'&&!!g.cooking.ingredients.sweet)||(id==='fold'&&['folding','folded'].includes(g.cooking.stage))||(id==='food:egg'&&!!g.cooking.heldEgg)||['discard','boss'].includes(id)||tutorialAction(g).focus.includes(id);}

export function restockPhase(remaining:number){return remaining<=0?'ready':remaining>3.7?'fetch':remaining>2.5?'carry':'pour';}
export function clawGeometry(g:Game){const th=g.theft;if(!th)return null;const ci=g.customers.findIndex(c=>c.id===th.customer),sx=customerX(Math.max(0,ci),g.profile.shop),sy=286,r=stationRect(foods.findIndex(f=>f[0]===th.food));const extension=th.slapped?Math.max(0,th.remaining/.65)*(th.reach??1):theftReach(th.remaining),e=extension*extension*(3-2*extension);return {sx,sy,hx:sx+(r.x+r.w/2-sx)*e,hy:sy+(r.y+r.h/2-sy)*e,extension};}
