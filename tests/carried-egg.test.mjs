import test from 'node:test';
import assert from 'node:assert/strict';
import {Game} from '../dist/js/systems/game.js';
import {freshProfile} from '../dist/js/systems/progress.js';
import {brushContact,carryEgg,yolkCrossing} from '../dist/js/ui.js';
import {portraitPull} from '../dist/js/render/portrait.js';
import {spreadBatter,spreadEgg} from './helpers.mjs';

const center={x:640,y:502};
function prepare(mode='classic',double=false){
 const profile=freshProfile();
 profile.mode=mode;
 if(double)profile.story.served=7;
 const game=Game.openStall(profile,()=>.25);
 game.started=true;game.newCustomer();game.addFood('batter');spreadBatter(game.cooking);
 return game;
}
function tray(game,phone){
 if(!phone)return {x:273,y:527};
 return portraitPull(game,game.profile.mode==='classic'?272.5:535,913);
}

// Follow the input handler's phases with real Cooking methods. Opening and
// picking the yolk up on the return must be distinct even at low sample rates.
function dragEgg(g,start,dt=0){
 const pan=g.cooking;
 g.addFood('egg');
 let last=start,carrying=true,cracks=0,coating=false;
 const crack=point=>{
  cracks++;
  return pan.beginEgg(point.x,point.y);
 };
 function move(p){
  if(carrying)carrying=carryEgg(pan,last,p,crack);
  if(pan.eggGrabX!==null){
   if(pan.pullEgg(p.x,p.y,g.inventory))carrying=false;
  }else if(!pan.heldEgg&&!coating){
   const cross=yolkCrossing(last,p,pan.eggLayers.at(-1));
   if(cross){
    coating=true;pan.beginBrush(cross.x,cross.y);
    pan.drag(p.x,p.y,Math.hypot(p.x-cross.x,p.y-cross.y));
   }
  }else if(coating){
   const pt=brushContact(p);
   if(pt)pan.drag(pt.x,pt.y,Math.hypot(p.x-last.x,p.y-last.y));
   else pan.endStroke();
  }
  if(dt)pan.tick(dt);
  last=p;
 }
 function line(to,n){
  const from=last;
  for(let i=1;i<=n;i++)move({x:from.x+(to.x-from.x)*i/n,y:from.y+(to.y-from.y)*i/n});
 }
 function spread(){
  move(center);
  for(const [rx,ry] of [[145,63],[73,32]])for(let i=0;i<=24;i++){
   const a=i*Math.PI/12;
   move({x:center.x+rx*Math.cos(a),y:center.y+ry*Math.sin(a)});
  }
  move(center);pan.finishStroke();pan.tick(.3);
  assert.equal(cracks,1);
 }
 return {line,move,spread};
}

test('carrying an egg to the same spot works both ways across tray layouts and sample rates',()=>{
 for(const mode of ['classic','tianjin'])for(const phone of [false,true]){
  for(const n of [10,16,24,60])for(const sign of [-1,1])for(const dt of [0,1/60]){
   const name=[mode,phone?'phone':'wide',n,sign,dt].join('/');
   const g=prepare(mode),p=g.cooking,d=dragEgg(g,tray(g,phone),dt);
   d.line(center,n);
   assert.equal(p.heldEgg?.phase,'cracked',name);
   assert.equal(g.inventory.stock.egg,12,name);
   d.line({x:640+sign*62,y:502},6);
   assert.equal(p.heldEgg,null,name);
   assert.equal(g.inventory.stock.egg,11,name);
   const [layer]=p.eggLayers;
   assert.ok(Math.hypot(layer.x-640,layer.y-502)<.001,name);
   assert.equal(layer.broken,false,name);
   d.spread();
   assert.equal(p.eggSpread,1,name);
   assert.equal(p.ingredients.egg,1,name);
   assert.equal(g.inventory.stock.egg,11,name);
  }
 }
});

test('sparse tray swipes can cross the center, but a shell pull alone never paints egg',()=>{
 for(const sign of [-1,1]){
  const g=prepare(),p=g.cooking,d=dragEgg(g,tray(g,false));
  if(sign<0)d.move({x:730,y:410});
  d.move({x:640-sign*92,y:502});d.move({x:640+sign*69,y:502});
  assert.equal(g.inventory.stock.egg,11);
  assert.equal(p.eggLayers[0].x,640);
  p.tick(.3);
  assert.equal(p.eggSpread,0);assert.equal(p.eggLayers[0].broken,false);
  d.spread();assert.equal(p.eggSpread,1);
 }
});

test('carrying past the centerline well above the yolk leaves the egg intact and returnable',()=>{
 const g=prepare(),p=g.cooking,d=dragEgg(g,tray(g,false));
 d.move({x:516,y:454});d.move({x:762,y:454});
 assert.equal(p.heldEgg.phase,'held');assert.equal(p.eggLayers.length,0);
 g.addFood('egg');
 assert.equal(p.heldEgg,null);assert.equal(g.inventory.stock.egg,12);
});

test('a released short pull keeps the original crack and resumes without taking a second egg',()=>{
 const g=prepare(),p=g.cooking,d=dragEgg(g,tray(g,true));
 d.line(center,24);d.move({x:663,y:502});
 p.releaseEgg();p.finishStroke();
 assert.equal(p.heldEgg.phase,'cracked');assert.equal(g.inventory.stock.egg,12);
 assert.ok(p.beginEgg(631,484));assert.ok(p.pullEgg(575,484,g.inventory));
 assert.equal(p.eggLayers[0].x,640);assert.equal(p.eggLayers[0].y,502);
 assert.equal(g.inventory.stock.egg,11);
});

test('separate taps still place two yolks at their chosen spots for a shared sweep',()=>{
 const g=prepare('classic',true),p=g.cooking;
 for(const [x,y] of [[599,496],[679,505]]){
  g.addFood('egg');assert.ok(p.beginEgg(x,y));
  assert.ok(p.pullEgg(x+(x<640?53:-53),y,g.inventory));
  p.tick(.3);
 }
 assert.deepEqual(p.eggLayers.map(({x,y})=>[x,y]),[[599,496],[679,505]]);
 assert.equal(g.inventory.stock.egg,10);assert.equal(p.eggSpread,0);
 spreadEgg(p);assert.equal(p.eggsTogether,true);
 assert.ok(p.canFlip(g.requiredEggs,true));
});
