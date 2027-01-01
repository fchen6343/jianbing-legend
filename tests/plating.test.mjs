import test from 'node:test';
import assert from 'node:assert/strict';
import {Game,Cooking} from '../dist/js/systems/game.hot.js';
import {TrayPass,trayRequest,servingArc,placeOnIron,positioned} from '../dist/js/render/plating.hot.js';
import {fillingPieces,wrapContour} from '../dist/js/render/scene.hot.js';
import {spreadBatter,crackEgg,spreadEgg} from './helpers.mjs';
function setup(){
 const g=new Game(()=>.2);g.started=true;g.newCustomer();
 g.target.recipe={batter:1,egg:2,sweet:1,crisp:2,scallion:1};
 return g;
}
test('pins follow the ticket, current side and held egg; a plain order never lights the eggs',()=>{
 const g=setup(),p=g.cooking;
 assert.equal(trayRequest(g,'batter'),1);assert.equal(trayRequest(g,'crisp'),0);
 g.addFood('batter');spreadBatter(p);
 assert.equal(trayRequest(g,'batter'),0);assert.equal(trayRequest(g,'egg'),2);
 crackEgg(p,g.inventory);assert.equal(trayRequest(g,'egg'),1);
 g.addFood('egg');assert.ok(p.heldEgg);assert.equal(trayRequest(g,'egg'),0);
 assert.equal(trayRequest(g,'scallion'),0);
 p.beginEgg(607,492);p.pullEgg(673,492,g.inventory);p.tick(.35);spreadEgg(p);p.flip(2);
 assert.equal(trayRequest(g,'crisp'),2);assert.equal(trayRequest(g,'egg'),0);
 g.addFood('crisp');assert.equal(trayRequest(g,'crisp'),1);
 g.paused=true;assert.equal(trayRequest(g,'crisp'),0);
 g.paused=false;g.target.recipe={batter:1};assert.equal(trayRequest(g,'crisp'),0);
});
test('dragging a portion changes the folded silhouette only on the selected pan',()=>{
 const p=new Cooking(),next=new Cooking();
 p.ingredients={lettuce:1};next.ingredients={lettuce:1};
 const pieces=fillingPieces('lettuce',0),before=wrapContour(p);
 placeOnIron(p,'lettuce',0,{x:755,y:522},true);
 assert.notDeepEqual(wrapContour(p),before);assert.deepEqual(wrapContour(next),before);
 assert.equal(positioned(next,'lettuce',0,pieces),pieces);
 const after=positioned(p,'lettuce',0,pieces);
 assert.ok(after[0].x>after[4].x);
 assert.equal(new Set(after.map(item=>item.x)).size,5);
 placeOnIron(p,'lettuce',0);assert.deepEqual(wrapContour(p),before);
});
test('even the corners of every rotated filling stay inside the pancake after an edge drop',()=>{
 for(const id of ['ham','lettuce','pork','chicken','sausage','crisp','youtiao']){
  for(let i=0;i<5;i++)for(let j=0;j<25;j++){
   const p=new Cooking(),angle=j*Math.PI/12;
   placeOnIron(p,id,i,{x:640+207*Math.cos(angle),y:502+95*Math.sin(angle)});
   const result=positioned(p,id,i,fillingPieces(id,i));
   for(const {x,y,w,h,angle:a} of result)for(const u of [-1,1])for(const v of [-1,1]){
    const dx=x-640+(u*w*Math.cos(a)-v*h*Math.sin(a))/2;
    const dy=y-502+(u*w*Math.sin(a)+v*h*Math.cos(a))/2;
    assert.ok((dx/201)**2+(dy/87)**2<=1,id+' edge '+i);
   }
  }
 }
});
function carry(phone=false,still=false){
 const g=setup(),pass=new TrayPass(),times=[0],p=g.cooking;
 p.stage='flipped';g.inventory.stock.crisp=1;g.addFood('crisp');
 const layout={sx:phone?1.4:1,sy:phone?1.6:1,toScreen:v=>v,tray:()=>({x:64,y:230,w:89,h:83})};
 const log=[];
 const ctx={save(){},restore(){},translate(x,y){log.push([x,y]);},rotate(){},scale(){},globalAlpha:1};
 const prepare=()=>({pieces:fillingPieces('crisp',0),delay:.046});
 assert.ok(pass.take(g,'crisp',0,times,{x:82,y:240,phone},still));
 const draw=(clock,pan=p,reduced=false)=>pass.draw(ctx,pan,clock,layout,prepare,()=>{},reduced);
 return {pass,g,times,p,draw,log,layout};
}
test('the very last piece stays in hand through a slow drag, then lands once on either layout',()=>{
 for(const phone of [true,false]){
  const {pass,g,p,times,log,draw}=carry(phone);
  draw(.53);assert.equal(times[0],Infinity);assert.ok(log.length>0);
  pass.move(p,{x:760,y:522,phone},{x:760,y:522});draw(.57);
  assert.ok(log.at(-1)[0]>700);
  pass.release(p,.85,{x:754,y:522});assert.ok(times[0]>.85);
  draw(.86);assert.ok(pass.moving);draw(1.7);assert.ok(!pass.moving);
  assert.equal(g.inventory.stock.crisp,0);assert.equal(p.ingredients.crisp,1);
  const items=fillingPieces('crisp',0);assert.notEqual(positioned(p,'crisp',0,items),items);
 }
});
test('a tap, early fold, pan switch, rotation or reduced motion never leaves a missing portion',()=>{
 const tap=carry();
 tap.pass.release(tap.p,.01);assert.ok(Number.isFinite(tap.times[0]));
 tap.draw(.06);assert.ok(tap.log.length);tap.draw(.89);assert.ok(!tap.pass.moving);
 for(const reason of ['fold','switch','rotation','reduced']){
  const {pass,p,times,draw,log,layout}=carry();
  if(reason==='rotation')layout.sx=1.4;
  if(reason==='fold')p.stage='folded';
  draw(.02,reason==='switch'?new Cooking():p,reason==='reduced');
  assert.equal(log.length,0);assert.equal(pass.moving,false);assert.ok(times[0]<=.02);
  pass.release(p,.03);assert.ok(times[0]<=.02);
 }
 const a={x:90,y:211},b={x:553,y:460};
 assert.deepEqual(servingArc(a,b,0),{...a,lift:0,t:0});assert.deepEqual(servingArc(a,b,1),{...b,lift:0,t:1});
 assert.ok(servingArc(a,b,.5).y<(a.y+b.y)*.5);
});

test('reduced motion keeps direct positioning without a second moving copy',()=>{
 const {p,times,pass,draw,log}=carry(true,true),row=fillingPieces('crisp',0);
 const onPan={x:740,y:482};
 draw(.02,p,true);assert.equal(log.length,0);
 pass.move(p,{x:484,y:556,phone:true},onPan);
 const first=positioned(p,'crisp',0,row);
 assert.notDeepEqual(first,row);
 assert.equal(first,positioned(p,'crisp',0,row));
 pass.release(p,.04,onPan);
 assert.ok(!pass.moving);assert.deepEqual(positioned(p,'crisp',0,row),first);
 assert.ok(times[0]<0);
});
test('a held tap starts its arc at the lifted position, with no jump back into the tray',()=>{
 for(const phone of [true,false]){
  const {p,pass,draw,log}=carry(phone);
  draw(.4);const pts=log.splice(0);
  pass.release(p,.41);draw(.41);
  assert.deepEqual(log,pts);
 }
});

test('undoing and replacing a portion between frames produces just one serving arc',()=>{
 const a=carry(),b=carry();
 a.pass.release(a.p,.01);b.pass.release(b.p,.01);
 b.times.length=0;
 b.pass.take(b.g,'crisp',.01,b.times,{x:82,y:240,phone:false});
 b.pass.release(b.p,.01);
 a.draw(.09);b.draw(.09);
 assert.ok(a.log.length);assert.deepEqual(b.log,a.log);
 b.draw(.9);assert.equal(b.pass.moving,false);
});
