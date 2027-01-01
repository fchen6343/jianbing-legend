import test from 'node:test';
import assert from 'node:assert/strict';
import {Game,Inventory,gripAt,stockCapacity} from '../dist/js/systems/game.hot.js';
import {clawLoad,clawPose,supplyDrop,supplyPose} from '../dist/js/render/errands.hot.js';
import {bladePose,catchPose,flipSeconds} from '../dist/js/render/flex.hot.js';

function approaching(){
 const g=new Game(()=>.3);g.started=true;g.newCustomer();
 g.theft={customer:g.target.id,food:'crisp',remaining:3,slapped:false};
 return g;
}
function advance(g,seconds){
 while(seconds>.1){g.tick(.1);seconds-=.1;}
 g.tick(seconds);
}
const tray={x:38,y:1010,w:118,h:90};

test('both orientations close the jaws on the tray and let the player recover a lifted portion',()=>{
 for(const r of [undefined,tray]){
  const g=approaching(),initial=g.inventory.stock.crisp;
  advance(g,1.2);
  assert.equal(clawPose(g,r).held,0);
  assert.equal(clawPose(g,r).jaw,1);
  advance(g,g.theft.remaining-gripAt+1e-8);
  const hit=clawPose(g,r);
  assert.equal(hit.jaw,0);assert.equal(hit.held,2);
  assert.ok(Math.hypot(hit.hx-hit.tx,hit.hy-hit.ty)<.001);
  advance(g,.48);
  const lifted=clawPose(g,r);
  assert.ok(lifted.y<hit.ty);assert.equal(clawLoad(g,'ham'),0);
  assert.ok(g.slap());assert.equal(g.slap(),false);
  assert.equal(clawPose(g,r).x,lifted.x);
  advance(g,.33);
  const falling=clawPose(g,r);
  assert.equal(falling.held,2);assert.ok(Math.abs(falling.x-hit.tx)<.01);
  advance(g,.03);assert.equal(clawPose(g,r).held,0);
  advance(g,.4);
  assert.equal(clawPose(g,r),null);assert.equal(g.inventory.stock.crisp,initial);
 }
});

test('a refill cannot increase the amount already pinched and a cook can still take the last portion',()=>{
 for(const useLast of [true,false]){
  const g=approaching(),inv=g.inventory,full=stockCapacity('crisp');
  inv.take('crisp',full-1);inv.request();inv.tick(3.1);
  advance(g,1.8);assert.equal(clawLoad(g,'crisp'),1);
  if(useLast){assert.ok(inv.take('crisp'));advance(g,.05);assert.equal(clawLoad(g,'crisp'),0);}
  advance(g,.2);
  assert.equal(inv.stock.crisp,full);assert.equal(clawLoad(g,'crisp'),useLast?0:1);
  advance(g,1.1);assert.equal(g.theft,null);
  assert.equal(inv.stock.crisp,full-(useLast?0:1));
  advance(g,.1);assert.equal(inv.stock.crisp,full-(useLast?0:1));
 }
});

for(const seconds of [3,5])test('delivery lands once, including late shortages, in '+seconds+' seconds',()=>{
 const inv=new Inventory(seconds);
 inv.take('egg',2);
 assert.ok(inv.request());assert.equal(inv.request(),false);assert.equal(supplyPose(inv).phase,'fetch');
 inv.tick(seconds*.36);assert.equal(supplyPose(inv).phase,'carry');
 inv.take('ham',1);inv.tick(seconds*.64-.1);
 assert.equal(supplyPose(inv).phase,'pour');
 for(const phone of [true,false]){
  const p=supplyDrop(inv,'ham',tray,phone);
  assert.equal(p.units,1);assert.ok(p.y<p.ty);assert.ok(p.alpha>0);
  assert.equal(supplyDrop(inv,'ham',tray,phone,true),null);
  assert.equal(supplyDrop(inv,'batter',tray,phone),null);
 }
 assert.equal(inv.stock.egg,stockCapacity('egg')-2);
 const before=supplyPose(inv);
 inv.tick(.1);
 assert.equal(inv.stock.egg,stockCapacity('egg'));
 assert.deepEqual(inv.delivery.units,{egg:2,ham:1});
 const after=supplyPose(inv);
 assert.equal(after.x,before.x);assert.equal(after.roll,before.roll);
 const landed=supplyDrop(inv,'egg',tray,true);
 assert.equal(landed.x,landed.tx);assert.equal(landed.y,landed.ty);
 assert.equal(supplyDrop(inv,'egg',tray,true,true).alpha,0);
 inv.take('egg');inv.tick(1.01);
 assert.equal(inv.stock.egg,stockCapacity('egg')-1);assert.equal(inv.delivery,undefined);
 assert.equal(supplyDrop(inv,'egg',tray),null);
});

test('the blade enters continuously, releases after a catch, and fades at the end of a flip',()=>{
 for(const held of [false,true]){
  let prev=bladePose(0,.8,.9,held);
  assert.equal(prev.alpha,1);
  for(let frame=1;frame<=120;frame++){
   const next=bladePose(flipSeconds*frame/120,.8,.9,held);
   assert.ok(Math.hypot(next.y-prev.y,next.depth-prev.depth)<6);
   assert.ok(next.alpha<=prev.alpha);prev=next;
  }
  assert.ok(prev.alpha<1e-8);
 }
 const before=catchPose(.18,105,-.00001,.12),contact=catchPose(.18,105,0,.12);
 assert.ok(Math.abs(contact.depth-before.depth)<.001);
 assert.equal(contact.alpha,1);
 assert.equal(catchPose(flipSeconds,105,.22,.12).alpha,0);
});
