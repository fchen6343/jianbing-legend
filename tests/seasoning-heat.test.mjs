import test from 'node:test';
import assert from 'node:assert/strict';
import {Game,Cooking,Inventory,customerComment} from '../dist/js/systems/game.js';
import {changeKitchenTool,setBrushDose} from '../dist/js/systems/equipment.js';
import {freshProfile,restoreProfile} from '../dist/js/systems/progress.js';
import {setLanguage} from '../dist/js/i18n.js';
import {cookOrder} from './cook-order.mjs';
import {spreadBatter,brushSauce,completeFold} from './helpers.mjs';

function repeatStroke(p,lanes){
 for(let i=0;i<lanes;i++){p.endStroke();p.beginBrush(500,500);p.drag(780,500,280);}
 p.endStroke();
}
function deliver(g,heat,wrong=false){
 if(!g.target)g.newCustomer();
 const actual={...g.target.recipe};
 // Zero eggs can now be the requested amount. Always overshoot by one.
 if(wrong)actual.egg=(actual.egg??0)+1;
 if(Object.entries(actual).some(([id,n])=>g.inventory.stock[id]<n)){
  assert.ok(g.inventory.request());g.inventory.tick(6);
 }
 cookOrder(g,actual);
 assert.deepEqual(g.cooking.ingredients,actual);
 g.cooking.heat=heat;
 const before=g.money,wallet=g.profile.wallet,accepted=g.serve();
 assert.equal(g.money-before,g.profile.wallet-wallet);
 assert.equal(g.money-before,g.reaction.receipt.earned);
 return {paid:g.money-before,accepted,review:g.reaction};
}
test('a normal brush preserves old marks and one portion regardless of repeated passes, and allows an unbrushed fold',()=>{
 const p=new Cooking(),stock=new Inventory();
 p.stage='flipped';p.add('sweet',stock);assert.ok(p.canFold());
 const remaining=stock.stock.sweet;
 p.beginBrush(505,475);p.drag(745,475,240);
 const first=p.strokes.map(s=>({...s})),firstCover=p.sauce;
 assert.ok(first.length&&firstCover>0&&firstCover<1);
 p.endStroke();p.beginBrush(530,528);p.drag(760,528,230);
 assert.ok(p.sauce>firstCover);
 repeatStroke(p,1);
 const covered=p.sauce;
 repeatStroke(p,28);
 assert.equal(p.sauce,covered);
 assert.deepEqual(p.strokes.slice(0,first.length),first);
 assert.ok(p.strokes.every(m=>!m.thin));assert.equal(p.brushTail.length,0);
 assert.equal(stock.stock.sweet,remaining);
 assert.equal(p.ingredients.sweet,1);
 const travel=p.brushTravel,count=p.strokes.length;
 p.beginBrush(500,500);p.drag(500,500,9000);
 assert.equal(p.brushTravel,travel);assert.equal(p.sauce,covered);assert.equal(p.strokes.length,count);
});
test('each metered brush reach bounds the moving wet tip without limiting total coverage',()=>{
 const lengths=[];
 for(const limit of [.62,1,1.32]){
  const p=new Cooking(true,false,limit),stock=new Inventory();
  p.stage='flipped';p.add('sweet',stock);
  repeatStroke(p,25);
  assert.ok(p.sauce>0&&p.sauce<1);
  assert.equal(p.brushTravel,7000);
  assert.equal(p.brushLimit,limit);
  assert.ok(p.brushTail.length>0&&p.brushTail.length<450);
  lengths.push(p.brushTail.length);
  assert.ok(p.brushTail.every(m=>p.brushTravel-m.travel<p.brushReach));assert.ok(p.strokes.every(m=>m.thin));
  const tail=[...p.brushTail];p.tick(6);assert.deepEqual(p.brushTail,tail);
  brushSauce(p);
  assert.equal(p.sauce,1);assert.equal(p.ingredients.sweet,1);assert.equal(stock.stock.sweet,7);
  assert.equal(p.strokes.filter(m=>m.complete).length,1);
 }
 assert.ok(lengths[0]<lengths[1]&&lengths[1]<lengths[2]);
});
test('a correct order always keeps the chain, only a full coating adds a single craft coin',()=>{
 const g=new Game(()=>.8);
 for(const [index,[passes,full]] of [[0,false],[1,false],[30,false],[0,true],[30,true]].entries()){
  g.newCustomer();
  const p=g.cooking;
  g.target.recipe={batter:1,sweet:1,crisp:1};
  g.addFood('batter');spreadBatter(p);assert.ok(p.flip(0));
  g.addFood('sweet');g.addFood('crisp');
  if(full)brushSauce(p);
  repeatStroke(p,passes);
  assert.equal(p.sauce===1,full);
  completeFold(p);p.tick(.3);assert.ok(p.bag());
  const before=g.profile.wallet;
  assert.ok(g.serve());
  const {receipt,bonus,stamp}=g.reaction;
  assert.deepEqual(receipt.deductions,[]);
  assert.deepEqual([receipt.base,receipt.tip,receipt.craft],[11,index,Number(full)]);
  assert.equal(g.profile.wallet-before,11+index+Number(full));
  assert.equal(g.money,g.profile.wallet);
  assert.equal(g.streak,index+1);assert.equal(bonus,index*10);
  assert.equal(stamp,[0,0,3,0,5][index]);
 }
 assert.deepEqual([g.crafted,g.cleanServed,g.money,g.bonusPoints],[2,5,67,100]);
});
test('raw, ready, scorched and charred meals have distinct prices, remarks and wallet entries',()=>{
 const run=heat=>{
  const g=new Game(()=>.8);
  g.newCustomer();g.target.recipe={batter:1,egg:1,sweet:1,crisp:1};
  const result=deliver(g,heat);
  assert.equal(g.profile.wallet,result.paid);
  assert.equal(result.review.craft.full,true);
  return result;
 };
 const raw=run(3.99),ready=run(4),golden=run(47.99),edge=run(48),extra=run(76),char=run(78);
 assert.equal(raw.paid,0);assert.equal(char.paid,0);assert.ok(!raw.accepted&&!char.accepted);assert.ok(ready.accepted&&edge.accepted);
 assert.deepEqual([ready.paid,golden.paid,edge.paid,extra.paid],[13,13,8,5]);
 assert.deepEqual([raw,ready,golden,edge,extra,char].map(r=>r.review.receipt.craft),[0,1,1,0,0,0]);
 const comment=r=>customerComment(r.customer,r.actual,r.taste);
 assert.match(comment(edge.review),/糊/);assert.match(comment(raw.review),/生/);assert.match(comment(char.review),/糊透/);
 setLanguage('en');try{
  assert.match(comment(edge.review),/burnt/i);
  assert.match(comment(raw.review),/raw/i);
  assert.match(comment(char.review),/burnt through/i);
 }finally{setLanguage('zh');}
});
test('time drives color and payout independently of spreading, and bagging or pausing stops the heat',()=>{
 const p=new Cooking();p.add('batter',new Inventory());
 for(let i=0;i<=32;i++){const a=i*Math.PI/16;p.drag(640+135*Math.cos(a),505+58*Math.sin(a),30);}
 assert.equal(p.stage,'egg');assert.equal(p.browning,0);assert.equal(p.doneness,'raw');p.tick(4);assert.equal(p.doneness,'ready');
 p.stage='folded';p.tick(45);assert.equal(p.doneness,'scorched');const heat=p.heat;assert.ok(p.bag());p.tick(90);assert.equal(p.heat,heat);
 const g=new Game();g.started=true;g.addFood('batter');g.tick(.1);g.paused=true;g.tick(.1);assert.equal(g.cooking.heat,.1);
 const heavy=new Cooking(false,true);heavy.stage='flipped';heavy.tick(48);assert.equal(heavy.doneness,'ready');heavy.tick(20);assert.equal(heavy.doneness,'scorched');heavy.tick(35);assert.equal(heavy.doneness,'charred');
});
test('clean orders award capped combo points separately from the wallet; mistakes and refusals reset the streak',()=>{
 const g=new Game(()=>.8);
 for(const expected of [0,10,20,30,40,40])assert.equal(deliver(g,10).review.bonus,expected);
 assert.equal(g.bonusPoints,140);assert.equal(g.bestStreak,6);const previous=g.profile.wallet;
 assert.equal(deliver(g,80).paid,0);assert.equal(g.profile.wallet,previous);assert.equal(g.streak,0);assert.equal(deliver(g,11).review.bonus,0);
 const wrong=deliver(g,10,true);
 assert.equal(wrong.accepted,false);
 assert.equal(wrong.review.actual.egg,(wrong.review.customer.recipe.egg??0)+1);
 assert.deepEqual([wrong.paid,wrong.review.bonus,wrong.review.receipt.craft,wrong.review.receipt.tip,g.streak],[3,0,0,0,0]);
 assert.equal(deliver(g,10).review.bonus,0);assert.equal(g.streak,1);
 assert.equal(deliver(g,48).review.bonus,0);assert.equal(g.streak,0);
});
test('an extra egg is a guaranteed mistake even on a zero-egg ticket',()=>{
 for(const egg of [0,1,2]){
  const g=new Game(()=>.8);
  deliver(g,8);assert.equal(g.streak,1);
  g.newCustomer();g.target.recipe=egg?{batter:1,egg,sweet:1}:{batter:1,sweet:1};
  const {accepted,review,paid}=deliver(g,8,true);
  assert.equal(accepted,false);assert.equal(review.actual.egg,egg+1);
  assert.deepEqual([paid,review.receipt.craft,review.receipt.tip,review.bonus,g.streak],[3,0,0,0,0]);
  assert.equal(review.receipt.deductions[0].reason,'wrong');
 }
});
test('new kitchen tools respect balances, preparation, chosen brush setting, saves and all griddles',()=>{
 const p=freshProfile();const shop=new Game(()=>.8,p);assert.equal(changeKitchenTool(shop,'meteredBrush'),false);p.wallet=160;p.panCount=2;
 for(const id of ['meteredBrush','heavyPlate','supplyCart'])assert.ok(changeKitchenTool(shop,id));
 assert.equal(p.wallet,12);assert.ok(setBrushDose(shop,1));assert.equal(setBrushDose(shop,9),false);
 const saved=restoreProfile(JSON.stringify(p)),service=new Game(()=>.8,saved);
 assert.ok(service.pans.every(p=>p.heavyPlate&&p.meteredBrush&&p.brushLimit===.62));
 service.started=true;service.addFood('batter');assert.ok(service.inventory.request());service.inventory.tick(2.9);assert.equal(service.inventory.stock.batter,7);
 service.inventory.tick(.11);assert.equal(service.inventory.stock.batter,8);
 assert.equal(changeKitchenTool(service,'heavyPlate'),false);assert.equal(setBrushDose(service,3),false);
 service.ended=true;assert.ok(changeKitchenTool(service,'meteredBrush'));assert.equal(saved.wallet,12);assert.equal(new Game(()=>.8,saved).cooking.meteredBrush,false);
 const old=restoreProfile('{"version":1,"wallet":55,"kitchenEnabled":["heavyPlate"]}');assert.equal(old.wallet,55);assert.deepEqual(old.kitchenOwned,[]);assert.deepEqual(old.kitchenEnabled,[]);
});
test('closing early requires a paused service, includes completed sales only and settles once',()=>{
 const g=new Game(()=>.8);g.started=true;deliver(g,9);g.addFood('batter');const money=g.money,served=g.served;
 assert.equal(g.closeDay(),false);g.paused=true;assert.ok(g.closeDay());assert.ok(g.ended);assert.equal(g.time,0);assert.equal(g.paused,false);
 g.tick(.1);assert.equal(g.money,money);assert.equal(g.profile.wallet,money);assert.equal(g.served,served);assert.equal(g.closeDay(),false);
 const practice=new Game(()=>.8,undefined,true);practice.started=true;practice.paused=true;assert.equal(practice.closeDay(),false);
});
