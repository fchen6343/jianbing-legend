import test from 'node:test';
import assert from 'node:assert/strict';
import {Game,missingBrush} from '../dist/js/systems/game.js';
import {freshProfile} from '../dist/js/systems/progress.js';
import {receiptLine} from '../dist/js/systems/receipt.js';
import {rushGoalText,rushResultText} from '../dist/js/ui.js';
import {completeFold,spreadEgg} from './helpers.mjs';

// Drive the service clock in tenths through every delivery.
function ticks(g,count){
 for(let i=0;i<count;i++)g.tick(.1);
}
function startRush(mode,best=0,trail=null){
 const g=Game.rushHour(mode,best,trail);
 g.started=true;
 g.newCustomer();
 return g;
}
function stall(mode,recipe){
 const profile=freshProfile();
 profile.mode=mode;
 const g=new Game(()=>.5,profile);
 g.started=true;
 g.newCustomer();
 g.target.recipe=recipe;
 return g;
}

// Sweep real overlapping strips, narrowing the strokes along the curved rim.
function coat(p,id){
 assert.ok(p.selectSauce(id));
 for(const offset of [-70,-50,-30,-10,10,30,50,70]){
  const width=175*Math.sqrt(1-(offset/81)**2);
  const y=502+offset;
  p.beginBrush(640-width,y);
  for(let i=1;i<=24;i++)p.drag(640-width+2*width*i/24,y,2*width/24);
  p.endStroke();
 }
 assert.equal(p.sauce,1);
}
function stripe(p,id,length){
 assert.ok(p.selectSauce(id));
 p.beginBrush(600,502);
 p.drag(600+length,502,length);
 p.endStroke();
}
function paintAll(p){
 if(p.ingredients.sweet)coat(p,'sweet');
 if(p.ingredients.chili)coat(p,'chili');
}
function stopAtFirstFlip(p){
 const yolk=p.eggLayers[0];
 p.beginBrush(yolk.x,yolk.y);
 let x=yolk.x,y=yolk.y;
 for(let i=0;i<64&&!p.canFlip(1);i++){
  const a=i*Math.PI/16,r=i<32 ? .38 : .72;
  const nextX=640+195*r*Math.cos(a),nextY=502+85*r*Math.sin(a);
  p.drag(nextX,nextY,Math.hypot(nextX-x,nextY-y));
  x=nextX;y=nextY;
 }
 p.endStroke();
 assert.ok(p.canFlip(1)&&!p.canFlip(1,true));
}

// Five seconds per ticket unless the caller explicitly waits. Every step uses
// normal input methods. No stage, heat, coating or score is set by the test.
function pack(g,{actual=g.target.recipe,paint=paintAll,spread=spreadEgg,wait=0}={}){
 const p=g.cooking,eggs=actual.egg??0;
 g.addFood('batter');
 assert.equal(p.stage,'batter');
 for(let i=0;i<32;i++){
  const a=i*Math.PI/16;
  p.drag(640+135*Math.cos(a),505+58*Math.sin(a),26);
  ticks(g,1);
 }
 p.endStroke();
 assert.equal(p.stage,'egg');
 for(let i=0;i<eggs;i++){
  const x=610+i*60;
  g.addFood('egg');
  assert.ok(p.beginEgg(x,492));
  assert.ok(p.pullEgg(x+60,492,g.inventory));
  ticks(g,3);
 }
 if(eggs)spread(p);
 assert.ok(p.flip(g.requiredEggs));
 for(const [id,n] of Object.entries(actual)){
  if(id!=='egg'&&id!=='batter')for(let i=0;i<n;i++)g.addFood(id);
 }
 paint(p);
 ticks(g,15-eggs*3+wait);
 completeFold(p);
 ticks(g,3);
 assert.ok(p.bag());
 assert.deepEqual(p.ingredients,actual);
}

test('a 90-second rush lasts 90 visible seconds at 5 fps and at 60 fps',()=>{
 for(const fps of [5,60]){
  const g=startRush('classic');
  g.addFood('batter');
  for(let i=1;i<90*fps;i++)g.tick(1/fps);
  assert.equal(g.ended,false);
  assert.ok(Math.abs(g.time-1/fps)<1e-7);
  g.tick(1/fps);
  assert.equal(g.ended,true);
  assert.equal(g.time,0);
  assert.ok(Math.abs(g.cooking.heat-90)<1e-7);
 }
});

test('speed points, the saved split and the review use all elapsed time even on a long frame',()=>{
 for(const frames of [1,15,180]){
  const g=startRush('tianjin');
  pack(g);
  for(let i=0;i<frames;i++)g.tick(3/frames);
  assert.equal(g.rushSpeed,20);
  assert.ok(g.serve());
  assert.equal(g.rush.score,170);
  assert.equal(g.reaction.points,170);
  g.tick(1.7);
  assert.equal(g.reaction,null);
  g.tick(100);
  assert.ok(g.ended);
  assert.deepEqual(JSON.parse(g.pace.finish(false)).splits,[[80,170]]);
 }
});

test('a long frame steps heat and supplies in tenths at most, stopping at the remaining rush time',()=>{
 const g=startRush('classic');
 g.tick(Number.MAX_VALUE);
 g.addFood('batter');
 for(const dt of [0,-1,Infinity,-Infinity,NaN])g.tick(dt);
 g.paused=true;g.tick(5);g.paused=false;
 assert.equal(g.time,90);assert.equal(g.cooking.heat,0);
 g.tick(88.74);
 const calls=[[],[]];
 for(const [i,actor] of [g.cooking,g.inventory].entries()){
  const tick=actor.tick.bind(actor);
  actor.tick=step=>{calls[i].push(step);tick(step);};
 }
 g.tick(Number.MAX_VALUE);g.tick(20);
 assert.ok(g.ended);
 assert.equal(g.time,0);
 assert.ok(Math.abs(g.cooking.heat-90)<1e-7);
 for(const steps of calls){
  assert.ok(steps.every(n=>n>0&&n<=.1));
  assert.ok(Math.abs(steps.reduce((a,b)=>a+b,0)-1.26)<1e-7);
 }
});

test('an ordinary shift and untimed practice retain the short frame cap',()=>{
 for(const tutorial of [false,true]){
  const g=new Game(()=>.5,freshProfile(),tutorial);
  g.started=true;g.newCustomer();g.addFood('batter');
  const before=g.time;
  g.tick(3);
  assert.equal(g.cooking.heat,.1);
  assert.equal(g.time,tutorial?before:before-.1);
 }
});

function retryRush(prior){
 prior.tick(90);
 const trail=prior.pace.finish(false);
 assert.ok(trail);
 return startRush(prior.profile.mode,prior.rush.score,trail);
}
const paceLabels=g=>[rushGoalText(g,true),rushGoalText(g,false)];

for(const mode of ['classic','tianjin']){
 test(mode+' chase starts with the pour, freezes on pause and keeps ticking through a discard',()=>{
  const prior=startRush(mode);
  assert.deepEqual(paceLabels(prior),['目标 150 分','Goal 150']);
  pack(prior,{wait:30});assert.ok(prior.serve());
  assert.deepEqual(paceLabels(prior),['目标 350 分','Goal 350']);
  const g=retryRush(prior);
  g.tick(20);
  assert.deepEqual(paceLabels(g),['首单目标 8.0 秒','First goal 8.0s']);
  g.addFood('batter');g.tick(1.2);
  assert.deepEqual(paceLabels(g),['追平还剩 6.8 秒','Match in 6.8s']);
  g.paused=true;g.tick(30);
  assert.deepEqual(paceLabels(g),['追平还剩 6.8 秒','Match in 6.8s']);
  g.paused=false;assert.ok(g.discard());g.tick(2.1);
  assert.deepEqual(paceLabels(g),['追平还剩 4.7 秒','Match in 4.7s']);
  pack(g);
  assert.deepEqual(paceLabels(g),['同单慢 0.3 秒','0.3s behind']);
  assert.ok(g.serve());
  assert.deepEqual(paceLabels(g),['同单差 2 分','-2 vs best']);
  g.tick(1.7);
  assert.deepEqual(paceLabels(g),['差 4 分破纪录','4 to beat best']);
  assert.deepEqual(paceLabels(startRush(mode,170)),['目标 150 分','Goal 150']);
 });

 test(mode+' a faster miss or incomplete coating never earns a speed compliment',()=>{
  const prior=startRush(mode);
  pack(prior,{wait:30});assert.ok(prior.serve());
  const miss=retryRush(prior);
  pack(miss,{actual:{batter:1,sweet:1},wait:2});
  assert.equal(miss.serve(),false);
  assert.deepEqual(miss.pace.delta,{seconds:2.8,points:-170});
  assert.deepEqual(paceLabels(miss),['同单差 170 分','-170 vs best']);
  assert.match(rushResultText(miss,true),/第 1 单没得分/);
  assert.match(rushResultText(miss,false),/Order 1 scored 0/);
  const partial=retryRush(prior);
  pack(partial,{paint:p=>stripe(p,'sweet',80)});assert.ok(partial.serve());
  assert.deepEqual(paceLabels(partial),['同单差 46 分','-46 vs best']);
 });

 test(mode+' a best-run miss invites recovery, then the next ticket chases its own delivery time',()=>{
  const prior=startRush(mode);
  pack(prior,{wait:5});assert.ok(prior.serve());
  pack(prior,{actual:{...prior.target.recipe,crisp:1}});assert.equal(prior.serve(),false);
  pack(prior);assert.ok(prior.serve());
  const g=retryRush(prior);
  pack(g);assert.ok(g.serve());
  assert.deepEqual(paceLabels(g),['同单快 0.5 秒','0.5s ahead']);
  g.addFood('batter');
  assert.deepEqual(paceLabels(g),['这单可追分','Chance to gain!']);
  assert.ok(g.discard());pack(g);assert.ok(g.serve());
  assert.deepEqual(paceLabels(g),['同单 +184 分','+184 vs best']);
  g.tick(2);
  assert.deepEqual(paceLabels(g),['追平还剩 3.5 秒','Match in 3.5s']);
  const again=retryRush(prior);
  pack(again);assert.ok(again.serve());
  pack(again,{actual:{...again.target.recipe,crisp:1}});assert.equal(again.serve(),false);
  assert.deepEqual(paceLabels(again),['同单失手','Missed order']);
  assert.match(rushResultText(again,true),/第 2 单没得分/);
 });

 test(mode+' rush starts on batter, excludes pauses and counts the wait after a new arrival',()=>{
  const g=startRush(mode);
  assert.equal(g.pans.length,1);
  assert.equal(g.profile.mode,mode);
  assert.equal(g.story,undefined);
  g.newCustomer();
  g.addFood('egg');
  ticks(g,1000);
  assert.equal(g.customers.length,1);
  assert.equal(g.rushLive,false);
  assert.equal(g.time,90);
  pack(g,{wait:50});
  assert.equal(g.rushLive,true);
  assert.ok(Math.abs(g.time-80)<1e-8);
  const remaining=g.time,held=g.cooking.foldTime;
  g.paused=true;
  ticks(g,900);
  assert.equal(g.serve(),false);
  assert.equal(g.rush.orders,0);
  assert.equal(g.time,remaining);
  assert.equal(g.cooking.foldTime,held);
  g.paused=false;
  assert.ok(g.serve());
  assert.equal(g.reaction.points,166); // 100 + 50 + 8 seconds saved
  assert.deepEqual(g.reaction.craft,{egg:null,sauce:1,full:true});
  ticks(g,70);
  pack(g);
  assert.ok(g.serve());
  assert.equal(g.reaction.points,172); // 7 seconds waiting + 5 cooking
  assert.deepEqual(g.reaction.craft,{egg:1,sauce:null,full:true});
  assert.equal(g.rush.score,338);
  assert.ok(Math.abs(g.time-68)<1e-8);
 });

 test(mode+' rush refills and replaces exactly one guest per order without awarding money, progress or stamps',()=>{
  const g=startRush(mode),before=structuredClone(g.profile),stock={...g.inventory.stock};
  let total=0;
  for(let i=1;i<=10;i++){
   const guest=g.target;
   assert.deepEqual(guest.recipe,g.rush.nextRecipe());
   pack(g);
   assert.equal(g.inventory.stock.batter,stock.batter-1);
   assert.ok(g.serve());
   assert.equal(g.serve(),false);
   g.newCustomer();
   assert.equal(g.customers.length,1);
   assert.notEqual(g.target.id,guest.id);
   assert.deepEqual(g.inventory.stock,stock);
   assert.equal(g.cooking.stage,'empty');
   assert.equal(g.reaction.points,174+Math.min(i-1,5)*10);
   assert.ok(g.reaction.shout);
   assert.deepEqual([g.reaction.earned,g.reaction.receipt.craft,g.reaction.bonus,g.reaction.stamp],[0,0,0,0]);
   total+=g.reaction.points;
  }
  assert.deepEqual([g.rush.orders,g.rush.correct,g.rush.bestChain,g.rush.perfect,g.crafted],[10,10,10,10,10]);
  assert.equal(g.rush.score,total);
  assert.equal(g.theft,null);
  assert.equal(g.lost,0);
  assert.equal(g.money,0);
  assert.deepEqual(g.profile,before);
  const retry=startRush(mode);
  assert.equal(retry.rush.score,0);
  assert.equal(retry.time,90);
  assert.notEqual(g.profile,retry.profile);
  assert.notEqual(g.inventory,retry.inventory);
 });

 test(mode+' rush rejects a late delivery, even with a full coating and an already packed pancake',()=>{
  const g=startRush(mode);
  pack(g);
  const guest=g.target;
  ticks(g,849);
  assert.equal(g.ended,false);
  assert.ok(g.time>0&&g.time<.101);
  ticks(g,1);
  assert.equal(g.time,0);
  assert.ok(g.ended);
  assert.equal(g.serve(),false);
  g.newCustomer();
  ticks(g,50);
  assert.equal(g.target,guest);
  assert.deepEqual([g.rush.orders,g.rush.score,g.crafted,g.served],[0,0,0,0]);
 });

 test(mode+' rush accepts a ticket in the last tenth of a second without restarting the clock',()=>{
  const g=startRush(mode);
  pack(g);
  ticks(g,849);
  assert.ok(g.serve());
  assert.equal(g.rush.score,150);
  ticks(g,1);
  assert.ok(g.ended);
  assert.equal(g.time,0);
  g.addFood('batter');
  assert.equal(g.cooking.stage,'empty');
  assert.equal(g.rush.orders,1);
 });

 test(mode+' rush pays for correct partial work, then resets on a wrong ticket or scorched edge',()=>{
  const g=startRush(mode);
  pack(g,{paint:p=>stripe(p,'sweet',80)});
  assert.ok(g.serve());
  assert.equal(g.reaction.points,124);
  assert.equal(g.reaction.craft.full,false);
  pack(g,{actual:{...g.target.recipe,crisp:1}});
  assert.equal(g.serve(),false);
  assert.equal(g.reaction.points,0);
  assert.equal(g.rush.chain,0);
  assert.equal(g.reaction.shout,'');
  assert.equal(g.customers.length,1);
  pack(g);
  assert.ok(g.serve());
  assert.equal(g.reaction.points,174);
  pack(g,{wait:440});
  g.serve();
  assert.equal(g.reaction.taste.doneness,'scorched');
  assert.equal(g.reaction.points,0);
  assert.deepEqual([g.rush.orders,g.rush.correct,g.rush.perfect,g.rush.chain,g.crafted,g.rush.score],[4,2,1,0,1,298]);
 });

 test(mode+' stall pays exactly one craft coin for a fully brushed eggless order, never for a plain pancake or an extra egg',()=>{
  const g=stall(mode,{batter:1,sweet:1,crisp:1});
  pack(g,{paint:p=>{coat(p,'sweet');coat(p,'sweet');}});
  assert.ok(g.serve());
  assert.deepEqual(g.reaction.craft,{egg:null,sauce:1,full:true});
  assert.equal(g.reaction.receipt.craft,1);
  assert.equal(receiptLine(g.reaction,true),'原价 ¥11 手艺+1 = ¥12');
  assert.equal(receiptLine(g.reaction,false),'¥11 +1 skill = ¥12');
  assert.deepEqual([g.money,g.profile.wallet,g.crafted],[12,12,1]);
  const plain=stall(mode,{batter:1});
  pack(plain);
  assert.ok(plain.serve());
  assert.deepEqual(plain.reaction.craft,{egg:null,sauce:null,full:false});
  assert.equal(plain.reaction.receipt.craft,0);
  assert.deepEqual([plain.money,plain.profile.wallet,plain.crafted],[9,9,0]);
  const wrong=stall(mode,{batter:1,sweet:1,crisp:1});
  pack(wrong,{actual:{...wrong.target.recipe,egg:1}});
  assert.equal(wrong.serve(),false);
  assert.deepEqual([wrong.reaction.receipt.craft,wrong.profile.wallet,wrong.crafted],[0,3,0]);
 });

 test(mode+' full sauce cannot mask a partially spread egg, and full egg cannot mask an unfinished brush',()=>{
  for(const partial of ['egg','sauce']){
   const g=stall(mode,{batter:1,egg:1,sweet:1,crisp:1});
   pack(g,partial==='egg'?{spread:stopAtFirstFlip}:{paint:p=>stripe(p,'sweet',80)});
   assert.ok(g.serve());
   const {craft,receipt}=g.reaction;
   assert.ok(craft[partial]>0&&craft[partial]<1);
   assert.equal(craft[partial==='egg'?'sauce':'egg'],1);
   assert.equal(craft.full,false);
   assert.deepEqual([receipt.craft,g.crafted,g.profile.wallet,g.streak],[0,0,12,1]);
   assert.deepEqual(receipt.deductions,[]);
  }
 });
}

for(const mode of ['classic','tianjin'])test(mode+' mixed sauce needs full coverage and a stroke in each color, in either order',()=>{
 for(const [first,second] of [['sweet','chili'],['chili','sweet']]){
  const recipe={batter:1,egg:1,sweet:1,chili:1};
  const missing=stall(mode,recipe);
  pack(missing,{actual:{batter:1,egg:1,[first]:1}});
  assert.equal(missing.serve(),false);
  assert.deepEqual([missing.reaction.receipt.craft,missing.crafted,missing.profile.wallet],[0,0,3]);
  for(const kind of ['both short','second tap','second stroke']){
   const g=stall(mode,recipe);
   pack(g,{paint:p=>{
    if(kind==='both short')stripe(p,first,65);
    else coat(p,first);
    assert.equal(missingBrush(p),second);
    stripe(p,second,kind==='second tap'?0:65);
    assert.equal(missingBrush(p),kind==='second tap'?second:undefined);
   }});
   assert.ok(g.serve());
   const full=kind==='second stroke';
   assert.equal(g.reaction.craft.sauce===1,kind!=='both short');
   assert.equal(g.reaction.craft.full,full);
   assert.equal(g.reaction.receipt.craft,Number(full));
   assert.equal(g.crafted,Number(full));
   assert.equal(g.profile.wallet,12+Number(full));
  }
 }
});
