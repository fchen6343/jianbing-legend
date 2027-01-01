import test from 'node:test';
import assert from 'node:assert/strict';
import {Game} from '../dist/js/systems/game.hot.js';
import {freshProfile,restoreProfile} from '../dist/js/systems/progress.js';
import {priceOrder,receiptLine,stampName,stampLevels} from '../dist/js/systems/receipt.js';
import {cookOrder} from './cook-order.mjs';

const starter={batter:1,egg:1,sweet:1,crisp:1};
function serve(g,{recipe=starter,actual=recipe,heat,hold=0}={}){
 if(!g.target)g.newCustomer();
 if(g.inventory.stock.batter===0){assert.ok(g.inventory.request());g.inventory.tick(6);}
 g.target.recipe=recipe;
 const wallet=g.profile.wallet,before=g.money;
 cookOrder(g,actual);
 if(heat!==undefined)g.cooking.heat=heat;
 if(hold)g.cooking.tick(hold);
 g.serve();
 const r=g.reaction,bill=r.receipt;
 assert.equal(g.profile.wallet-wallet,r.earned);
 assert.equal(g.money-before,r.earned);
 assert.equal(r.earned,bill.earned);
 assert.equal(bill.base+bill.tip+bill.craft-bill.deductions.reduce((sum,d)=>sum+d.amount,0),bill.earned);
 return r;
}

test('a guest gets one itemized bill in either language, including refused, plain and delayed orders',()=>{
 const g=new Game();
 const first=serve(g);
 assert.deepEqual(first.craft,{egg:1,sauce:1,full:true});
 assert.equal(receiptLine(first,true),'原价 ¥12 手艺+1 = ¥13');
 assert.equal(receiptLine(first,false),'¥12 +1 skill = ¥13');
 const delayed=serve(g,{hold:35});
 assert.equal(receiptLine(delayed,true),'原价 ¥12 放凉−2 手艺+1 小费+1 = ¥12');
 assert.equal(receiptLine(delayed,false),'¥12 −2 cold +1 skill +1 tip = ¥12');
 assert.equal(delayed.bonus,10);
 const third=serve(g);
 assert.equal(receiptLine(third,true),'原价 ¥12 手艺+1 小费+2 = ¥15');
 assert.deepEqual([third.stamp,g.crafted,g.profile.wallet],[3,3,40]);
 for(const [heat,label] of [[2,'生饼'],[78,'糊透']]){
  const declined=serve(g,{heat});
  assert.equal(receiptLine(declined,true),'原价 ¥12 '+label+'−12 = ¥0');
  assert.equal(declined.bonus,0);
  assert.equal(declined.receipt.craft,0);
  assert.equal(declined.receipt.tip,0);
  assert.equal(g.profile.wallet,40);
 }
 const cold=serve(g,{hold:35,heat:55});
 assert.deepEqual(cold.receipt.deductions,[{reason:'cold',amount:2},{reason:'scorched',amount:4}]);
 assert.equal(receiptLine(cold,true),'原价 ¥12 放凉−2 焦边−4 = ¥6');
 assert.equal(receiptLine(cold,false),'¥12 −2 cold −4 scorched = ¥6');
 assert.doesNotMatch(receiptLine(cold,false),/\p{Script=Han}/u);
 const plain=serve(g,{recipe:{batter:1}});
 assert.equal(plain.earned,9);
 assert.equal(plain.receipt.base,9);
 assert.equal(receiptLine(plain,true),'实收 ¥9');
 assert.equal(receiptLine(plain,false),'Paid ¥9');
 assert.equal(plain.receipt.craft,0);
 assert.equal(g.crafted,3);
 assert.equal(g.profile.wallet,55);
 assert.equal(receiptLine(first,true),'原价 ¥12 手艺+1 = ¥13');
});

test('rounded prices, the last-coin floor and tips hold with or without a full coating',()=>{
 for(const base of [9,12,15,20,31])for(const correct of [false,true])for(const warmth of [35,66,100]){
  for(const doneness of ['raw','ready','scorched','charred'])for(const full of [false,true]){
   for(const charring of [0,.25,.8,.99,1])for(const streak of [0,1,3,8]){
    const sale={base,correct,taste:{doneness},warmth,charring,streak,full,practice:false};
    const bill=priceOrder(sale);
    const normal=correct?Math.round(base*(.8+.2*warmth/100)):3;
    const toasted=doneness==='scorched'?Math.max(1,Math.round(normal*(.78-.35*charring))):normal;
    const refused=doneness==='raw'||doneness==='charred';
    const meal=refused?0:toasted;
    const clean=correct&&doneness==='ready';
    const tip=clean?Math.max(0,Math.min(5,streak-1)):0;
    const craft=clean&&full?1:0;
    const deductions=refused?[{reason:doneness,amount:base}]:[
     {reason:correct?'cold':'wrong',amount:base-normal},
     {reason:'scorched',amount:normal-toasted},
    ].filter(d=>d.amount>0);
    assert.deepEqual(bill,{base,deductions,tip,craft,earned:meal+tip+craft,practice:false});
    assert.equal(bill.base+bill.tip+bill.craft-bill.deductions.reduce((sum,d)=>sum+d.amount,0),bill.earned);
    assert.ok(bill.deductions.every(d=>Number.isInteger(d.amount)&&d.amount>0));
    assert.deepEqual(priceOrder({...sale,practice:true}),{base:0,deductions:[],tip:0,craft:0,earned:0,practice:true});
   }
  }
 }
});

test('3, 5 and 10 clean deliveries unlock unique stamps once across reloads without changing cash or combo points',()=>{
 const first=new Game();
 const stamps=Array.from({length:10},()=>serve(first).stamp).filter(Boolean);
 assert.deepEqual(stamps,[3,5,10]);
 assert.deepEqual(stampLevels,stamps);
 for(const zh of [true,false])assert.equal(new Set(stamps.map(level=>stampName(level,zh))).size,3);
 assert.equal(first.profile.recordStreak,10);
 assert.equal(first.bonusPoints,300);
 assert.equal(first.crafted,10);
 assert.equal(first.money,12*10+35+10);
 const replay=new Game(()=>.8,restoreProfile(JSON.stringify(first.profile)));
 for(let i=0;i<10;i++)assert.equal(serve(replay).stamp,0);
 assert.equal(replay.money,first.money);
 assert.equal(replay.profile.wallet,first.money*2);
 const old=new Game(()=>.8,restoreProfile('{"version":1,"recordStreak":4}'));
 assert.deepEqual(Array.from({length:5},()=>serve(old).stamp),[0,0,0,0,5]);
});

test('a wrong order, scorched edge, refusal or walkout interrupts the run before a stamp',()=>{
 for(const mistake of [{actual:{...starter,cilantro:1}},{heat:48},{heat:0},{heat:78},'left']){
  const g=new Game();g.started=true;
  serve(g);serve(g);assert.equal(g.streak,2);
  if(mistake==='left'){
   g.newCustomer();g.target.patience=.01;g.tick(.1);assert.equal(g.lost,1);
  }else{
   const r=serve(g,mistake);
   assert.equal(r.stamp,0);
   assert.equal(r.receipt.tip,0);
   assert.equal(r.receipt.craft,0);
   assert.equal(r.bonus,0);
   if(mistake.actual)assert.equal(receiptLine(r,true),'原价 ¥12 错单−9 = ¥3');
  }
  assert.equal(g.streak,0);
  assert.equal(g.crafted,2);
  assert.equal(g.profile.recordStreak,2);
  assert.deepEqual([serve(g).stamp,serve(g).stamp,serve(g).stamp],[0,0,3]);
 }
});

test('a fully coated single egg and sweet sauce cannot earn a full mark for missing chili or a second egg',()=>{
 for(const recipe of [{...starter,chili:1},{...starter,egg:2}]){
  const g=new Game();
  const r=serve(g,{recipe,actual:starter});
  assert.deepEqual(r.craft,{egg:1,sauce:1,full:false});
  assert.deepEqual(r.receipt.deductions,[{reason:'wrong',amount:10}]);
  assert.deepEqual([r.receipt.craft,r.receipt.tip,g.crafted,g.profile.wallet,g.streak],[0,0,0,3,0]);
 }
});

test('practice cannot pay out, award points, grant stamps or update the saved record',()=>{
 const profile=freshProfile();profile.wallet=38;profile.recordStreak=2;
 const g=new Game(()=>.5,profile,true);
 for(let i=0;i<10;i++){
  const r=serve(g);assert.equal(r.stamp,0);assert.equal(r.earned,0);
  assert.equal(r.receipt.craft,0);assert.equal(r.receipt.tip,0);
  assert.equal(receiptLine(r,true),'练习 · 不计收入');
  assert.equal(receiptLine(r,false),'Practice · No earnings');
 }
 assert.equal(profile.wallet,38);
 assert.equal(profile.recordStreak,2);
 assert.equal(g.streak,0);assert.equal(g.bonusPoints,0);assert.equal(g.crafted,0);
});
