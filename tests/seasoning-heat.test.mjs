import test from 'node:test';
import assert from 'node:assert/strict';
import {Game,Cooking,Inventory,saltyDose,customerComment} from '../dist/js/systems/game.js';
import {changeKitchenTool,setBrushDose} from '../dist/js/systems/equipment.js';
import {freshProfile,restoreProfile} from '../dist/js/systems/progress.js';
import {setLanguage} from '../dist/js/i18n.js';

function paint(p,lanes){
 p.stage='flipped';p.add('sweet',new Inventory());
 for(let i=0;i<lanes;i++){p.endStroke();p.beginBrush(500,500);p.drag(780,500,280);}
}
function deliver(g,heat,dose=0,wrong=false){
 if(!g.target)g.newCustomer();
 g.cooking.stage='folded';g.cooking.ingredients={...g.target.recipe};
 if(wrong)g.cooking.ingredients.egg=0;
 g.cooking.heat=heat;g.cooking.foldTime=.3;g.cooking.sauceDose=dose;assert.ok(g.cooking.bag());
 const before=g.money;const accepted=g.serve();
 return {paid:g.money-before,accepted,review:g.reaction};
}
test('a normal brush keeps old marks after lifting, accumulates salt on repeated passes, and allows an unbrushed fold',()=>{
 const p=new Cooking();p.stage='flipped';p.add('sweet',new Inventory());assert.ok(p.canFold());
 p.beginBrush(505,475);p.drag(745,475,240);
 const first=p.strokes.map(s=>({...s})),firstDose=p.sauceDose;p.endStroke();p.beginBrush(530,528);p.drag(760,528,230);assert.deepEqual(p.strokes.slice(0,first.length),first);
 for(let i=0;i<28;i++){p.endStroke();p.beginBrush(520,500);p.drag(755,500,235);}
 assert.ok(p.sauceDose>firstDose&&p.salty);assert.ok(p.strokes.every(m=>!m.thin));assert.equal(p.brushTail.length,0);
 p.endStroke();const dose=p.sauceDose;p.beginBrush(500,500);p.drag(500,500,9000);assert.equal(p.sauceDose,dose);
});
test('each metered setting caps the dose and moves only the fresh coating forward',()=>{
 for(const limit of [.62,1,1.32]){
  const p=new Cooking(true,false,limit);paint(p,25);
  assert.equal(p.sauceDose,limit);assert.ok(!p.salty);assert.ok(p.brushTail.length>0&&p.brushTail.length<450);
  assert.ok(p.brushTail.every(m=>p.brushTravel-m.travel<p.brushReach));assert.ok(p.strokes.every(m=>m.thin));
  const tail=[...p.brushTail];p.tick(6);assert.deepEqual(p.brushTail,tail);
 }
});
test('raw, salty, scorched and charred meals have distinct prices, remarks and wallet entries',()=>{
 const run=(heat,dose)=>{const g=new Game(()=>.8);const result=deliver(g,heat,dose);assert.equal(g.profile.wallet,result.paid);return result;};
 const raw=run(3.99,0),ready=run(4,0),salty=run(16,saltyDose+.02),edge=run(48,0),extra=run(76,0),char=run(78,0);
 assert.equal(raw.paid,0);assert.equal(char.paid,0);assert.ok(!raw.accepted&&!char.accepted);assert.ok(ready.accepted&&edge.accepted);
 assert.ok(0<extra.paid&&extra.paid<=edge.paid&&edge.paid<ready.paid);
 assert.ok(salty.paid<ready.paid&&salty.paid>=ready.paid*.8);
 const comment=r=>customerComment(r.customer,r.actual,r.taste);
 assert.match(comment(salty.review),/咸/);assert.match(comment(raw.review),/生/);assert.match(comment(char.review),/糊透/);
 setLanguage('en');try{assert.match(comment(edge.review),/burnt/i);assert.match(comment(salty.review),/salty/i);}finally{setLanguage('zh');}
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
 deliver(g,10,0,true);assert.equal(g.streak,0);deliver(g,10,2);assert.equal(g.streak,0);
});
test('new kitchen tools respect balances, preparation, chosen dose, saves and all griddles',()=>{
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
