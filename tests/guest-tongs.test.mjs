import test from 'node:test';
import assert from 'node:assert/strict';
import {Game,foods,gripAt,swatAt} from '../dist/js/systems/game.hot.js';
import {clawGeometry,customerX,stationRect} from '../dist/js/ui.hot.js';
import {clawGuestAct,clawPose,paintClaw,phoneClawButton,phoneSlapPoint,wideClawButton} from '../dist/js/render/errands.hot.js';
import {portraitPoint} from '../dist/js/render/portrait.hot.js';
import {cookOrder} from './cook-order.mjs';

function stall(n=5,mode='classic'){
 const g=new Game(()=>.97);
 g.profile.shop=n>3;g.profile.mode=mode;g.started=true;
 for(let i=0;i<n;i++)g.newCustomer();
 g.theftIn=.8;return g;
}
function walk(g,seconds){
 while(seconds>1e-8){const dt=Math.min(seconds,.025);g.tick(dt);seconds-=dt;}
}
const tray=id=>stationRect(foods.findIndex(([f])=>id===f));
const centre=r=>({x:r.x+r.w/2,y:r.y+r.h/2});
const losses=g=>g.ledger.snapshot().filter(e=>e.kind==='stolen');

test('one guest telegraphs, reaches, recoils and yields the next attempt to a different guest',()=>{
 const g=stall(),[a,b,c]=g.customers;
 walk(g,.4);
 assert.deepEqual(g.clawTell,{customer:b.id,food:'ham'});
 assert.equal(clawGuestAct(g,a.id,false),undefined);
 const cue=clawGuestAct(g,b.id,false);
 assert.equal(cue.kind,'peek');assert.equal(cue.dir,1);
 assert.equal(clawGuestAct(g,b.id,true).dir,-1);
 g.paused=true;walk(g,4);
 assert.deepEqual(clawGuestAct(g,b.id,false),cue);
 g.paused=false;g.random=()=>0;
 cookOrder(g);assert.ok(g.serve());assert.equal(g.customers[0],b);
 walk(g,.43);assert.ok(g.theft.remaining>2.9);
 assert.equal(g.theft.customer,b.id);assert.equal(g.theft.food,'ham');
 assert.equal(clawGuestAct(g,b.id,false).kind,'reach');
 assert.equal(clawGeometry(g).sx,customerX(0,true)+48);
 walk(g,2.7);const p=clawPose(g);
 assert.equal(p.held,2);assert.ok(g.slap());assert.equal(g.slap(),false);
 assert.equal(clawGuestAct(g,b.id,false).kind,'caught');
 walk(g,.12);const back=clawPose(g);
 assert.equal(back.contact.hx,p.hx);assert.equal(back.contact.hy,p.hy);
 assert.ok(back.extension<p.extension);
 walk(g,.6);assert.equal(clawGuestAct(g,b.id,false),undefined);
 assert.deepEqual(losses(g),[]);
 g.theftIn=.2;walk(g,.25);
 assert.equal(g.theft.customer,c.id);assert.equal(g.theft.food,'crisp');
});

test('a departing owner or depleted tray cancels the tell without silently switching hands',()=>{
 for(const exit of ['walkout','served','empty']){
  const g=stall();walk(g,.35);
  const {customer,food}=g.clawTell;
  if(exit==='empty')g.inventory.stock[food]=0;
  if(exit==='walkout')g.customers.find(c=>c.id===customer).patience=.001;
  if(exit==='served'){assert.ok(g.selectCustomer(customer));cookOrder(g);assert.ok(g.serve());}
  walk(g,1);
  assert.equal(g.clawTell,undefined);assert.equal(g.theft,null);assert.deepEqual(losses(g),[]);
 }
});

test('the bite identifies its owner and shows precisely the units recorded on the closing ledger',()=>{
 for(const n of [1,2]){
  const g=stall(3,'tianjin');g.inventory.stock.youtiao=n;
  walk(g,.4);const {customer,food}=g.clawTell;assert.equal(food,'youtiao');
  walk(g,3.2);assert.equal(g.inventory.stock.youtiao,n);assert.deepEqual(losses(g),[]);
  walk(g,.25);assert.equal(g.theft,null);assert.equal(g.inventory.stock.youtiao,0);
  const bite=clawGuestAct(g,customer,true);assert.equal(bite.kind,'bite');
  assert.equal(bite.units,n);assert.equal(bite.food,food);
  g.paused=true;walk(g,3);assert.deepEqual(clawGuestAct(g,customer,true),bite);
  g.paused=false;walk(g,.95);assert.equal(g.snack,undefined);
  assert.deepEqual(losses(g).map(e=>e.portions),[{youtiao:n}]);
 }
});

test('taking the final slice just as the refill lands leaves nothing in the tongs',()=>{
 const g=stall();g.inventory.stock.ham=1;
 assert.ok(g.inventory.request());walk(g,2.7);assert.equal(clawPose(g).held,1);
 g.cooking.stage='flipped';g.inventory.refill=.01;g.addFood('ham');
 assert.equal(g.inventory.stock.ham,0);walk(g,.025);
 assert.equal(g.inventory.stock.ham,8);assert.equal(clawPose(g).held,0);
 walk(g,1.3);assert.equal(g.inventory.stock.ham,8);
 assert.deepEqual(losses(g),[]);assert.equal(g.snack,undefined);
});

test('the auto swatter acts without prompting or interrupting a real handoff',()=>{
 const g=stall();g.profile.kitchenEnabled=['swatter'];g.profile.kitchenOwned=['swatter'];
 cookOrder(g);const stock={...g.inventory.stock},message=g.message;
 walk(g,.9);assert.equal(g.message,message);assert.equal(g.theft.slapped,false);
 assert.notDeepEqual(portraitPoint(g,585,368),phoneSlapPoint);
 const actor=g.theft.customer;assert.ok(g.serve());assert.equal(g.theft.customer,actor);
 walk(g,.4);assert.ok(g.theft.slapped);
 assert.equal(clawGuestAct(g,actor,false).kind,'caught');
 assert.doesNotMatch(g.message,/快点|Tap/i);
 walk(g,.75);assert.equal(g.theft,null);assert.deepEqual(g.inventory.stock,stock);
 assert.equal(g.served,1);assert.deepEqual(losses(g),[]);
});

test('closing the stall during any phase removes the animation and never creates a late debit',()=>{
 for(const time of [.45,1.1,2.8,3.9]){
  const g=stall();walk(g,time);const stock={...g.inventory.stock};
  g.paused=true;assert.ok(g.closeDay());walk(g,3);
  assert.equal(g.theft,null);assert.equal(g.clawTell,undefined);assert.equal(g.snack,undefined);
  assert.deepEqual(g.inventory.stock,stock);assert.equal(losses(g).length,time>3.8?1:0);
 }
});

test('the shaft clears faces and order cards from every seat, on extension and return',()=>{
 for(const n of [1,3,5])for(const mode of ['classic','tianjin']){
  const g=stall(n,mode);
  for(const guest of g.customers)for(const food of ['crisp','scallion',mode==='classic'?'ham':'youtiao']){
   g.theft={customer:guest.id,food,remaining:3,slapped:false};
   for(let frame=0;frame<=180;frame++){
    g.theft.remaining=3-frame/60;
    const p=clawGeometry(g);
    assert.ok(Math.min(p.by,p.sy,p.hy)>=267);
    assert.ok(Math.max(p.by,p.sy)<=273);
    if(p.hy>280){
     assert.ok(p.bx<314||p.bx>980);
     assert.ok(p.hx<314||p.hx>980);
    }
    if(p.hy>=328)assert.ok(p.hx<366||p.hx>934);
    if(p.hx<303)assert.ok(p.turn>=315);
   }
  }
 }
});

test('the swatter strikes below the switch rail, even from the farthest seat',()=>{
 for(const mode of ['classic','tianjin']){
  const g=stall(5,mode);
  g.profile.kitchenEnabled=['swatter'];g.profile.kitchenOwned=['swatter'];
  for(const guest of g.customers)for(const food of ['scallion','crisp',mode==='classic'?'ham':'youtiao']){
   g.theft={customer:guest.id,food,remaining:swatAt,slapped:false};
   const p=clawGeometry(g);assert.ok(p.hy>351);
   assert.ok(g.slap());assert.deepEqual(clawGeometry(g),p);
   walk(g,.11);assert.deepEqual(clawPose(g).contact,p);
  }
 }
});

test('a phone tap under the jaws always picks the actual tray, including its last serving',()=>{
 for(const [mode,food,x,y,w] of [
  ['classic','crisp',535,975,175],['classic','scallion',10,975,175],['classic','ham',10,1098,175],
  ['tianjin','crisp',10,1221,350],['tianjin','scallion',10,1098,350],['tianjin','youtiao',360,1221,350]
 ]){
  const g=stall(5,mode);
  g.theft={customer:g.customers[2].id,food,remaining:gripAt,slapped:false};
  const width=Math.min(264,w-10),r={x:x+(w-width)/2,y:y+8,w:width,h:80};
  for(const n of [1,3,8]){
   g.inventory.stock[food]=n;
   for(const reduced of [true,false]){
    const p=clawPose(g,r,reduced);assert.equal(p.hy,p.ty);assert.equal(p.hx,p.tx);
    assert.deepEqual(portraitPoint(g,p.hx,p.hy),centre(tray(food)));
    assert.deepEqual(portraitPoint(g,x+w/2,y+61),centre(tray(food)));
   }
  }
  const {x:bx,y:by}=centre(phoneClawButton);
  assert.deepEqual(portraitPoint(g,bx,by),phoneSlapPoint);
  assert.ok(g.slap());assert.notDeepEqual(portraitPoint(g,bx,by),phoneSlapPoint);
 }
});

test('wide tongs cannot take a customer, order or ingredient tap even over the target slice',()=>{
 const g=stall(),noop=()=>{};
 const ctx=new Proxy({globalAlpha:1},{get:(o,k)=>o[k]??noop});
 const view={ctx,reduced:false,ellipse:noop,box:noop,panel:noop,text:noop,foodArt:noop,drawServingPiece:noop,
  hit(id,x,y,w,h){this.hits.push({id,x,y,w,h});}};
 const hit=({x,y})=>view.hits.findLast(r=>x>=r.x&&x<r.x+r.w&&y>=r.y&&y<r.y+r.h)?.id;
 const foodHits=foods.map(([id])=>({id,...tray(id)}));
 const guests=g.customers.map((v,i)=>({id:v.id,x:customerX(i,true)-67,y:102,w:134,h:224}));
 const base=[...foodHits,...guests,{id:'ticket',x:386,y:329,w:508,h:59}];
 for(const food of ['ham','crisp','scallion']){
  g.theft={customer:g.customers[1].id,food,remaining:3,slapped:false};
  for(const remaining of [2.9,2.55,2.3,1.9,gripAt,.74,.15]){
   g.theft.remaining=remaining;view.hits=base.slice();paintClaw(view,g);
   for(const r of base)assert.equal(hit(centre(r)),r.id);
   const {tx,ty}=clawGeometry(g);
   assert.equal(hit({x:tx,y:ty}),food);assert.equal(hit(centre(wideClawButton)),'slap');
  }
 }
});
