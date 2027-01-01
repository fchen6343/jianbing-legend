import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Game} from '../dist/js/systems/game.hot.js';
import {restoreProfile} from '../dist/js/systems/progress.js';
import {applyUpgrade} from '../dist/js/systems/upgrades.js';
import {nextAction,toolEnabled,clawGeometry} from '../dist/js/ui.hot.js';
import {spreadBatter,crackEgg,spreadEgg} from './helpers.mjs';

function stall({eggs=1,mode='classic',practice=false,opening=false}={}){
 const shop=new Game();shop.profile.wallet=203;shop.profile.mode=mode;
 for(const item of ['swatter','flipper'])assert.ok(applyUpgrade(shop,'equipment',item,'buy'));
 const g=new Game(()=>.8,restoreProfile(JSON.stringify(shop.profile)),practice,opening);
 assert.equal(g.profile.wallet,0);
 g.started=true;g.newCustomer();
 g.target.recipe.egg=eggs;
 return g;
}
function ready(g){
 g.addFood('batter');spreadBatter(g.cooking);
 crackEgg(g.cooking,g.inventory);spreadEgg(g.cooking);
}
function tick(g,n){for(let i=0;i<n;i++)g.tick(.1);}

test('a single egg flips on the first update, once, even if herbs are still needed',()=>{
 const g=stall(),p=g.cooking;g.target.recipe.scallion=1;
 ready(g);assert.ok(toolEnabled(g,'flip'));assert.deepEqual(nextAction(g).focus,['scrape']);
 g.tick(.001);assert.equal(p.stage,'flipped');assert.equal(p.flippedFor,0);
 assert.equal(toolEnabled(g,'flip'),false);assert.equal(p.flip(),false);
 assert.ok(nextAction(g).focus.includes('food:scallion'));
 g.addFood('scallion');assert.equal(p.ingredients.scallion,1);
 g.tick(.1);assert.ok(p.flippedFor>0);assert.equal(p.ingredients.egg,1);
 assert.equal(g.served,0);
});

test('manual and automatic flipping both require complete batter and the whole ticket, not just one egg',()=>{
 const g=stall({eggs:2}),p=g.cooking;
 ready(g);assert.deepEqual(nextAction(g).focus,['food:egg']);
 assert.equal(toolEnabled(g,'flip'),false);assert.equal(p.flip(g.target.recipe.egg),false);
 tick(g,35);assert.equal(p.stage,'egg');
 g.addFood('egg');assert.ok(p.heldEgg);g.tick(.02);assert.equal(p.stage,'egg');
 p.beginEgg(640,502);p.pullEgg(700,502,g.inventory);p.tick(.35);
 g.tick(.02);assert.equal(p.stage,'egg');assert.equal(p.eggSpread,0);
 spreadEgg(p);p.spread=.94;g.tick(.01);assert.equal(p.stage,'egg');
 p.spread=1;g.tick(.001);assert.equal(p.stage,'flipped');
 assert.equal(g.inventory.stock.egg,10);
});

test('a held extra egg, no ticket, pause and a closed day all block automation',()=>{
 const g=stall(),p=g.cooking;ready(g);
 g.addFood('egg');assert.ok(p.heldEgg);g.tick(.01);assert.equal(p.stage,'egg');
 g.addFood('egg');assert.equal(p.heldEgg,null);
 const customer=g.customers.pop();g.tick(.01);assert.equal(p.stage,'egg');
 g.customers.push(customer);g.paused=true;tick(g,3);assert.equal(p.stage,'egg');
 assert.equal(g.closeDay(),true);tick(g,3);assert.equal(p.stage,'egg');
});

test('practice and a disabled flipper still require a manual flip',()=>{
 for(const practice of [true,false]){
  const g=stall({practice});if(!practice)g.profile.flipperOn=false;
  ready(g);tick(g,40);assert.equal(g.cooking.stage,'egg');assert.ok(toolEnabled(g,'flip'));
  assert.ok(g.cooking.flip());if(practice)assert.ok(!g.swatterActive);
 }
});

for(const mode of ['classic','tianjin']){
 test(mode+': the swatter interrupts a real reach, never pauses the player or loses inventory',()=>{
  const g=stall({mode});g.theftIn=0;g.addFood('batter');spreadBatter(g.cooking);g.addFood('egg');
  const held=g.cooking.heldEgg,stock={...g.inventory.stock};
  tick(g,3);assert.equal(g.theft.slapped,false);assert.ok(clawGeometry(g).extension>0);
  assert.doesNotMatch(g.message,/快点/);
  const left=g.theft.remaining;g.paused=true;tick(g,10);
  assert.equal(g.theft.remaining,left);assert.equal(g.slap(),false);
  g.paused=false;tick(g,2);assert.ok(g.theft.slapped);assert.equal(g.slap(),false);
  const reach=clawGeometry(g).extension;tick(g,2);assert.ok(clawGeometry(g).extension<reach);
  tick(g,6);assert.equal(g.theft,null);assert.deepEqual(g.inventory.stock,stock);
  assert.equal(g.cooking.heldEgg,held);
  g.theftIn=0;tick(g,15);assert.deepEqual(g.inventory.stock,stock);
 });
}
test('an imminent loss is blocked before the debit and guided service stays free from theft',()=>{
 const g=stall(),stock={...g.inventory.stock};
 g.theft={customer:g.target.id,food:'ham',remaining:.01,slapped:false};
 g.tick(.1);assert.ok(g.theft.slapped);tick(g,7);assert.deepEqual(g.inventory.stock,stock);
 const opening=stall({opening:true});tick(opening,175);assert.equal(opening.theftIn,15);assert.equal(opening.theft,null);
});
test('old saves and unowned swatters do not silently grant protection, disabling restores taps',()=>{
 const p=restoreProfile('{"version":1,"kitchenEnabled":["swatter"],"wallet":57}');
 const shop=new Game(()=>.8,p);assert.ok(!shop.swatterActive);
 assert.equal(applyUpgrade(shop,'equipment','swatter','buy'),false);assert.equal(p.wallet,57);
 p.wallet++;assert.ok(applyUpgrade(shop,'equipment','swatter','buy'));
 assert.ok(applyUpgrade(shop,'equipment','swatter','disable'));
 const g=new Game(()=>.8,restoreProfile(JSON.stringify(p)));assert.ok(!g.swatterActive);
 g.started=true;g.newCustomer();g.theftIn=0;tick(g,8);
 assert.ok(!g.theft.slapped);const food=g.theft.food,before=g.inventory.stock[food];
 assert.ok(g.slap());tick(g,8);assert.equal(g.inventory.stock[food],before);
 g.theftIn=0;tick(g,32);assert.equal(g.inventory.stock[food],before-2);
});
