import test from 'node:test';
import assert from 'node:assert/strict';
import {Game,cookTimes} from '../dist/js/systems/game.hot.js';
import {freshProfile,restoreProfile} from '../dist/js/systems/progress.js';
import {FirstPan,batterPoint,beginHerbSlide,circleToPour,PourArc,wantsHerbPair} from '../dist/js/systems/first.js';
import {moveLabel,priceOrder,receiptLine} from '../dist/js/systems/receipt.js';
import {brushContact,carriedEggContact,batterGaps,idleGesture,nextAction,openingRequest,canSweep,pullToGuest,brushBeforeFold,serviceBadge,showReview,inHerbTray} from '../dist/js/ui.hot.js';
import {portraitPoint,portraitPull,phoneHerbHit} from '../dist/js/render/portrait.hot.js';
import {setLanguage} from '../dist/js/i18n.js';
import {spreadBatter,crackEgg,spreadEgg,completeFold,brushSauce} from './helpers.mjs';
import {cookOrder} from './cook-order.mjs';

function stall(done=0,mode='classic'){
 const profile=freshProfile();
 profile.mode=mode;profile.days=done>=2?2:1;profile.story.served=(1<<done)-1;
 const game=Game.openStall(profile,()=>.25);
 game.started=true;game.newCustomer();
 return game;
}
function secondMorning(g){
 assert.ok(g.soldOut&&g.ended);assert.equal(g.roster.total,2);
 const chain=g.streak,paid=g.profile.wallet;
 assert.ok(g.settleService());assert.ok(!g.settleService());
 const next=Game.openStall(restoreProfile(JSON.stringify(g.profile)),()=>.25);
 next.started=true;next.newCustomer();
 assert.equal(next.profile.days,2);assert.equal(next.roster.total,3);
 assert.equal(next.streak,chain);assert.equal(next.profile.wallet,paid);
 assert.deepEqual([next.dayStreak,next.money,next.movesEarned,next.crafted],[0,0,0,0]);
 return next;
}
const pos=(a,r=.68)=>({x:640+Math.cos(a)*205*r,y:505+Math.sin(a)*94*r});
function trace(g,points){
 let previous=points[0],starts=0;
 const arc=new PourArc(g,previous);
 for(const point of points.slice(1)){
  if(starts)g.cooking.drag(point.x,point.y,Math.hypot(point.x-previous.x,point.y-previous.y));
  else if(arc.advance(g,point))starts++;
  previous=point;
 }
 assert.equal(arc.advance(g,points[0]),false);
 return starts;
}
function shell(g){
 const p=g.cooking;
 g.addFood('batter');spreadBatter(p);
 for(let n=0;n<g.requiredEggs;n++)crackEgg(p,g.inventory);
 spreadEgg(p);return p;
}
function pack(g,stroke=false){
 const p=g.cooking;
 if(p.stage==='egg')assert.ok(p.flip(g.requiredEggs));
 if(!p.ingredients.sweet)g.addFood('sweet');
 brushSauce(p);
 if(!p.ingredients.crisp)g.addFood('crisp');
 if(stroke){
  assert.ok(canSweep(g));assert.ok(p.beginFold(640,573));
  assert.ok(pullToGuest(p,{x:640,y:573},{x:445,y:209}));
 }else completeFold(p);
 p.tick(.25);assert.ok(p.bag());
}
function pair(g,first='scallion'){
 const link=beginHerbSlide(g,first);
 assert.ok(link);assert.ok(!link.redirect);g.addFood(first);
 assert.ok(link.finish());assert.ok(!link.finish());
}

test('one real circle starts one portion, both directions, across the seam and on sparse samples',()=>{
 for(const direction of [-1,1])for(const count of [6,10,22,36,72,200])for(const a of [0,.4,2.98,4.6]){
  const g=stall(1),n=g.inventory.stock.batter;
  const path=Array.from({length:count+1},(_,i)=>pos(a+direction*i/count*2*Math.PI));
  assert.equal(trace(g,path),1);
  assert.equal(g.inventory.stock.batter,n-1);assert.equal(g.cooking.spread,1);
  assert.equal(nextAction(g).key,'按订单加蛋');
 }
});

test('a short arc spends a single portion but leaves real gaps the player must fill',()=>{
 const g=stall(),n=g.inventory.stock.batter;
 assert.equal(trace(g,[pos(0),pos(.46),pos(.92)]),1);
 assert.ok(g.cooking.spread>0&&g.cooking.spread<.3);assert.ok(!circleToPour(g));
 assert.equal(g.inventory.stock.batter,n-1);
 g.cooking.finishStroke();spreadBatter(g.cooking);
 assert.equal(g.cooking.spread,1);assert.equal(g.inventory.stock.batter,n-1);
});

test('taps, jitter, reversals, off-centre wipes and leaving the iron before a curve cost nothing',()=>{
 const g=stall(1),n=g.inventory.stock.batter;
 const paths=[[pos(0),pos(0),pos(.01)],[pos(0),pos(.26),pos(.05)],[pos(0),pos(Math.PI)],
  [pos(0),pos(0,1.6),pos(.32),pos(.75),pos(1.25)]];
 for(const offset of [-50,-20,0,20,50]){
  paths.push(Array.from({length:40},(_,i)=>({x:505+7*i,y:505+offset})));
  paths.push(Array.from({length:35},(_,i)=>({x:640+offset,y:435+i*4})));
 }
 for(const path of paths)assert.equal(trace(g,path),0);
 assert.equal(g.inventory.stock.batter,n);assert.equal(g.cooking.stage,'empty');
});

test('the chalk guide follows the initial arc both ways and clears before a portion is poured',()=>{
 for(const sign of [-1,1]){
  const g=stall(1),n=g.inventory.stock.batter,arc=new PourArc(g,pos(3.12));
  assert.equal(arc.previewTurn,0);
  assert.equal(arc.advance(g,pos(3.12+sign*.38)),false);
  assert.ok(Math.abs(arc.previewTurn-sign*.38)<.001);
  assert.equal(g.inventory.stock.batter,n);
  assert.equal(arc.advance(g,{x:640,y:505}),false);assert.equal(arc.previewTurn,0);
  assert.equal(arc.advance(g,pos(0,1.6)),false);assert.equal(arc.previewTurn,null);
  assert.equal(g.inventory.stock.batter,n);
 }
});

test('a slanted wipe with a shaky endpoint cannot pour, while tight circles still spend exactly one portion',()=>{
 const wipes=[
  [[503,571],[511,574],[530,579],[539,583],[554,584],[572,584],[586,588],[596,589],[611,590],[629,594],[634,597],[652,591]],
  [[497,463],[510,454],[520,455],[534,448],[555,450],[571,449],[579,441],[600,446],[610,444],[631,439],[635,445]],
  [[490,526],[518,535],[532,536],[543,540],[559,542],[572,536],[582,540]]
 ];
 for(const sign of [-1,1])for(const count of [8,36,150])for(let k=0;k<16;k++){
  const g=stall(1),n=g.inventory.stock.batter;
  for(const line of wipes)assert.equal(trace(g,line.map(([x,y])=>({x,y}))),0);
  assert.equal(g.inventory.stock.batter,n);
  const circle=Array.from({length:count+1},(_,i)=>pos(k*.39+sign*2*Math.PI*i/count,.205));
  assert.equal(trace(g,circle),1);assert.equal(g.cooking.spread,1);
  assert.equal(g.inventory.stock.batter,n-1);
 }
});

test('the title remembers the first contact on a fast ring but never credits an idle press',()=>{
 for(const sign of [-1,1])for(let k=0;k<16;k++){
  const f=new FirstPan(freshProfile()),a=k*.39;
  assert.ok(f.down(pos(a)));f.move(pos(a));assert.equal(f.pan.spread,0);
  for(let i=1;i<=8;i++)f.move(pos(a+sign*i*Math.PI/4));
  f.release();assert.ok(f.ready,'first angle '+a);assert.equal(f.order.inventory.stock.batter,7);
 }
});

test('a short gesture hint follows one real unpainted edge, never skipping a separate one',()=>{
 for(const sign of [-1,1]){
  const g=stall(),p=g.cooking;g.addFood('batter');
  const markers=Array.from({length:16},(_,i)=>pos(sign*(i+.5)*Math.PI/8));
  for(const [i,q] of markers.entries()){
   if(i===3||i===12)continue;
   p.endStroke();p.drag(q.x,q.y,4);
  }
  for(const n of [2,1]){
   assert.equal(batterGaps(p).length,n);assert.equal(nextAction(g).key,'补齐饼边');
   const {path}=idleGesture(g,3);assert.equal(path.length,7);
   assert.equal(batterGaps(p).length,n);
   p.endStroke();p.beginBrush(path[0].x,path[0].y);
   for(const point of path.slice(1))p.drag(point.x,point.y,10);
  }
  assert.equal(p.stage,'egg');assert.deepEqual(batterGaps(p),[]);
 }
});

test('irregular thumb circles register from different starting angles while noisy straight swipes stay free',()=>{
 let seed=1729;
 const noise=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296-.5)*2;
 for(let i=0;i<80;i++){
  const g=stall(1),n=12+i%36,offset=noise()*Math.PI,dir=i%2?1:-1;
  const wipe=Array.from({length:22},(_,k)=>({x:500+13*k+noise()*2,y:527+noise()*2}));
  assert.equal(trace(g,wipe),0);
  const path=Array.from({length:n+1},(_,k)=>{
   const a=offset+dir*k*2*Math.PI/n;
   return {x:628+142*Math.cos(a)+noise()*5,y:512+62*Math.sin(a)+noise()*3};
  });
  const title=new FirstPan(freshProfile());title.down(path[0]);
  for(const point of path.slice(1))title.move(batterPoint(point.x,point.y));
  assert.ok(title.ready);assert.equal(trace(g,path),1);assert.equal(g.cooking.spread,1);
 }
});

test('a swift egg drag lands on its real path and cannot spread from the outward shell pull alone',()=>{
 const g=stall(1),p=g.cooking;g.addFood('batter');spreadBatter(p);g.addFood('egg');
 assert.equal(carriedEggContact({x:525,y:461},{x:709,y:461}),null);
 assert.equal(carriedEggContact({x:515,y:502},{x:970,y:505}),null);
 const point=carriedEggContact({x:548,y:507},{x:709,y:507});
 assert.deepEqual(point,{x:640,y:507});assert.ok(p.beginEgg(point.x,point.y));
 assert.equal(g.inventory.stock.egg,12);assert.ok(p.pullEgg(709,507,g.inventory));
 p.tick(.35);assert.equal(p.eggSpread,0);assert.equal(g.inventory.stock.egg,11);
});

test('a small overshoot continues brush contact at the real edge, leaving the iron breaks the stroke',()=>{
 const g=stall(),p=shell(g);p.flip();g.addFood('sweet');
 const at=brushContact({x:859,y:505});
 assert.ok(at.x>840&&at.x<=845);assert.equal(at.y,505);
 assert.equal(brushContact({x:880,y:505}),null);assert.equal(brushContact({x:NaN,y:505}),null);
 p.beginBrush(740,505);p.drag(at.x,at.y,119);
 assert.ok(p.sauce>0&&p.sauce<.3);
 const before=p.sauce;p.endStroke();p.drag(445,505,401);
 assert.equal(p.sauce,before);
});

test('a pending circle cannot travel through a pause, changed ticket or different pan',()=>{
 for(const change of [g=>g.paused=true,g=>g.ended=true,g=>g.customers[0]={...g.target},
  g=>g.profile.rotorOn=true,g=>g.customers.length=0,g=>g.inventory.stock.batter=0,
  g=>g.pans[0]=stall().cooking]){
  const g=stall(1),arc=new PourArc(g,pos(0));
  arc.advance(g,pos(.36));change(g);assert.ok(!arc.advance(g,pos(.78)));
  g.paused=false;assert.ok(!arc.advance(g,pos(1.19)));assert.equal(g.cooking.stage,'empty');
 }
 const rush=Game.rushHour('classic');rush.started=true;rush.newCustomer();
 assert.ok(!circleToPour(rush));assert.ok(!rush.rushLive);
 const practice=new Game(()=>.1,undefined,true);practice.started=true;practice.newCustomer();
 assert.ok(!circleToPour(practice));
});

test('both menus introduce the topping in the first request and rescue an early fold at full price',()=>{
 for(const mode of ['classic','tianjin']){
  const g=stall(0,mode);
  assert.match(openingRequest(g,true),mode==='classic'?/薄脆/:/果篦儿/);
  const p=shell(g);p.flip();g.addFood('sweet');brushSauce(p);completeFold(p);
  const {heat,eggSpread,sauce}=p,stock={...g.inventory.stock};
  assert.deepEqual(g.foldOmissions,['crisp']);
  assert.deepEqual(nextAction(g).focus,['food:crisp','fold']);
  g.addFood('ham');assert.equal(p.stage,'folded');
  g.addFood('crisp');assert.equal(p.stage,'flipped');
  assert.deepEqual([p.heat,p.eggSpread,p.sauce],[heat,eggSpread,sauce]);
  assert.deepEqual(g.inventory.stock,{...stock,crisp:stock.crisp-1});
  completeFold(p);p.tick(.23);assert.ok(p.bag());assert.ok(g.serve());
  assert.equal(g.money,13);assert.equal(g.openingMove,'herbs');
  assert.equal(g.openingCeiling,17);assert.match(serviceBadge(g,g.reaction,true),/最高 ¥17/);
  assert.ok(showReview(g));g.addFood('batter');assert.ok(!showReview(g));
 }
});

test('a rescue needs an in-stock ingredient on the actual ticket and cannot change a bagged pancake',()=>{
 const g=stall(1,'tianjin'),p=shell(g);p.flip();completeFold(p);
 g.inventory.stock.sweet=0;g.addFood('sweet');
 assert.equal(p.stage,'folded');assert.equal(nextAction(g).focus[0],'boss');
 g.inventory.request();g.inventory.tick(6);
 g.addFood('sweet');assert.equal(p.stage,'flipped');assert.equal(p.ingredients.sweet,1);
 completeFold(p);p.tick(.3);assert.ok(p.bag());assert.deepEqual(g.foldOmissions,[]);
 g.addFood('crisp');assert.equal(p.stage,'bagged');assert.ok(!p.ingredients.crisp);
});

test('a swipe works in either direction on both sides of the pancake, consuming the same two portions',()=>{
 for(const first of ['scallion','cilantro'])for(const before of [false,true]){
  const g=stall(1),p=shell(g);
  if(!before)p.flip();
  assert.equal(nextAction(g).key,'双料连撒');assert.ok(wantsHerbPair(g));
  const stock={...g.inventory.stock};pair(g,first);
  assert.deepEqual(g.inventory.stock,{...stock,scallion:stock.scallion-1,cilantro:stock.cilantro-1});
  assert.equal(g.achievedMove,'herbs');assert.ok(!wantsHerbPair(g));
  assert.equal(beginHerbSlide(g,first),null);
  if(before)assert.equal(nextAction(g).key,'可以翻面了');
  assert.equal(!!p.underside.scallion,before);
 }
});

test('a slide cannot carry over to a new pan, pause, empty bin or another customer',()=>{
 for(const change of [g=>g.paused=true,g=>g.ended=true,g=>g.discard(),g=>g.inventory.stock.cilantro=0,
  g=>g.customers[0]={...g.target},g=>g.target.noCilantro=true]){
  const g=stall(1);shell(g);
  const motion=beginHerbSlide(g,'scallion');g.addFood('scallion');change(g);
  assert.equal(motion.finish(),false);assert.ok(!g.cooking.ingredients.cilantro);
  assert.equal(g.movesEarned,0);
 }
});

test('repeating a reverse swipe tells the player about the cilantro exception and only uses scallions',()=>{
 const g=stall(2),p=shell(g),stock={...g.inventory.stock};
 assert.ok(!wantsHerbPair(g));assert.equal(beginHerbSlide(g,'scallion'),null);
 const redirect=beginHerbSlide(g,'cilantro');assert.ok(redirect.redirect);
 assert.deepEqual(g.inventory.stock,stock);
 assert.ok(redirect.finish());assert.ok(!redirect.finish());
 assert.deepEqual(g.inventory.stock,{...stock,scallion:stock.scallion-1});
 assert.ok(!p.ingredients.cilantro);assert.equal(p.herbPairFor,0);assert.ok(!g.achievedMove);
});

test('the narrow border between two herb trays is not a second seasoning',()=>{
 assert.ok(!inHerbTray('scallion',94,534));assert.ok(inHerbTray('scallion',94,505));
 assert.ok(inHerbTray('cilantro',94,571));assert.ok(!inHerbTray('cilantro',94,546));
 for(const mode of ['classic','tianjin']){
  const g=stall(1,mode),w=mode==='classic'?175:350,y=mode==='classic'?1035:1158;
  assert.ok(phoneHerbHit(g,'scallion',10+w*.5,y));
  assert.ok(!phoneHerbHit(g,'cilantro',10+w+1,y));
  assert.ok(phoneHerbHit(g,'cilantro',10+w*1.5,y));
 }
});

test('wet unfinished pancakes keep the lower lip for the brush, finished ones can fold on a diagonal',()=>{
 const g=stall(2),p=shell(g);g.addFood('scallion');p.flip();g.addFood('sweet');
 assert.ok(brushBeforeFold(g));assert.ok(!canSweep(g));
 p.beginBrush(640,570);p.drag(640,483,87);p.finishStroke();
 assert.ok(p.sauce>0&&p.sauce<1);assert.equal(p.stage,'flipped');
 g.addFood('crisp');assert.ok(!brushBeforeFold(g));assert.ok(canSweep(g));
 assert.ok(p.beginFold(640,573));
 assert.ok(pullToGuest(p,{x:640,y:573},portraitPull(g,78,230)));
 assert.equal(p.stage,'folded');
 assert.deepEqual(portraitPoint(g,119,307),{x:-100,y:-100});
 assert.deepEqual(portraitPoint(g,119,330),{x:-100,y:-100});
 assert.ok(portraitPoint(g,119,156).y>102);
});

test('four starter tickets pay once across two mornings, with one continuous sticker streak',()=>{
 let g=stall(),firstIncome=0,firstMoves=0;assert.equal(g.openingCeiling,null);
 for(const [index,move,pay] of [[0,null,13],[1,'herbs',17],[2,'sweep',17],[3,'eggs',19]]){
  if(index===2){
   firstIncome=g.money;firstMoves=g.movesEarned;
   assert.deepEqual([firstIncome,firstMoves,g.crafted],[30,1,2]);
   g=secondMorning(g);
  }
  assert.equal(g.openingMove,move);
  if(move)assert.equal(g.openingCeiling,pay);
  shell(g);
  if(index===1)pair(g);else if(index>1)g.addFood('scallion');
  pack(g,move==='sweep');assert.ok(g.serve(move==='sweep'));
  assert.equal(g.reaction.earned,pay);assert.equal(g.reaction.receipt.move,move??undefined);
  assert.equal(firstMoves+g.movesEarned,index);assert.equal(g.profile.wallet,firstIncome+g.money);
  if(move)assert.ok(receiptLine(g.reaction,true).includes(moveLabel(move,true)+'+1'));
  if(index===1)assert.match(serviceBadge(g,g.reaction,true),/明早再对一张拿贴纸/);
  if(index===2)assert.equal(g.reaction.stamp,3);
  assert.ok(!g.serve(true));assert.equal(firstMoves+g.movesEarned,index);
 }
 assert.deepEqual([g.money,g.profile.wallet,g.crafted,g.dayStreak,g.streak],[36,66,2,2,4]);
 assert.equal(g.roster.left,1);assert.deepEqual(g.target.recipe,{batter:1});
 assert.equal(g.openingMove,null);assert.equal(g.openingCeiling,null);
});

test('manual taps, separate eggs and the regular bag still qualify on both opening days',()=>{
 let g=stall();
 for(let n=0;n<4;n++){
  if(n===2){
   assert.equal(g.money,29);assert.equal(g.movesEarned,0);
   g=secondMorning(g);
  }
  const p=g.cooking;g.addFood('batter');spreadBatter(p);
  for(let i=0;i<g.requiredEggs;i++){crackEgg(p,g.inventory);spreadEgg(p);}
  if(n>0)g.addFood('scallion');
  if(n===1)g.addFood('cilantro');
  assert.ok(!g.achievedMove);pack(g);assert.ok(g.serve());
 }
 assert.equal(g.money,34);assert.equal(g.profile.wallet,63);assert.equal(g.movesEarned,0);
 assert.equal(g.roster.left,1);assert.deepEqual(g.target.recipe,{batter:1});
});

test('a rejected ticket repeats its move after a reload and never pays a move twice',()=>{
 const g=stall(1);
 const p=shell(g);pair(g);p.flip();g.addFood('ham');pack(g);
 assert.equal(g.serve(),false);assert.equal(g.movesEarned,0);assert.ok(!g.reaction.receipt.move);
 assert.equal(g.openingMove,'herbs');assert.equal(g.openingCeiling,16);
 const h=Game.openStall(restoreProfile(JSON.stringify(g.profile)));h.started=true;h.newCustomer();
 assert.equal(h.openingMove,'herbs');shell(h);pair(h);pack(h);assert.ok(h.serve());
 assert.equal(h.movesEarned,1);assert.equal(h.openingMove,null);
 assert.equal(h.profile.wallet,3+16);
 const next=secondMorning(h);assert.equal(next.openingMove,'sweep');
 assert.equal(next.profile.wallet,3+16);
});

test('a move cannot repair an incorrect order, scorched crust, refusal or practice sale',()=>{
 const ok={base:14,streak:2,correct:true,taste:{doneness:'ready'},full:true,move:'herbs',warmth:100,charring:0,practice:false};
 for(const patch of [{correct:false},{practice:true},...['raw','scorched','charred'].map(doneness=>({taste:{doneness}}))]){
  assert.deepEqual(priceOrder({...ok,...patch}),priceOrder({...ok,...patch,move:undefined}));
 }
 const g=stall(1);shell(g);pair(g);pack(g);g.cooking.heat=cookTimes.scorch;
 g.serve();assert.equal(g.movesEarned,0);
});

test('English guidance on a paused and restored Tianjin ticket keeps the correct crisp name',()=>{
 const g=stall(0,'tianjin'),p=shell(g);
 p.flip();g.addFood('sweet');completeFold(p);
 setLanguage('en');
 try{
  assert.match(nextAction(g).detail,/Tap Guobier/);assert.match(openingRequest(g,false),/guobier/);
  g.paused=true;g.addFood('crisp');assert.equal(p.stage,'folded');
  g.paused=false;assert.match(nextAction(g).detail,/Guobier/);
 }finally{setLanguage('zh');}
});
