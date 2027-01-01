import test from 'node:test';
import assert from 'node:assert/strict';
import {Game} from '../dist/js/systems/game.hot.js';
import {freshProfile,restoreProfile} from '../dist/js/systems/progress.js';
import {canChooseSpecial,serviceIntro,readNeighborhood} from '../dist/js/systems/neighborhood.js';
import {CrispSnap,nextAction} from '../dist/js/ui.hot.js';
import {receiptLine} from '../dist/js/systems/receipt.js';
import {cookOrder} from './cook-order.mjs';
import {spreadBatter,crackEgg,spreadEgg,brushSauce,completeFold} from './helpers.mjs';

function reopen(raw){
 const profile=restoreProfile(JSON.stringify(raw));
 const g=Game.openStall(profile,()=>.34);
 g.started=true;g.newCustomer();return g;
}
function start(signature='crisp',step=2,mode='classic',served=0){
 return reopen({...freshProfile(),mode,days:step+1,story:readNeighborhood({step,signature,served})});
}
function colleague(signature='crisp',mode='classic'){
 const g=start(signature,2,mode);
 cookOrder(g);assert.ok(g.serve());assert.equal(g.target.special,signature);
 const p=g.cooking;
 g.addFood('batter');spreadBatter(p);
 for(let i=0;i<(g.target.recipe.egg||0);i++)crackEgg(p,g.inventory);
 spreadEgg(p);assert.ok(p.flip(g.requiredEggs));
 g.addFood('sweet');brushSauce(p);
 return g;
}
function finish(g){
 const p=g.cooking;completeFold(p);p.tick(.24);assert.ok(p.bag());g.serve();
 return g.reaction.receipt;
}

test('the choice opens after the plain pancake and locks during the tasting',()=>{
 const steps=[1,2,3,4,5,6];
 assert.deepEqual(steps.filter(step=>canChooseSpecial(readNeighborhood({step}))),[2,4]);
 for(const step of [2,4])assert.ok(!canChooseSpecial(readNeighborhood({step,served:1})));
 const g=start('egg',1,'classic',15);
 assert.ok(!canChooseSpecial(g.profile.story));
 cookOrder(g);assert.ok(g.serve());
 assert.ok(g.settleService());assert.ok(canChooseSpecial(g.profile.story));
 assert.match(serviceIntro(g.profile,false),/friend/);
});

for(const mode of ['classic','tianjin'])for(const signature of ['crisp','egg']){
 test('serving the companion first survives reload and still leaves Li and two other guests · '+mode+' / '+signature,()=>{
  const g=start(signature,2,mode);
  assert.deepEqual(g.target.recipe,{batter:1,egg:1,sweet:1,crisp:1,scallion:1});
  g.newCustomer();g.newCustomer();
  const friend=g.customers[1],li=g.target;
  assert.equal(friend.storySlot,undefined);
  assert.equal(friend.recipe[signature],2);
  assert.equal(friend.special,signature);
  assert.ok(g.customers.filter(c=>c.special).length===1);
  assert.ok(g.selectCustomer(friend.id));cookOrder(g);assert.ok(g.serve());
  assert.equal(g.profile.story.served,0);assert.equal(g.roster.done,1);
  assert.equal(g.target,li);assert.ok(g.profile.wallet>0);
  const resumed=reopen(g.profile);
  assert.equal(resumed.profile.wallet,g.profile.wallet);
  assert.equal(resumed.roster.left,3);
  assert.deepEqual(resumed.target.recipe,li.recipe);
  for(const place of [0,2,3]){
   assert.equal(resumed.target.place,place);
   assert.equal(resumed.target.special,undefined);
   assert.ok(!resumed.settleService());
   cookOrder(resumed);assert.ok(resumed.serve());
   assert.equal(resumed.profile.story.served,1);
   assert.equal(resumed.ended,place===3);
  }
  assert.ok(resumed.soldOut);assert.ok(resumed.settleService());
  assert.equal(resumed.profile.story.signature,signature);
  assert.equal(resumed.profile.story.step,3);
 });
}

test('a v1 save with Li already paid still has one unpaid house special',()=>{
 const g=start('egg',2,'tianjin',1);
 assert.equal(g.roster.done,1);assert.equal(g.target.special,'egg');
 const recipe={...g.target.recipe};
 cookOrder(g,{...recipe,cilantro:1});assert.ok(!g.serve());
 const resumed=reopen(g.profile);
 assert.equal(resumed.roster.left,3);assert.equal(resumed.target.special,'egg');
 assert.deepEqual(resumed.target.recipe,recipe);
 cookOrder(resumed);assert.ok(resumed.serve());assert.ok(!resumed.ended);
 assert.equal(reopen(resumed.profile).target.place,2);
});

test('snap consumes two actual portions, requires a horizontal sweep and cannot repeat or cross tickets',()=>{
 for(const side of [1,-1]){
  const g=colleague(),before=g.inventory.stock.crisp;
  assert.match(nextAction(g).key,/双脆咔嚓/);
  g.addFood('crisp');
  const snap=CrispSnap.start(g);
  assert.ok(snap);
  for(const x of [447,532,570,597,610,629,640])assert.ok(!snap.advance(g,{x,y:502}));
  assert.ok(!snap.advance(g,{x:642,y:565}));assert.ok(!snap.aimed);
  assert.equal(g.inventory.stock.crisp,before-1);
  snap.advance(g,{x:640,y:501});assert.ok(snap.advance(g,{x:640+side*99,y:497}));
  assert.ok(!snap.advance(g,{x:640-side*99,y:498}));
  assert.ok(!CrispSnap.start(g));assert.equal(g.inventory.stock.crisp,before-2);
  assert.equal(g.houseTrick,'crisp');
  g.cooking.caughtFor=g.target.id;
  const r=finish(g);
  assert.equal(r.earned,18);
  assert.match(receiptLine({receipt:r},true),/双脆咔嚓\+1 回铲接饼\+2/);
  assert.equal(g.movesEarned,3);
 }
});

test('a changed pan, empty tray, pause or customer change cancels the second piece',()=>{
 for(const event of ['empty','pause','swap','discard','leave']){
  const g=colleague();g.addFood('crisp');
  const snap=CrispSnap.start(g);snap.advance(g,{x:640,y:502});
  if(event==='empty')g.inventory.stock.crisp=0;
  if(event==='pause')g.paused=true;
  if(event==='swap'){g.newCustomer();g.selectCustomer(g.customers[1].id);}
  if(event==='discard')g.discard();
  if(event==='leave')g.customers.length=0;
  const stock=g.inventory.stock.crisp;
  assert.ok(!snap.advance(g,{x:735,y:503}));assert.equal(g.inventory.stock.crisp,stock);
  assert.ok(!g.houseTrick);assert.ok(!snap.pan.snappedFor);
 }
});

test('two taps still work. Only clean specials earn the extra coin',()=>{
 const manual=colleague();manual.addFood('crisp');manual.addFood('crisp');
 const normal=finish(manual);
 assert.equal(normal.earned,15);assert.ok(!normal.special);
 for(const wrong of [false,true]){
  const g=colleague('egg');g.addFood('crisp');
  if(wrong)g.addFood('cilantro');
  const bill=finish(g);
  assert.equal(bill.special,wrong?undefined:'egg');
  assert.equal(bill.earned,wrong?3:16);
 }
 const burned=colleague('egg');burned.addFood('crisp');burned.cooking.heat=burned.cooking.scorchAt;
 assert.ok(!finish(burned).special);
});

test('the chosen recipe gets one place per free-play day and none in rush or practice',()=>{
 let g=start('crisp',6);
 for(const count of [6,7,8,6]){
  assert.equal(g.roster.total,count);
  for(let n=1;n<=count;n++){
   assert.equal(g.target.special,n===4?'crisp':undefined);
   if(n===4)assert.equal(g.target.recipe.crisp,2);
   if(Object.entries(g.target.recipe).some(([id,amount])=>g.inventory.stock[id]<amount)){
    assert.ok(g.inventory.request());g.inventory.tick(g.inventory.refillSeconds);
   }
   cookOrder(g);assert.ok(g.serve());
  }
  assert.ok(g.soldOut&&g.ended);assert.ok(g.settleService());
  g=reopen(g.profile);
 }
 for(const run of [Game.rushHour('classic'),new Game(()=>.2,g.profile,true)]){
  run.started=true;run.newCustomer();assert.equal(run.target.special,undefined);
  assert.ok(!CrispSnap.start(run));
 }
});


test('a pair belongs to the ticket being made when the yolks actually mix',()=>{
 const g=start('egg');g.newCustomer();
 const li=g.target,friend=g.customers[1],p=g.cooking;
 g.addFood('batter');spreadBatter(p);
 crackEgg(p,g.inventory);crackEgg(p,g.inventory);spreadEgg(p);
 assert.ok(p.mixedEggsFor(li.id));assert.ok(g.selectCustomer(friend.id));
 assert.ok(!g.houseTrick);assert.ok(!p.mixedEggsFor(friend.id));
});

test('two fresh eggs that reach full coverage separately do not count as one sweep',()=>{
 const g=start('egg');g.newCustomer();g.selectCustomer(g.customers[1].id);
 const p=g.cooking;
 g.addFood('batter');spreadBatter(p);
 crackEgg(p,g.inventory,471,502);crackEgg(p,g.inventory,809,502);
 p.beginBrush(471,502);
 for(const r of [124,70])for(let i=0;i<=64;i++){
  const a=Math.PI*(1+i/32);
  p.drag(640+Math.cos(a)*r,502+Math.sin(a)*r*.435,16);
 }
 p.endStroke();
 assert.deepEqual(p.eggLayers.map(e=>e.spread),[1,0]);
 spreadEgg(p);assert.equal(p.eggSpread,1);assert.ok(!p.eggsTogether);
 assert.ok(!g.houseTrick);
});

test('a snapped pair loses its bonus if a piece is taken out and replaced by a tap',()=>{
 const g=start();g.newCustomer();const li=g.target,friend=g.customers[1];
 g.selectCustomer(friend.id);
 const p=g.cooking;g.addFood('batter');spreadBatter(p);crackEgg(p,g.inventory);spreadEgg(p);p.flip();
 g.addFood('crisp');const pair=CrispSnap.start(g);
 pair.advance(g,{x:640,y:505});assert.ok(pair.advance(g,{x:740,y:505}));
 assert.equal(g.houseTrick,'crisp');
 g.selectCustomer(li.id);assert.ok(g.liftExtra('crisp'));
 g.selectCustomer(friend.id);g.addFood('crisp');
 assert.equal(p.ingredients.crisp,2);assert.ok(!g.houseTrick);
});

test('when a new guest wants more eggs, a flipped pancake never suggests adding a raw egg',()=>{
 const g=start('egg');const li=g.target,p=g.cooking;
 g.addFood('batter');spreadBatter(p);crackEgg(p,g.inventory);spreadEgg(p);
 g.addFood('scallion');assert.ok(p.flip());g.addFood('sweet');brushSauce(p);g.addFood('crisp');
 g.newCustomer();const extra=g.customers[1];assert.ok(g.selectCustomer(extra.id));
 assert.ok(g.missedEgg);
 assert.equal(nextAction(g).key,'翻面后不能补蛋');
 assert.ok(!nextAction(g).focus.includes('food:egg'));
 assert.equal(g.addFood('egg'),'翻面后不能补蛋');
 completeFold(p);assert.equal(nextAction(g).key,'翻面后不能补蛋');
 g.selectCustomer(li.id);assert.ok(!g.missedEgg);assert.ok(g.canCarryFold);
 p.tick(.24);assert.ok(p.bag());assert.ok(g.serve());assert.equal(g.money,14);
});

test('switching customers before a fast yolk stroke settles cannot transfer its reward',()=>{
 const g=start('egg'),p=g.cooking;
 g.newCustomer();const [li,friend]=g.customers;
 g.addFood('batter');spreadBatter(p);crackEgg(p,g.inventory,601,502);
 p.add('egg',g.inventory);p.beginEgg(674,502);assert.ok(p.pullEgg(739,502,g.inventory));
 p.beginBrush(601,502);p.drag(674,502,73);p.drag(734,502,60);p.finishStroke();
 assert.ok(g.selectCustomer(friend.id));p.tick(.35);
 spreadEgg(p);assert.equal(p.eggSpread,1);
 assert.ok(p.mixedEggsFor(li.id));assert.ok(!g.houseTrick);
});
