import test from 'node:test';
import assert from 'node:assert/strict';
import {Game,foods,stockCapacity} from '../dist/js/systems/game.js';
import {freshProfile,restoreProfile,ProfileStore} from '../dist/js/systems/progress.js';
import {changeKitchenTool,kitchenPrices} from '../dist/js/systems/equipment.js';
import {chainGoal,cookingGoalLine,closingReport,portionCosts,savedGoal,saveGoal} from '../dist/js/systems/closing.js';
import {FirstPan} from '../dist/js/systems/first.js';
import {cookOrder} from './cook-order.mjs';
import {spreadBatter,spreadEgg} from './helpers.mjs';

function start(step=1,options={}){
 const profile=freshProfile();
 profile.days=step;profile.story.step=step;Object.assign(profile,options);
 const g=Game.openStall(profile,()=>.25);g.started=true;g.newCustomer();
 return g;
}
const report=g=>closingReport(g,true);
const flags=g=>report(g).stars.map(s=>s.earned);
function sell(g){
 cookOrder(g);assert.ok(g.serve());return g.reaction.receipt;
}
function theft(g,food='scallion'){
 g.theft={customer:g.target.id,food,remaining:.05,slapped:false};g.tick(.1);
}

test('a full shift reconciles every receipt, tip, tray and festival gift without a second payout',()=>{
 for(const mode of ['classic','tianjin']){
  const g=start(1,{mode,wallet:42});
  let paid=0,tips=0;
  for(let i=1;i<=6;i++){
   const receipt=sell(g);
   paid+=receipt.earned;tips+=receipt.tip;
   const r=report(g);
   assert.equal(r.income,paid);assert.equal(r.tips,tips);
   assert.equal(r.income,g.money);assert.equal(g.profile.wallet,42+paid);
   assert.equal(r.gifts,i===6?1:0);assert.equal(r.freeRefills,0);
   const spent=foods.reduce((sum,[id])=>sum+(stockCapacity(id)-g.inventory.stock[id])*portionCosts[id],0);
   assert.equal(r.servedCost,spent);assert.equal(r.cost,spent);
   assert.equal(r.profit,paid-spent);
   if(i===4){
    // cookOrder opens both yolks before spreading the fourth pancake.
    assert.equal(receipt.move,'eggs');
    assert.deepEqual([paid,tips,spent,r.profit],[64,6,15,49]);
   }
  }
  assert.ok(g.finishIntro());assert.ok(g.story.settle());
  const before=JSON.stringify(g.profile),r=report(g);
  assert.equal(r.starCount,3);assert.equal(r.entries.filter(x=>x.kind==='served').length,6);
  assert.equal(r.entries.find(x=>x.kind==='gift').gift,'spring-reward');
  assert.equal(r.goal.id,'practice');assert.deepEqual(report(g),r);
  assert.equal(JSON.stringify(g.profile),before);
  assert.doesNotMatch(JSON.stringify(closingReport(g,false)),/\p{Script=Han}/u);
 }
});

test('title batter, closed shells, actual cracks, removal, discards, refill and three unfinished pans are disjoint',()=>{
 const title=new FirstPan(freshProfile());
 assert.equal(report(title.order).cost,1);
 const g=start(2,{panCount:3}),p=g.cooking;
 g.addFood('batter');spreadBatter(p);g.addFood('egg');
 assert.ok(p.beginEgg(610,492));assert.ok(!p.pullEgg(620,492,g.inventory));
 assert.equal(report(g).cost,1);
 assert.ok(p.pullEgg(670,492,g.inventory));assert.equal(report(g).cost,2);
 p.tick(.35);spreadEgg(p);assert.ok(p.flip(1));
 g.addFood('ham');assert.ok(g.liftExtra('ham'));assert.ok(!g.liftExtra('ham'));
 assert.ok(g.discard());assert.ok(!g.discard());
 assert.ok(g.inventory.request());assert.ok(!g.inventory.request());
 g.addFood('batter');
 assert.equal(report(g).freeRefills,0);
 g.inventory.tick(5);
 const supply=report(g);
 assert.deepEqual([supply.freeRefills,supply.refillUnits,supply.cost],[1,4,4.5]);
 assert.deepEqual(supply.entries.find(x=>x.kind==='refill').portions,{batter:2,egg:1,ham:1});
 for(const pan of [1,2]){g.newCustomer();assert.ok(g.switchPan(pan));g.addFood('batter');}
 g.paused=true;assert.ok(g.closeDay());
 const r=report(g);
 assert.deepEqual([r.wasteUnits,r.wasteCost,r.profit,r.income],[6,6.5,-6.5,0]);
 assert.equal(r.entries.filter(x=>x.kind==='unfinished').length,3);
 assert.equal(r.entries.find(x=>x.kind==='removed').cost,1.5);
 assert.deepEqual(r.entries.find(x=>x.kind==='discarded').portions,{batter:1,egg:1});
 assert.equal(g.profile.wallet,0);
 r.entries[0].portions.ham=80;
 assert.equal(report(g).entries[0].portions.ham,1);
});

test('only real losses count, and a swatter goal survives save, language, budget changes and purchase',()=>{
 for(const n of [0,1,2]){
  const g=start(2);g.inventory.stock.scallion=n;theft(g);
  const r=report(g);
  assert.equal(r.theftUnits,n);assert.equal(r.theftCost,n*.25);
  assert.equal(r.profit,0-n*.25);assert.equal(r.goal.id,n?'swatter':'practice');
 }
 const g=start(2,{wallet:3});
 g.theft={customer:g.target.id,food:'ham',remaining:.07,slapped:false};
 assert.ok(g.slap());for(let i=0;i<7;i++)g.tick(.1);
 assert.equal(report(g).theftUnits,0);
 theft(g,'ham');
 const {goal}=report(g);
 assert.equal(goal.id,'swatter');assert.equal(goal.shortfall,kitchenPrices.swatter-3);
 assert.ok(saveGoal(g.profile,goal));
 const data=new Map(),storage={getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)};
 const store=new ProfileStore(()=>storage);Object.assign(store.profile,g.profile);assert.ok(store.save());
 const loaded=new ProfileStore(()=>storage).profile;
 assert.deepEqual(savedGoal(loaded,true),goal);
 assert.equal(savedGoal(loaded,false).label,'Auto swatter');
 loaded.wallet=kitchenPrices.swatter;assert.equal(savedGoal(loaded,true).shortfall,0);
 assert.ok(changeKitchenTool(new Game(()=>.2,loaded),'swatter'));
 assert.equal(savedGoal(loaded,true),null);assert.ok(!saveGoal(loaded,goal));
 assert.ok(saveGoal(loaded,null));assert.equal(loaded.tomorrow,undefined);
 const owned=start(2,{kitchenOwned:['swatter']});
 theft(owned);assert.equal(report(owned).goal.id,'practice');
 const enabled=start(2,{kitchenOwned:['swatter'],kitchenEnabled:['swatter']});
 theft(enabled);assert.equal(report(enabled).theftUnits,0);
});

test('refused food goes to waste, discounted food is served, repeated scorching suggests a thick plate only once',()=>{
 const g=start(1);
 cookOrder(g);g.cooking.heat=1;assert.ok(!g.serve());
 assert.equal(report(g).wasteCost,3.25);assert.equal(report(g).income,0);
 cookOrder(g);g.cooking.heat=g.cooking.scorchAt+1;assert.ok(g.serve());
 assert.equal(report(g).servedCost,3.25);assert.equal(report(g).goal.id,'practice');
 cookOrder(g);g.cooking.heat=g.cooking.charAt+1;assert.ok(!g.serve());
 const r=report(g);
 assert.equal(r.burnt,2);assert.equal(r.goal.id,'heavyPlate');
 assert.equal(r.wasteCost,7);assert.equal(r.income,g.money);
 assert.equal(r.entries.filter(x=>x.kind==='refused').length,2);
 g.profile.kitchenOwned.push('heavyPlate');assert.equal(report(g).goal.id,'practice');
});

test('stars are independent, with a 75% opening gate, an 80% free-play gate and a restored story goal',()=>{
 const opening=start(1);
 assert.deepEqual(flags(opening),[false,false,false]);
 cookOrder(opening,{...opening.target.recipe,ham:1});assert.equal(opening.serve(),false);
 assert.deepEqual(flags(opening),[false,true,false]);
 for(let i=0;i<3;i++)sell(opening);
 assert.deepEqual(flags(opening),[true,true,false]);
 sell(opening);
 const resumed=Game.openStall(restoreProfile(JSON.stringify(opening.profile)));
 resumed.started=true;resumed.newCustomer();assert.ok(resumed.finishIntro());
 assert.ok(resumed.story.settle());assert.deepEqual(flags(resumed),[false,false,true]);
 const free=start(6);
 for(let i=0;i<3;i++)sell(free);
 assert.deepEqual(flags(free),[true,true,true]);
 cookOrder(free,{...free.target.recipe,crisp:(free.target.recipe.crisp||0)+1});assert.ok(!free.serve());
 assert.deepEqual(flags(free),[false,true,true]);
 sell(free);assert.deepEqual(flags(free),[true,true,true]);
 free.target.patience=.001;free.tick(.1);
 assert.deepEqual(flags(free),[true,false,true]);
 assert.equal(report(free).goal.id,'practice');
});

test('a cold sale changes punctuality and suggests a warmer only if it is missing',()=>{
 const g=start(2);cookOrder(g);g.cooking.tick(9);assert.ok(g.serve());
 assert.equal(report(g).late,1);assert.deepEqual(flags(g),[true,false,true]);
 assert.equal(report(g).goal.id,'warmer');
 const protectedPan=start(2,{warmerOwned:true,warmerOn:true});
 cookOrder(protectedPan);protectedPan.cooking.tick(9);assert.ok(protectedPan.serve());
 assert.equal(report(protectedPan).late,0);assert.equal(report(protectedPan).goal.id,'practice');
});

test('empty, damaged and old goal fields preserve the wallet, and practice and rush are never billed',()=>{
 for(const tomorrow of [null,undefined,{code:'fake',count:9},{code:'burnt',count:1},{code:'cold',count:-10}]){
  const profile=restoreProfile(JSON.stringify({version:1,wallet:37,tomorrow}));
  assert.equal(profile.wallet,37);assert.equal(savedGoal(profile,true),null);
 }
 const g=start(1);assert.equal(report(g).goal.id,'practice');
 assert.ok(saveGoal(g.profile,report(g).goal));
 assert.equal(savedGoal(restoreProfile(JSON.stringify(g.profile)),true).id,'practice');
 assert.ok(saveGoal(g.profile,null));assert.equal(savedGoal(g.profile,true),null);
 for(const other of [Game.rushHour('classic'),new Game(()=>.1,undefined,true)]){
  other.started=true;other.newCustomer();cookOrder(other);other.serve();
  const r=report(other);
  assert.deepEqual([r.income,r.cost,r.starCount,r.goal],[0,0,0,null]);
  assert.deepEqual(r.entries,[]);
 }
});

test('a saved streak goal follows real handoffs, caps at five and retires only once',()=>{
 assert.deepEqual([1,2,3,4,5,60].map(chainGoal),[2,3,4,5,5,5]);
 const g=start(1,{tomorrow:{code:'streak',count:1}});
 assert.match(cookingGoalLine(g,true),/0\/2/);
 sell(g);
 assert.match(cookingGoalLine(g,false),/1\/2/);
 assert.ok(g.profile.tomorrow);assert.ok(!g.goalWon);
 cookOrder(g,{batter:1,egg:1,sweet:1});assert.ok(!g.serve());
 assert.match(cookingGoalLine(g,true),/0\/2/);
 sell(g);assert.ok(!g.goalWon);
 sell(g);assert.ok(g.reaction.goalHit);
 assert.ok(g.goalWon);assert.equal(g.profile.tomorrow,undefined);
 assert.match(cookingGoalLine(g,false),/Achieved/);
 sell(g);assert.ok(!g.reaction.goalHit);
 assert.equal(restoreProfile(JSON.stringify(g.profile)).tomorrow,undefined);
 assert.equal(report(g).income,g.money);
});
test('a practice session, a cooled order or a wrong ticket cannot finish a pinned delivery goal',()=>{
 const g=start(1,{tomorrow:{code:'pace',count:1}});
 const lesson=new Game(()=>.5,g.profile,true);lesson.started=true;lesson.newCustomer();sell(lesson);
 assert.ok(g.profile.tomorrow);assert.equal(cookingGoalLine(lesson,true),'');
 cookOrder(g);g.cooking.foldTime=10;assert.ok(g.serve());
 assert.ok(g.profile.tomorrow);
 sell(g);
 assert.ok(g.goalWon);assert.equal(g.profile.tomorrow,undefined);
 const target=start(2,{tomorrow:{code:'theft',count:1}});
 sell(target);
 assert.equal(target.profile.tomorrow.code,'theft');
});

test('a five-ticket day never assigns a coating goal for the egg-free, sauce-free fifth pancake',()=>{
 const g=start();
 for(let i=0;i<4;i++)sell(g);
 assert.equal(report(g).goal.code,'streak');
 assert.deepEqual(g.target.recipe,{batter:1});
 sell(g);
 assert.equal(g.cleanServed,5);assert.equal(g.crafted,4);assert.equal(g.coatingOrders,4);
 assert.equal(report(g).goal.code,'streak');
 assert.match(report(g).goal.label,/5/);
 const next=start(6,{tomorrow:{code:'spread',count:1}});
 next.target.recipe={batter:1};sell(next);
 assert.ok(next.profile.tomorrow);
 next.target.recipe={batter:1,sweet:1};sell(next);
 assert.ok(next.goalWon);assert.equal(next.profile.tomorrow,undefined);
});

test('a saved five survives a two-order day, a different recommendation, language changes and reload',()=>{
 const g=start(2,{tomorrow:{code:'streak',count:5}});
 sell(g);sell(g);assert.equal(g.bestStreak,2);
 assert.equal(report(g).goal.count,5);assert.match(report(g).goal.label,/5/);
 assert.equal(closingReport(g,false).goal.label,'Serve 5 in a row');
 theft(g);
 assert.equal(report(g).goal.code,'streak');
 const p=restoreProfile(JSON.stringify(g.profile));
 assert.equal(savedGoal(p,false).label,'Serve 5 in a row');
 saveGoal(g.profile,null);
 assert.equal(report(g).goal.id,'swatter');
});
