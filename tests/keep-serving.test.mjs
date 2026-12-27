import test from 'node:test';
import assert from 'node:assert/strict';
import {Game,isPlain,foods} from '../dist/js/systems/game.js';
import {circleToPour} from '../dist/js/systems/first.js';
import {freshProfile,restoreProfile} from '../dist/js/systems/progress.js';
import {cookOrder} from './cook-order.mjs';

function start(step,options={},roll=.25){
 const profile=freshProfile();
 profile.story.step=step;profile.days=step;
 Object.assign(profile,options);
 return open(profile,roll);
}
function open(profile,roll=.25){
 const g=Game.openStall(profile,()=>roll);
 g.started=true;g.newCustomer();
 return g;
}
function deliver(g){
 const before=g.target;
 assert.ok(before);
 cookOrder(g);
 assert.equal(g.shortShiftAvailable,false);
 assert.ok(g.serve());
 assert.equal(g.reaction.customer,before);
 assert.ok(g.target&&g.target!==before);
}
function tick(g,frames){for(let i=0;i<frames;i++)g.tick(.1);}

test('the fifth plain pancake bridges the first four tickets to a stamp, then the festival reward',()=>{
 for(const mode of ['classic','tianjin']){
  const g=start(1,{mode});
  for(let i=0;i<4;i++){
   assert.ok(!g.finishIntro());
   deliver(g);
  }
  assert.ok(g.shortShiftAvailable);
  assert.ok(isPlain(g.target.recipe));
  const before=g.money;
  assert.ok(circleToPour(g));
  deliver(g);
  assert.equal(g.reaction.stamp,5);assert.equal(g.money,before+13);
  assert.ok(g.shortShiftAvailable);
  assert.ok(!isPlain(g.target.recipe));
  deliver(g);
  assert.ok(g.profile.owned.includes('spring-reward'));
  assert.ok(g.finishIntro());
  assert.ok(!g.finishIntro());assert.equal(g.served,6);
  assert.ok(g.story.settle());assert.ok(!g.story.settle());
 }
});

test('a failed fourth order retries the same request and reload does not repeat the guaranteed white pancake',()=>{
 const g=start(1);
 for(let i=0;i<3;i++)deliver(g);
 cookOrder(g,{...g.target.recipe,cilantro:1});
 assert.ok(!g.serve());assert.equal(g.target.recipe.egg,2);
 assert.ok(!g.shortShiftAvailable);
 const resumed=open(restoreProfile(JSON.stringify(g.profile)));
 deliver(resumed);
 assert.ok(isPlain(resumed.target.recipe));
 const saved=JSON.stringify(resumed.profile);
 for(const roll of [0,.25,.95]){
  const next=open(restoreProfile(saved),roll);
  assert.ok(next.shortShiftAvailable);assert.equal(next.served,0);
  assert.ok(!isPlain(next.target.recipe));
  assert.equal(next.profile.wallet,resumed.profile.wallet);
  assert.ok(next.finishIntro());
 }
});

test('all neighborhood goals allow closing at any later empty counter, including a restored goal',()=>{
 for(const [i,count] of [4,1,3,2,3].entries()){
  const g=start(i+1);
  for(let j=0;j<count;j++){
   assert.equal(g.shortShiftAvailable,false);
   deliver(g);
  }
  assert.ok(g.shortShiftAvailable);assert.ok(circleToPour(g));
  const restored=open(restoreProfile(JSON.stringify(g.profile)));
  assert.ok(restored.shortShiftAvailable);
  restored.paused=true;assert.ok(!restored.finishIntro());
  restored.paused=false;
  deliver(restored);
  assert.ok(restored.finishIntro());assert.ok(restored.closedEarly);
  assert.ok(restored.story.settle());assert.equal(restored.profile.story.step,i+2);
  assert.ok(!restored.story.settle());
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
  assert.equal(g.shortShiftAvailable,step===2);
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

test('the third morning keeps its three special tickets and then resumes ordinary arrivals',()=>{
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
 assert.ok(g.shortShiftAvailable);
 assert.equal(g.spawn,due);
 tick(g,Math.ceil(due*10)+1);
 assert.equal(g.customers.length,2);
 assert.ok(g.spawn>8&&g.spawn<=9);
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
 assert.ok(g.story.complete);assert.ok(!g.finishIntro());
 const next=g.target;
 assert.notEqual(next.id,second.id);assert.equal(g.customers.length,2);
 assert.ok(circleToPour(g));
 assert.ok(g.selectCustomer(second.id));assert.equal(g.activePan,0);
 assert.equal(g.target,second);assert.equal(g.cooking,parked);
 assert.ok(g.serve());assert.equal(g.target,next);
 assert.ok(g.shortShiftAvailable);
 g.addFood('batter');assert.ok(g.switchPan(2));
 assert.equal(g.target,undefined);assert.ok(!circleToPour(g));assert.ok(!g.finishIntro());
 assert.ok(g.selectCustomer(next.id));assert.equal(g.activePan,0);
 assert.ok(g.discard());assert.ok(g.finishIntro());
});

test('continuous service keeps the actual pantry, even after tickets outnumber the first supply',()=>{
 for(const mode of ['classic','tianjin']){
  const g=start(6,{mode});
  for(let i=0;i<14;i++){
   const recipe=g.target.recipe;
   if(foods.some(([id])=>(recipe[id]||0)>g.inventory.stock[id])){
    assert.equal(i,8);
    assert.ok(!circleToPour(g));assert.ok(g.inventory.request());tick(g,51);
   }
   assert.ok(circleToPour(g));assert.ok(!g.shortShiftAvailable);
   deliver(g);
   assert.equal(g.served,i+1);assert.equal(g.streak,i+1);
   assert.equal(g.inventory.stock.batter,7-i%8);
  }
  assert.ok(!g.finishIntro());
 }
});

test('practice, timed challenge, paused and expired shifts cannot acquire ordinary walk-ins',()=>{
 const practice=new Game(()=>.1,freshProfile(),true);
 practice.started=true;practice.newCustomer();cookOrder(practice);practice.serve();
 assert.equal(practice.customers.length,0);assert.ok(!practice.finishIntro());
 const rush=Game.rushHour('classic');
 rush.started=true;rush.newCustomer();deliver(rush);
 assert.equal(rush.customers.length,1);
 assert.deepEqual(rush.target.recipe,rush.rush.nextRecipe());assert.ok(!rush.finishIntro());
 const g=start(2);deliver(g);g.paused=true;
 const live=g.target;
 g.newCustomer();assert.equal(g.customers.length,1);assert.equal(g.target,live);
 g.paused=false;g.time=.01;g.spawn=.01;g.tick(.1);g.newCustomer();
 assert.ok(g.ended);assert.ok(!g.finishIntro());assert.equal(g.customers.length,1);
});
