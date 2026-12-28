import test from 'node:test';
import assert from 'node:assert/strict';
import {Game} from '../dist/js/systems/game.js';
import {ProfileStore,freshProfile,restoreProfile} from '../dist/js/systems/progress.js';
import {dailyRecipe,regularPlan,regularTicket,regularLine,regularName,regularMemory,regularBadge,regularCard,regularReply,recordRegular} from '../dist/js/systems/regulars.js';
import {cookOrder} from './cook-order.mjs';
const start=p=>{const g=Game.openStall(p,()=>.23);g.started=true;g.newCustomer();return g;};
function pay(g){
 const id=g.target.id;
 cookOrder(g);assert.ok(g.serve());
 assert.equal(g.reaction.customer.id,id);return g.reaction.regular;
}
const reload=p=>restoreProfile(JSON.stringify(p));

test('daily order follows real guest slots, pays one stamp each business day and carries memories through reloads',()=>{
 for(const mode of ['classic','tianjin']){
  let p=freshProfile();p.mode=mode;
  const badge=[];
  for(let i=1;i<=12;i++){
   const id=regularCard(p,true).id;
   assert.ok(!regularCard(p,true).done);
   const g=start(p);let payments=0;
   for(let j=0;j<g.roster.total;j++){
    assert.ok(!g.ended&&g.target);
    if(Object.entries(g.target.recipe).some(([id,n])=>g.inventory.stock[id]<n)){
     assert.ok(g.inventory.request());g.inventory.tick(g.inventory.refillSeconds);
    }
    const visit=g.target.regular;
    if(visit?.daily){
     assert.equal(visit.id,id);
     assert.deepEqual(dailyRecipe(p),g.target.recipe);
    }
    if(mode==='tianjin')assert.ok(!['ham','chicken','sausage','pork','lettuce'].some(f=>!!g.target.recipe[f]));
    if(visit?.previous)assert.match(regularLine(visit,true),/上回/);
    const r=pay(g);
    if(r?.earned){
     payments++;assert.equal(r.id,id);assert.equal(r.day,i);
     assert.match(regularReply(r,false),/Stamp|Badge/);
     assert.ok(!recordRegular(p,regularPlan(p),visit,'ready').earned);
     if(r.badge)badge.push(r.badge);
     const resumed=reload(p);
     assert.ok(regularCard(resumed,false).done);
     assert.equal(dailyRecipe(resumed),undefined);
     assert.equal(resumed.regulars.stamps,i);
     assert.ok(!start(resumed).target.regular?.daily);
    }
   }
   assert.equal(payments,1,'day '+i);assert.equal(p.regulars.stamps,i);
   assert.equal(regularCard(p,true).id,id);assert.ok(regularCard(p,false).done);
   assert.ok(!/\p{Script=Han}/u.test(JSON.stringify(regularCard(p,false))));
   assert.ok(g.soldOut&&g.ended);assert.ok(g.settleService());
   assert.equal(p.days,i+1);p=reload(p);
  }
  assert.deepEqual(badge,[1,2,3,4]);assert.notEqual(regularBadge(1,false),regularBadge(4,false));
 }
});

test('only the named guest remembers a wrong order or walkout and asks again after retry',()=>{
 let p=freshProfile(),g=start(p);
 const first=g.target.regular;
 assert.equal(first.id,'wang');
 cookOrder(g,{batter:1,egg:1,sweet:1});assert.ok(!g.serve());
 assert.equal(g.reaction.regular.outcome,'wrong');
 assert.equal(p.regulars.stamps,0);
 p=reload(p);g=start(p);
 assert.match(regularLine(g.target.regular,true),/配料/);
 assert.match(regularMemory(p,'wang',false),/Wrong/);assert.match(regularMemory(p,'li',true),/还没/);
 g.target.patience=.01;g.tick(.09);
 g=start(reload(p));assert.equal(g.target.regular.previous.outcome,'left');
 assert.match(regularLine(g.target.regular,true),/没等到/);
 assert.ok(pay(g).earned);
 assert.equal(g.profile.regulars.stamps,1);
 assert.equal(g.profile.regulars.last.wang.outcome,'ready');
});

test('a daily order is pinned across recipe mode and other guests, with no duplicate guest or cross-day payout',()=>{
 const p=freshProfile();p.story.step=6;p.days=8;
 const plan=regularPlan(p),ticket=regularTicket(p,plan,undefined,[]);
 assert.ok(ticket.visit.daily);assert.equal(ticket.look,2);
 assert.equal(regularTicket(p,plan,undefined,[{regular:ticket.visit}]),undefined);
 recordRegular(p,plan,undefined,'wrong');
 p.mode='tianjin';assert.deepEqual(regularPlan(reload(p)),plan);
 for(const result of ['raw','charred','scorched','wrong','left']){
  assert.equal(recordRegular(p,plan,ticket.visit,result).earned,false);
  assert.equal(p.regulars.stamps,0);
  assert.doesNotMatch(regularMemory(p,'li',false),/\p{Script=Han}/u);
 }
 assert.ok(recordRegular(p,plan,ticket.visit,'ready').earned);
 p.days+=3;
 assert.equal(recordRegular(p,plan,ticket.visit,'ready'),undefined);
 assert.equal(regularTicket(p,regularPlan(p),undefined,[]).recipe.crisp,2);
 assert.equal(p.regulars.stamps,1);assert.equal(p.wallet,0);
 assert.equal(regularName('mei',true),'小美');
});

test('backup recovery, stale tabs, tutorial and rush never mint a second reward',()=>{
 const key='jianbing-legend:progress',data=new Map();
 const store=()=>({getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)});
 const a=new ProfileStore(store),b=new ProfileStore(store);
 assert.ok(pay(start(a.profile)).earned);assert.ok(a.save());
 pay(start(b.profile));assert.equal(b.save(),false);assert.equal(b.status,'changed');
 const broken=JSON.parse(data.get(key));broken.wallet=87;broken.regulars.stamps='?';
 data.set(key,JSON.stringify(broken));
 const fixed=new ProfileStore(store);
 assert.equal(fixed.status,'restored');assert.equal(fixed.profile.regulars.stamps,1);assert.equal(fixed.profile.wallet,87);
 assert.ok(regularCard(fixed.profile,true).done);
 const old=freshProfile();delete old.regulars;old.wallet=71;
 assert.equal(reload(old).wallet,71);assert.equal(reload(old).regulars.stamps,0);
 const p=freshProfile(),before=JSON.stringify(p.regulars);
 for(const g of [new Game(()=>.5,p,true),Game.rushHour('classic',0)]){
  g.started=true;g.newCustomer();
  assert.equal(g.target?.regular,undefined);
 }
 assert.equal(JSON.stringify(p.regulars),before);
});

test('the daily preview follows the actual house special and unserved slot without touching the save',()=>{
 for(const step of [1,2,3,4,5,6])for(const signature of ['crisp','egg']){
  for(const served of step===1?[0,1,3,7,15]:[0,1]){
   const p=freshProfile();p.story={step,served:step===6?0:served,signature};
   p.days=step;
   const before=JSON.stringify(p),recipe=dailyRecipe(p);
   assert.equal(JSON.stringify(p),before);
   const g=start(p);
   for(let i=0;i<5&&!g.customers.some(c=>c.regular?.daily);i++){
    // The opening shift only invites the next customer after a handoff.
    if(g.guidedOrder)pay(g);else g.newCustomer();
   }
   const guest=g.customers.find(c=>c.regular?.daily);
   assert.ok(guest,'Missing daily guest at '+step+' mask '+served);
   assert.deepEqual(guest.recipe,recipe);
  }
 }
});
