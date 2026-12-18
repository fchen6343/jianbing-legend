import test from 'node:test';
import assert from 'node:assert/strict';
import {Game} from '../dist/js/systems/game.js';
import {restoreProfile,freshProfile} from '../dist/js/systems/progress.js';
import {readNeighborhood,storyCount,storyIntro,storyProgress,storyGuest} from '../dist/js/systems/neighborhood.js';
import {ingredientStatus,ticketHeader,ticketMark} from '../dist/js/ui.js';
import {cookOrder} from './cook-order.mjs';

function open(profile){
 const g=Game.openStall(profile,()=>.8);
 g.started=true;g.newCustomer();
 return g;
}

for(const signature of ['egg','crisp'])for(const mode of ['classic','tianjin']){
 test('serve all five shifts through the griddle · '+signature+' / '+mode,()=>{
  let profile={...freshProfile(),mode};
  for(const [i,count] of [4,1,3,2,3].entries()){
   if(i===3)profile.story.signature=signature;
   const g=open(profile);
   assert.equal(g.story.step,i+1);
   assert.equal(g.spawn,i===2?3:9);
   for(let slot=0;slot<count;slot++){
    const guest=g.target;
    assert.equal(guest.storySlot,slot);
    if(i===0&&slot===2||i===1){
     assert.equal(guest.look,2);assert.equal(guest.noCilantro,true);
     assert.match(storyGuest(i+1,slot,false),/Mr Li/);
     assert.equal(guest.recipe.scallion,1);
    }
    if(i>=3)assert.equal(guest.recipe[signature],2);
    assert.ok(!g.story.settle());
    cookOrder(g);assert.ok(g.serve());
    assert.equal(storyCount(profile.story),slot+1);
   }
   assert.equal(g.story.complete,true);
   assert.match(storyIntro(profile.story,false),/Goal met/);
   assert.ok(g.story.settle());assert.ok(!g.story.settle());
   assert.equal(profile.story.step,i+2);assert.equal(profile.story.served,0);
   assert.ok(g.story.report(true).length>0);
   profile=restoreProfile(JSON.stringify(profile));
  }
  assert.equal(open(profile).story,undefined);
  assert.match(storyProgress(profile.story,true),signature==='egg'?/双蛋/:/双脆/);
 });
}

test('interrupted shifts keep only accepted orders, even across a reload and pan switches',()=>{
 const profile={...freshProfile(),panCount:2,story:readNeighborhood({step:5,signature:'egg'})};
 const g=open(profile);g.newCustomer();g.newCustomer();
 assert.deepEqual(g.customers.map(c=>c.storySlot),[0,1,2]);
 g.selectCustomer(g.customers[2].id);
 cookOrder(g);
 assert.ok(g.switchPan(1));assert.equal(g.target.storySlot,0);
 assert.ok(g.selectCustomer(g.customers[2].id));assert.equal(g.activePan,0);
 g.paused=true;assert.equal(g.serve(),false);assert.equal(profile.story.served,0);
 g.paused=false;assert.ok(g.serve());assert.equal(profile.story.served,4);
 assert.equal(g.story.settle(),false);
 const next=open(restoreProfile(JSON.stringify(profile)));
 next.newCustomer();next.newCustomer();
 assert.deepEqual(next.customers.map(c=>c.storySlot),[0,1,undefined]);
 next.selectCustomer(next.customers[2].id);cookOrder(next);assert.ok(next.serve());
 assert.equal(next.profile.story.served,4);
 assert.equal(next.story.settle(),false);
});

test('wrong, refused and abandoned orders return without a free chapter',()=>{
 const profile={...freshProfile(),days:30,story:readNeighborhood({step:2})};
 const g=open(profile);
 cookOrder(g,{...g.target.recipe,cilantro:1});
 assert.ok(!g.serve());assert.equal(g.target.storySlot,0);
 cookOrder(g);g.cooking.heat=0;
 assert.ok(!g.serve());assert.equal(g.target.storySlot,0);
 g.target.patience=.001;g.tick(.1);
 assert.ok(!g.story.settle());assert.equal(profile.story.served,0);
 if(!g.target)g.newCustomer();
 assert.equal(g.target.storySlot,0);
 cookOrder(g);assert.ok(g.serve());assert.ok(g.story.settle());
 assert.equal(profile.story.step,3);
});

test('day counter, practice, malformed data and old saves cannot auto-complete the story',()=>{
 const old=restoreProfile('{"version":1,"days":42,"wallet":115,"flipperOwned":true,"flipperOn":true}');
 assert.equal(old.days,42);assert.equal(old.wallet,115);assert.ok(old.flipperOn);
 assert.equal(open(old).story.step,1);assert.equal(new Game(()=>.5,old,true).story,undefined);
 for(const value of [{step:0,served:7},{step:1,served:5},{step:1,served:-1},{step:22,served:3},{step:'4',served:1}]){
  assert.deepEqual(readNeighborhood(value),freshProfile().story);
 }
 assert.equal(readNeighborhood({step:5,served:8}).served,0);
 const resumed=open({...old,story:readNeighborhood({step:1,served:7})});
 assert.equal(resumed.target.recipe.egg,2);
 assert.equal(resumed.target.storySlot,3);
});

test('ticket keeps both special requests while each missing, correct or extra food has a distinct mark',()=>{
 const g=open(freshProfile());
 assert.match(ticketHeader(g,true).bottom,/还缺 3/);
 cookOrder(g);assert.equal(ticketHeader(g,false).bottom,'All set');g.serve();
 cookOrder(g);g.serve();
 assert.equal(ticketHeader(g,true).bottom,'不要香菜');
 cookOrder(g);g.serve();
 assert.deepEqual(ticketHeader(g,false),{top:'Double egg',bottom:'No cilantro',alert:true});
 assert.equal(ticketHeader(g,true).top,'双蛋');
 const food=g.cooking.ingredients;
 food.egg=1;
 assert.equal(ingredientStatus(g,'egg'),'needed');assert.equal(ticketMark(g,'egg'),'1/2');
 food.egg=2;
 assert.equal(ingredientStatus(g,'egg'),'done');assert.equal(ticketMark(g,'egg'),'✓ 2/2');
 food.cilantro=1;
 assert.equal(ingredientStatus(g,'cilantro'),'extra');assert.equal(ticketMark(g,'cilantro'),'! +1');
 assert.equal(ticketHeader(g,true).bottom,'不要香菜');
 g.target.noCilantro=false;
 assert.equal(ticketHeader(g,true).bottom,'多放 1 份');
});

test('triple crisps keep their actual quantity on a double-egg ticket',()=>{
 const g=Game.openStall({...freshProfile(),story:readNeighborhood({step:6})},()=>.01);
 g.started=true;g.newCustomer();
 g.target.recipe={batter:1,egg:2,sweet:1,crisp:3};
 assert.equal(ticketHeader(g,false).top,'2 eggs + 3 crisps');
 assert.equal(ticketHeader(g,true).top,'双蛋 + 三脆');
 assert.equal(ticketMark(g,'crisp'),'0/3');
});
