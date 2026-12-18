import test from 'node:test';
import assert from 'node:assert/strict';
import {Cooking,Game,Inventory} from '../dist/js/systems/game.js';
import {Scene} from '../dist/js/render/scene.js';
import {getLanguage,setLanguage} from '../dist/js/i18n.js';
import {spreadBatter,spreadEgg} from './helpers.mjs';

function drop(p,stock,x=640,y=502){
 if(p.stage==='empty'){p.add('batter',stock);spreadBatter(p);}
 p.add('egg',stock);assert.ok(p.beginEgg(x,y));assert.ok(p.pullEgg(x+56,y,stock));
}
test('ten immediate yolk swipes follow the exact same manual coating as settled swipes',()=>{
 for(let trial=0;trial<10;trial++){
  const fast=new Cooking(),normal=new Cooking(),x=573+trial*13,sign=trial%2?1:-1;
  for(const pan of [fast,normal]){
   drop(pan,new Inventory(),x);
   if(pan===normal)pan.tick(.3);
   pan.beginBrush(x,502);pan.drag(x+sign*75,502,75);
   pan.drag(x+sign*75,526,24);
  }
  assert.equal(fast.eggSpread,0);assert.equal(fast.eggLayers[0].broken,false);
  fast.tick(.27);assert.equal(fast.eggSpread,0);fast.tick(.03);
  const egg=fast.eggLayers[0];
  assert.ok(egg.spread>0&&egg.spread<1&&egg.broken);
  assert.equal(egg.strokes[0].x,x);assert.equal(egg.strokes[0].y,502);
  assert.deepEqual(egg.covered,normal.eggLayers[0].covered);
  assert.deepEqual(egg.strokes,normal.eggLayers[0].strokes);
  const count=egg.strokes.length;fast.tick(.1);assert.equal(egg.strokes.length,count);
  fast.drag(x,530,75);assert.ok(egg.strokes.length>count);
 }
});

test('early taps, tremors, missed yolks, jumps and cancellations never paint a settling egg',()=>{
 for(const gesture of [
  p=>p.beginBrush(555,502),
  p=>{p.beginBrush(555,502);p.finishStroke();},
  p=>{p.beginBrush(555,502);for(let i=0;i<32;i++)p.drag(555+(i%2)*8,502,8);p.finishStroke();},
  p=>{p.beginBrush(712,502);p.drag(770,502,58);},
  p=>{p.beginBrush(555,502);p.drag(601,502,46);p.endStroke();},
  p=>{p.beginBrush(555,502);p.drag(585,502,30);p.drag(779,502,500);p.finishStroke();},
  p=>{p.beginBrush(555,502);p.drag(585,502,30);p.drag(856,502,271);p.drag(779,502,77);p.finishStroke();},
  p=>{p.beginBrush(555,502);p.drag(630,502,75);p.finishStroke();p.endStroke();},
  p=>{p.beginBrush(555,502);p.drag(585,502,30);p.drag(NaN,502,0);}
 ]){
  const p=new Cooking();drop(p,new Inventory(),555);gesture(p);p.tick(.32);
  assert.equal(p.eggSpread,0);assert.equal(p.eggLayers[0].broken,false);
  assert.deepEqual(p.eggLayers[0].strokes,[]);
 }
});

test('a normal early release applies a completed swipe once on landing, including a full fast loop',()=>{
 for(const duration of [.1,.20,.27,.29,.4]){
  const p=new Cooking();drop(p,new Inventory());p.beginBrush(640,502);
  for(let i=0;i<=28;i++){
   const a=i*Math.PI/14;
   p.drag(640+102*Math.cos(a),502+44*Math.sin(a),24);p.tick(duration/29);
  }
  p.finishStroke();
  if(duration<.28){assert.equal(p.eggSpread,0);assert.equal(p.eggLayers[0].broken,false);}
  p.tick(.3);
  assert.equal(p.eggSpread,1);assert.ok(p.canFlip(1,true));
  const yolk=p.eggLayers[0],strokes=structuredClone(yolk.strokes);
  assert.equal(yolk.loaded,false);assert.equal(p.eggLast,null);
  p.finishStroke();p.tick(.3);assert.deepEqual(yolk.strokes,strokes);
 }
});

test('separate swipes before landing keep both paths, ignore later taps, and leave the gap untouched',()=>{
 const p=new Cooking();drop(p,new Inventory(),510);
 p.beginBrush(510,502);p.drag(556,502,46);p.finishStroke();
 p.beginBrush(727,502);p.drag(770,502,43);p.finishStroke();
 p.beginBrush(640,502);p.drag(642,502,2);p.finishStroke();
 p.tick(.31);
 const {strokes}=p.eggLayers[0];
 assert.ok(strokes.some(s=>s.x===510&&s.move));
 assert.ok(strokes.some(s=>s.x===727&&s.move));
 assert.ok(strokes.every(s=>s.x<=556||s.x>=727));
 assert.equal(p.eggLayers[0].covered[0],false);
});

test('one sparse in-pan move can cross a falling yolk between samples without painting before pickup',()=>{
 for(const [from,to] of [[510,770],[770,510]]){
  const p=new Cooking();drop(p,new Inventory(),640);
  p.beginBrush(from,502);p.drag(to,502,260);p.finishStroke();p.tick(.3);
  const egg=p.eggLayers[0];
  assert.ok(egg.broken&&egg.spread>0);
  assert.ok(Math.abs(egg.strokes[0].x-640)<42);
  assert.equal(egg.strokes.at(-1).x,to);
  assert.ok(egg.strokes.every(s=>from<to?s.x>598:s.x<682));
 }
});

test('switching pans cancels even an already lifted early swipe, without touching the next egg',()=>{
 const g=new Game(()=>.8);g.profile.panCount=2;g.pans.push(g.newPan());g.started=true;
 g.newCustomer();g.newCustomer();const original=g.cooking;
 drop(original,g.inventory);original.beginBrush(640,502);original.drag(740,502,100);original.finishStroke();
 assert.ok(g.switchPan(1));
 const next=g.cooking;drop(next,g.inventory);next.beginBrush(640,502);next.drag(520,502,120);next.finishStroke();
 for(let i=0;i<4;i++)g.tick(.1);
 assert.equal(original.eggSpread,0);assert.deepEqual(original.eggLayers[0].strokes,[]);
 assert.ok(next.eggSpread>0);assert.ok(next.eggLayers[0].strokes.every(s=>s.x<=640));
 assert.equal(g.inventory.stock.egg,10);assert.ok(g.switchPan(0));assert.equal(g.cooking.eggSpread,0);
});

test('a second egg keeps its own first stroke and a griddle change cancels it',()=>{
 for(const switchPan of [false,true]){
  const g=new Game(()=>.9);g.profile.panCount=2;g.pans.push(g.newPan());
  g.started=true;g.newCustomer();g.newCustomer();const p=g.cooking;
  drop(p,g.inventory,550);p.tick(.35);spreadEgg(p);
  const original=structuredClone(p.eggLayers[0].strokes);
  drop(p,g.inventory,710);p.beginBrush(710,502);p.drag(646,502,64);
  if(switchPan)assert.ok(g.switchPan(1));
  for(let i=0;i<4;i++)g.tick(.1);
  assert.equal(p.eggLayers[1].broken,!switchPan);
  assert.deepEqual(p.eggLayers[0].strokes,original);
  assert.equal(g.pans[1].eggLayers.length,0);assert.equal(g.inventory.stock.egg,10);
 }
 // Picking up another egg is not a cancellation. The first swipe still
 // lands at its original position if the player is already opening egg two.
 for(const delay of [0,.12,.27,.3]){
  const p=new Cooking(),stock=new Inventory();
  drop(p,stock,530);p.beginBrush(530,502);p.drag(615,502,85);p.finishStroke();
  p.tick(delay);drop(p,stock,725);p.beginBrush(725,502);p.drag(650,502,75);p.finishStroke();
  p.tick(.3);
  assert.deepEqual(p.eggLayers.map(e=>e.strokes[0].x),[530,725]);
  assert.ok(p.eggLayers.every(e=>e.broken&&!e.loaded));assert.equal(stock.stock.egg,10);
 }
});

function sauce(limit){
 const p=new Cooking(!!limit,false,limit);p.stage='flipped';p.add('sweet',new Inventory());return p;
}
function sweep(p){
 p.endStroke();p.beginBrush(500,502);p.drag(780,502,280);
}
test('brushing a stripe repeatedly can deepen its color but cannot add servings or cover the rest',()=>{
 const p=sauce();sweep(p);
 const first=structuredClone(p.strokes),coverage=p.sauce;
 assert.ok(first.every(mark=>mark.coat===1));
 sweep(p);assert.ok(p.strokes.some(mark=>mark.run!==first[0].run&&mark.coat===2));
 for(let i=0;i<40;i++)sweep(p);
 assert.equal(p.sauce,coverage);assert.ok(coverage>0&&coverage<.65);
 assert.equal(p.ingredients.sweet,1);
 assert.deepEqual(p.strokes.slice(0,first.length),first);assert.equal(p.brushTail.length,0);
 for(const cap of [.62,1,1.32]){
  const metered=sauce(cap);for(let i=0;i<10;i++)sweep(metered);
  assert.ok(metered.brushTail.length&&metered.brushTail.every(m=>metered.brushTravel-m.travel<metered.brushReach));
  assert.equal(metered.brushLimit,cap);assert.equal(metered.ingredients.sweet,1);
  assert.ok(metered.strokes.every(mark=>mark.coat===1));
 }
});
test('long strokes do not display seasoning warnings in either language',()=>{
 const p=sauce(),scene=Object.create(Scene.prototype),seen=[],language=getLanguage();
 scene.ctx=new Proxy({},{get:()=>()=>{}});
 scene.panel=(x,y,w,h)=>assert.ok(x>=364&&x+w<=916&&y>=376&&y+h<=627);
 scene.text=message=>seen.push(message);
 try{
  for(const lang of ['zh','en']){
   setLanguage(lang);
   for(let i=0;i<12;i++){
    sweep(p);scene.drawSauceBrush(457,421,-.5,'#704928',p);
   }
  }
  assert.ok(!seen.some(s=>/咸|salty/i.test(s)));
 }finally{setLanguage(language);}
});
