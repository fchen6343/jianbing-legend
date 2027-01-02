import test from 'node:test';
import assert from 'node:assert/strict';
import {Game,foods,stockCapacity} from '../dist/js/systems/game.hot.js';
import {freshProfile,restoreProfile,ProfileStore} from '../dist/js/systems/progress.js';
import {changeKitchenTool,kitchenPrices} from '../dist/js/systems/equipment.js';
import {chainGoal,cookingGoalLine,closingReport,portionCosts,savedGoal,saveGoal} from '../dist/js/systems/closing.js';
import {FirstPan} from '../dist/js/systems/first.js';
import {cookOrder} from './cook-order.mjs';
import {closingGuest,closingFigures,nextShiftLine} from '../dist/js/render/closing-stage.js';
import {chooseShot,printFee,shotName} from '../dist/js/systems/route.js';
import {spreadBatter,spreadEgg} from './helpers.mjs';

function start(step=1,options={}){
 const profile=freshProfile();
 profile.days=step===1?1:step+1;profile.story.step=step;Object.assign(profile,options);
 const g=Game.openStall(profile,()=>.25);g.started=true;g.newCustomer();
 return g;
}
function nextMorning(g){
 const {days,wallet}=g.profile;
 assert.ok(g.ended&&g.soldOut);assert.ok(g.settleService());assert.ok(!g.settleService());
 const next=Game.openStall(restoreProfile(JSON.stringify(g.profile)),()=>.25);
 next.started=true;next.newCustomer();
 assert.equal(next.profile.days,days+1);assert.equal(next.profile.wallet,wallet);
 assert.equal(next.streak,g.streak);
 assert.deepEqual([next.dayStreak,next.bestDayStreak,next.money,next.served,next.crafted],[0,0,0,0,0]);
 assert.deepEqual(report(next).entries,[]);
 return next;
}
const report=g=>closingReport(g,true);
const flags=g=>report(g).stars.map(s=>s.earned);
function sell(g){
 cookOrder(g);assert.ok(g.serve());return g.reaction.receipt;
}
function theft(g,food='scallion'){
 g.theft={customer:g.target.id,food,remaining:.05,slapped:false};g.tick(.1);
}

test('three mornings reconcile daily receipts, tips, trays and a single festival gift against the wallet',()=>{
 for(const mode of ['classic','tianjin']){
  let g=start(1,{mode,wallet:42}),sales=0,totalPaid=0,totalTips=0,priorCost=0;
  for(const guests of [2,3,4]){
   if(guests>2)g=nextMorning(g);
   assert.equal(g.roster.total,guests);
   let paid=0,tips=0;
   for(let i=1;i<=guests;i++){
    const receipt=sell(g);
    sales++;paid+=receipt.earned;tips+=receipt.tip;
    totalPaid+=receipt.earned;totalTips+=receipt.tip;
    const r=report(g);
    assert.equal(r.income,paid);assert.equal(r.tips,tips);
    assert.equal(r.income,g.money);assert.equal(g.profile.wallet,42+totalPaid);
    assert.equal(r.gifts,sales>=6?1:0);assert.equal(r.freeRefills,0);
    const spent=foods.reduce((sum,[id])=>sum+(stockCapacity(id)-g.inventory.stock[id])*portionCosts[id],0);
    assert.equal(r.servedCost,spent);assert.equal(r.cost,spent);
    assert.equal(r.profit,paid-spent);assert.equal(g.ended,i===guests);
    if(sales===4){
     assert.equal(receipt.move,'eggs');
     assert.deepEqual([totalPaid,totalTips,priorCost+spent,totalPaid-priorCost-spent],[64,6,15,49]);
    }
   }
   const r=report(g);priorCost+=r.cost;
   assert.equal(r.starCount,3);assert.equal(r.entries.filter(x=>x.kind==='served').length,guests);
   if(guests===4)assert.equal(r.entries.find(x=>x.kind==='gift').gift,'spring-reward');
  }
  assert.equal(sales,9);assert.ok(g.settleService());assert.ok(!g.settleService());
  const before=JSON.stringify(g.profile),r=report(g);
  assert.equal(r.starCount,3);assert.equal(g.profile.wallet,42+totalPaid);
  assert.equal(g.profile.owned.filter(id=>id==='spring-reward').length,1);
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
 const first=start(1);sell(first);sell(first);
 const opening=nextMorning(first);
 assert.deepEqual(flags(opening),[false,false,false]);
 cookOrder(opening,{...opening.target.recipe,ham:1});assert.equal(opening.serve(),false);
 assert.deepEqual(flags(opening),[false,true,false]);
 sell(opening);sell(opening);
 assert.deepEqual(flags(opening),[false,true,false]);
 assert.ok(opening.story.complete);assert.deepEqual(opening.target.recipe,{batter:1});
 const resumed=Game.openStall(restoreProfile(JSON.stringify(opening.profile)));
 resumed.started=true;resumed.newCustomer();assert.equal(resumed.roster.left,1);
 assert.ok(!resumed.settleService());assert.deepEqual(flags(resumed),[false,false,false]);
 sell(resumed);assert.ok(resumed.settleService());assert.deepEqual(flags(resumed),[true,true,true]);
 sell(opening);assert.equal(opening.cleanServed,3);assert.equal(opening.served,4);
 assert.deepEqual(flags(opening),[true,true,true]);
 const free=start(6);
 for(let i=0;i<3;i++)sell(free);
 assert.deepEqual(flags(free),[true,true,false]);
 cookOrder(free,{...free.target.recipe,crisp:(free.target.recipe.crisp||0)+1});assert.ok(!free.serve());
 assert.deepEqual(flags(free),[false,true,false]);
 sell(free);assert.deepEqual(flags(free),[true,true,false]);
 free.target.patience=.001;free.tick(.1);
 assert.deepEqual(flags(free),[true,false,false]);
 assert.ok(free.inventory.request());free.inventory.tick(5);
 free.newCustomer();sell(free);sell(free);
 assert.equal(report(free).freeRefills,1);
 assert.deepEqual(flags(free),[true,false,true]);
 assert.equal(report(free).goal.id,'practice');
});

test('a cold sale changes punctuality and suggests a warmer only if it is missing',()=>{
 const g=start(2);cookOrder(g);g.cooking.tick(9);assert.ok(g.serve());
 assert.equal(report(g).late,1);assert.deepEqual(flags(g),[true,false,false]);
 sell(g);sell(g);sell(g);assert.deepEqual(flags(g),[true,false,true]);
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
 const g=start(2,{tomorrow:{code:'streak',count:1}});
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

test('the fifth pancake needs no coating and the next challenge uses the new day’s streak',()=>{
 const first=start();sell(first);sell(first);
 const g=nextMorning(first);sell(g);sell(g);
 assert.equal(report(g).goal.code,'streak');
 assert.deepEqual(g.target.recipe,{batter:1});
 sell(g);
 assert.deepEqual([g.cleanServed,g.crafted,g.coatingOrders],[3,2,2]);
 assert.deepEqual([first.cleanServed+g.cleanServed,first.crafted+g.crafted,first.coatingOrders+g.coatingOrders],[5,4,4]);
 assert.equal(g.streak,5);assert.equal(g.bestDayStreak,3);
 assert.equal(report(g).goal.code,'streak');
 assert.match(report(g).goal.label,/4/);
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

test('the closing guest and bill follow a partial day and a finished one without changing the profile',()=>{
 const g=start();
 assert.equal(closingGuest(g,true).pose,'order');
 assert.equal(closingFigures(g,false)[1][1],'—');
 for(const zh of [true,false]){
  const accuracy=closingReport(g,zh).stars[0];
  assert.equal(accuracy.earned,false);
  assert.match(accuracy.detail,/75%/);
  assert.doesNotMatch(accuracy.detail,/0\/0/);
 }
 sell(g);
 assert.match(nextShiftLine(g,true),/1 位/);
 g.paused=true;assert.ok(g.closeDay());assert.ok(g.settleService());
 assert.match(closingGuest(g,false).line,/tomorrow/);
 assert.match(nextShiftLine(g,false),/1 more/);
 const next=Game.openStall(g.profile,()=>.25);
 next.started=true;next.newCustomer();sell(next);
 assert.ok(next.soldOut&&next.settleService());
 const progress=JSON.stringify(next.profile);
 for(const zh of [false,true]){
  assert.equal(closingGuest(next,zh).pose,'happy');
  assert.ok(nextShiftLine(next,zh).includes('+¥'+printFee));
  assert.equal(closingFigures(next,zh).at(-1)[1],'¥'+closingReport(next,zh).profit);
 }
 assert.equal(JSON.stringify(next.profile),progress);
 assert.ok(chooseShot(next.profile,'catch',()=>true));
 for(const zh of [false,true])assert.ok(nextShiftLine(next,zh).includes(shotName('catch',zh)));
 assert.ok(chooseShot(next.profile,'catch',()=>true));
 next.profile.album.shots.push('catch','eggs');
 assert.doesNotMatch(nextShiftLine(next,false),/¥/);
});
test('practice, a rush best, a chain and an early exit give different guest feedback in either language',()=>{
 const practice=new Game(()=>.5,freshProfile(),true),g=Game.rushHour('classic');
 Object.assign(g.rush,{orders:4,correct:3,bestChain:3});
 for(const zh of [true,false]){
  const first=closingGuest(practice,zh),chain=closingGuest(g,zh),best=closingGuest(g,zh,true);
  assert.equal(first.id,'li');assert.equal(first.pose,'happy');assert.equal(chain.id,'wang');
  assert.match(chain.line,/3/);assert.notEqual(chain.line,best.line);
  g.closedEarly=true;
  assert.notEqual(closingGuest(g,zh,true).line,best.line);
  assert.equal(closingGuest(g,zh).pose,'order');
  g.closedEarly=false;
 }
});
test('a new print and an ingredient loss stay distinct on the closing sheet',()=>{
 const g=start();
 theft(g);
 assert.equal(report(g).theftUnits,2);
 assert.equal(closingFigures(g,true).at(-1)[1],'−¥'+2*portionCosts.scallion);
 sell(g);sell(g);
 g.newPhoto='catch';
 const money=g.profile.wallet;
 for(const zh of [true,false]){
  const rows=closingFigures(g,zh);
  assert.equal(rows.find(([key])=>key.includes(shotName('catch',zh)))[1],'+¥'+printFee);
  assert.match(closingGuest(g,zh).line,zh?/拍到/:/shot/);
 }
 assert.equal(g.profile.wallet,money);
});

test('a catch is counted once, and is marked as a detail only when combined with other moves',()=>{
 const g=start();
 g.catches=1;g.movesEarned=2;
 for(const zh of [true,false]){
  const rows=closingFigures(g,zh).filter(([,amount])=>amount==='+¥2');
  assert.equal(rows.length,1);
  assert.match(rows[0][0],zh?/回铲/:/catch/i);
  assert.equal(rows[0][2],undefined);
 }
 g.movesEarned=4;
 for(const zh of [true,false]){
  const rows=closingFigures(g,zh);
  assert.equal(rows.find(([,value])=>value==='+¥2')[2],'detail');
  assert.deepEqual(rows.filter(([,value,part])=>!part&&String(value).startsWith('+')).map(r=>r[1]),['+¥4']);
 }
});
