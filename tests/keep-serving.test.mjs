import test from 'node:test';
import assert from 'node:assert/strict';
import {Game,isPlain} from '../dist/js/systems/game.hot.js';
import {circleToPour} from '../dist/js/systems/first.js';
import {freshProfile,restoreProfile} from '../dist/js/systems/progress.js';
import {nextAction,serviceStats} from '../dist/js/ui.hot.js';
import {cookOrder} from './cook-order.mjs';

function start(step,options={},roll=.25){
 const profile=freshProfile();
 profile.story.step=step;profile.days=step===1?1:step+1;
 Object.assign(profile,options);
 return open(profile,roll);
}
function open(profile,roll=.25){
 const g=Game.openStall(profile,()=>roll);
 g.started=true;g.newCustomer();
 return g;
}
function deliver(g){
 const before=g.target,done=g.roster.done;
 assert.ok(before);assert.ok(!g.settleService());
 cookOrder(g);assert.ok(g.serve());
 assert.equal(g.reaction.customer,before);
 assert.equal(g.roster.done,done+1);
 assert.equal(g.ended,g.roster.left===0);
 assert.equal(g.soldOut,g.ended);
 assert.notEqual(g.target,before);
}
function tick(g,frames){for(let i=0;i<frames;i++)g.tick(.1);}
function reload(g,roll){return open(restoreProfile(JSON.stringify(g.profile)),roll);}

test('two short mornings carry the streak through the plain pancake to the festival reward',()=>{
 for(const mode of ['classic','tianjin']){
  const first=start(1,{mode});
  deliver(first);assert.ok(circleToPour(first));
  assert.deepEqual(serviceStats(first,1,true)[1],['最后一位','送完收摊']);
  assert.deepEqual(serviceStats(first,1,false)[1],['Last guest','Auto-close']);
  deliver(first);
  assert.deepEqual(nextAction(first).focus,[]);
  assert.ok(nextAction(first).detail.includes('¥'+first.money));
  assert.ok(first.soldOut);assert.ok(!first.closedEarly);
  assert.ok(first.settleService());assert.ok(!first.settleService());
  const g=reload(first);
  deliver(g);deliver(g);
  assert.ok(g.story.complete);assert.ok(!g.ended);
  assert.ok(isPlain(g.target.recipe));assert.ok(circleToPour(g));
  const before=g.money;
  deliver(g);
  assert.equal(g.reaction.stamp,5);assert.equal(g.money,before+13);
  assert.ok(g.ended&&g.soldOut);assert.ok(!circleToPour(g));
  g.newCustomer();tick(g,100);assert.equal(g.customers.length,0);
  const paid=g.profile.wallet;
  assert.ok(!g.serve());assert.ok(g.settleService());assert.ok(!g.settleService());
  assert.equal(g.profile.wallet,paid);assert.equal(g.profile.days,3);
  const third=reload(g);
  assert.ok(!isPlain(third.target.recipe));deliver(third);
  assert.ok(third.profile.owned.includes('spring-reward'));
 }
});

test('a wrong double egg and a refused last pancake both survive reload as outstanding tickets',()=>{
 const g=start(1,{days:2,story:{step:1,served:7,signature:'crisp'}});
 cookOrder(g,{...g.target.recipe,cilantro:1});
 assert.ok(!g.serve());assert.equal(g.target.recipe.egg,2);
 assert.equal(g.roster.left,2);
 const resumed=reload(g);deliver(resumed);
 assert.ok(isPlain(resumed.target.recipe));
 cookOrder(resumed);resumed.cooking.heat=0;
 assert.ok(!resumed.serve());assert.ok(!resumed.ended);assert.ok(!resumed.settleService());
 for(const roll of [0,.25,.95]){
  const next=reload(resumed,roll);
  assert.equal(next.roster.left,1);assert.equal(next.served,0);
  assert.ok(isPlain(next.target.recipe));
  assert.equal(next.profile.wallet,resumed.profile.wallet);
  deliver(next);assert.ok(next.soldOut);assert.ok(next.settleService());
  assert.equal(reload(next).target.storySlot,0);
 }
});

test('closing early preserves paid extra tickets, the size of the roster and the remaining recipes',()=>{
 for(const [step,days,paid] of [[2,3,[1,3]],[6,9,[0,3]]]){
  const g=start(step,{days,shop:true});
  const expected=new Map();
  for(let i=1;i<g.roster.total;i++)g.newCustomer();
  for(const guest of g.customers)expected.set(guest.place,guest.recipe);
  for(const place of paid){
   assert.ok(g.selectCustomer(g.customers.find(c=>c.place===place).id));
   deliver(g);expected.delete(place);
  }
  g.paused=true;assert.ok(g.closeDay());assert.ok(!g.soldOut);
  assert.ok(g.settleService());assert.ok(!g.settleService());
  const next=reload(g,.95);
  assert.equal(next.profile.days,days+1);assert.equal(next.profile.wallet,g.profile.wallet);
  assert.equal(next.roster.total,g.roster.total);assert.equal(next.roster.done,paid.length);
  for(const [place,recipe] of expected){
   assert.equal(next.target.place,place);assert.deepEqual(next.target.recipe,recipe);
   deliver(next);
  }
  assert.ok(next.soldOut);assert.ok(next.settleService());
  assert.equal(next.profile.counter,undefined);
 }
});

test('fast cooks can circle straight into a new ticket without postponing the regular queue',()=>{
 for(const step of [2,6])for(const shop of [false,true]){
  const g=start(step,{shop});
  tick(g,shop?43:50);
  const due=g.spawn,first=g.target;
  assert.ok(due>0);assert.equal(g.customers.length,1);
  deliver(g);
  assert.ok(circleToPour(g));assert.notEqual(g.target.id,first.id);
  assert.equal(g.spawn,due);assert.equal(g.customers.length,1);
  assert.ok(!g.ended);assert.equal(g.roster.done,1);
  const walkIn=g.target;
  tick(g,Math.ceil(due*10)+1);
  assert.equal(g.customers.length,2);
  const waiting=g.customers[1],scheduled=g.spawn;
  assert.equal(g.target,walkIn);
  deliver(g);
  assert.equal(g.target,waiting);assert.equal(g.customers.length,1);
  assert.equal(g.spawn,scheduled);
 }
});

test('the fourth morning follows three rush tickets with exactly two ordinary arrivals',()=>{
 const g=start(3);
 assert.equal(g.spawn,3);
 tick(g,15);
 deliver(g);
 assert.equal(g.target.storySlot,1);assert.equal(g.spawn,3);
 tick(g,31);
 assert.deepEqual(g.customers.map(c=>c.storySlot),[1,2]);
 const due=g.spawn;
 deliver(g);deliver(g);
 assert.equal(g.target.storySlot,undefined);
 assert.ok(!g.ended);assert.equal(g.roster.left,2);
 assert.equal(g.spawn,due);
 tick(g,Math.ceil(due*10)+1);
 assert.equal(g.customers.length,2);
 assert.ok(g.spawn>8&&g.spawn<=9);
 tick(g,100);assert.equal(g.customers.length,2);
 deliver(g);deliver(g);assert.ok(g.soldOut);
});

test('a handoff cannot steal another pan’s ticket or offer closing over a parked pancake',()=>{
 const g=start(2,{panCount:3});
 const li=g.target;
 g.newCustomer();
 const second=g.customers[1];
 assert.ok(g.selectCustomer(second.id));cookOrder(g);
 const parked=g.cooking;
 assert.ok(g.switchPan(1));assert.equal(g.target,li);
 deliver(g);
 assert.ok(g.story.complete);assert.ok(!g.ended);
 assert.notEqual(g.target.id,second.id);assert.ok(circleToPour(g));
 deliver(g);deliver(g);
 assert.equal(g.roster.left,1);assert.ok(!g.ended);
 assert.ok(g.switchPan(2));assert.equal(g.target,undefined);assert.ok(!circleToPour(g));
 const stock=g.inventory.stock.batter;
 g.addFood('batter');assert.equal(g.inventory.stock.batter,stock);
 assert.ok(g.selectCustomer(second.id));assert.equal(g.activePan,0);
 assert.equal(g.target,second);assert.equal(g.cooking,parked);
 assert.ok(g.serve());assert.ok(g.soldOut&&g.ended);
});

test('discarding one pancake in an eight-ticket day requires a real refill for the last guest',()=>{
 for(const mode of ['classic','tianjin']){
  const g=start(6,{mode,days:9});
  g.addFood('batter');assert.ok(g.discard());assert.equal(g.roster.done,0);
  for(let i=0;i<7;i++){
   assert.ok(circleToPour(g));deliver(g);
   assert.equal(g.served,i+1);assert.equal(g.streak,i+1);
   assert.equal(g.inventory.stock.batter,6-i);
  }
  const last=g.target;
  assert.ok(!circleToPour(g));assert.ok(g.inventory.request());tick(g,51);
  assert.equal(g.target,last);assert.ok(circleToPour(g));deliver(g);
  assert.equal(g.inventory.stock.batter,7);assert.ok(g.soldOut);
 }
});

test('ordinary service stays open past the old time limit and replaces departed guests',()=>{
 const g=start(1);deliver(g);g.paused=true;
 const live=g.target;
 g.newCustomer();tick(g,1600);assert.equal(g.customers.length,1);assert.equal(g.target,live);
 g.paused=false;tick(g,1600);
 assert.ok(!g.ended);assert.ok(g.lost>0);assert.equal(g.roster.left,1);
 assert.notEqual(g.target.id,live.id);assert.deepEqual(g.target.recipe,live.recipe);
 deliver(g);assert.ok(g.soldOut);
});

test('practice and the 90-second challenge stay outside ordinary service',()=>{
 const practice=new Game(()=>.1,freshProfile(),true);
 practice.started=true;practice.newCustomer();cookOrder(practice);assert.ok(practice.serve());
 assert.equal(practice.customers.length,0);assert.ok(!practice.soldOut);assert.ok(!practice.settleService());
 const rush=Game.rushHour('classic');
 rush.started=true;rush.newCustomer();rush.tick(2);assert.equal(rush.time,90);
 cookOrder(rush);assert.ok(rush.serve());assert.equal(rush.customers.length,1);
 assert.deepEqual(rush.target.recipe,rush.rush.nextRecipe());
 rush.tick(89);assert.ok(!rush.ended);rush.tick(1);
 assert.ok(rush.ended);assert.ok(!rush.soldOut);assert.ok(!rush.settleService());
});
