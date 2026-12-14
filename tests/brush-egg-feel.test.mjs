import test from 'node:test';
import assert from 'node:assert/strict';
import {Cooking,Game,Inventory,saltyDose} from '../dist/js/systems/game.js';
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

test('an early tap, empty swipe, lift, jump or cancelled stroke never paints a settling egg',()=>{
 for(const gesture of [
  p=>p.beginBrush(555,502),
  p=>{p.beginBrush(712,502);p.drag(770,502,58);},
  p=>{p.beginBrush(555,502);p.drag(601,502,46);p.endStroke();},
  p=>{p.beginBrush(555,502);p.drag(585,502,30);p.drag(779,502,194);},
  p=>{p.beginBrush(555,502);p.drag(585,502,30);p.drag(NaN,502,0);}
 ]){
  const p=new Cooking();drop(p,new Inventory(),555);gesture(p);p.tick(.32);
  assert.equal(p.eggSpread,0);assert.equal(p.eggLayers[0].broken,false);
  assert.deepEqual(p.eggLayers[0].strokes,[]);
 }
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
});

function sauce(limit){
 const p=new Cooking(!!limit,false,limit);p.stage='flipped';p.add('sweet',new Inventory());return p;
}
function sweep(p){
 p.endStroke();p.beginBrush(500,502);p.drag(780,502,280);
}
test('normal bristles keep earlier runs, darken on repeated coats and warn before the original penalty',()=>{
 const p=sauce();sweep(p);
 const first=structuredClone(p.strokes);
 assert.ok(first.every(mark=>mark.coat===1));
 sweep(p);assert.ok(p.strokes.some(mark=>mark.run!==first[0].run&&mark.coat===2));
 sweep(p);assert.equal(p.nearSalty,false);
 sweep(p);assert.equal(p.nearSalty,true);assert.equal(p.salty,false);
 sweep(p);assert.ok(p.nearSalty&&p.sauceDose<=saltyDose);
 sweep(p);assert.ok(!p.nearSalty&&p.salty);
 assert.deepEqual(p.strokes.slice(0,first.length),first);assert.equal(p.brushTail.length,0);
 for(const cap of [.62,1,1.32]){
  const metered=sauce(cap);for(let i=0;i<10;i++)sweep(metered);
  assert.ok(!metered.nearSalty&&!metered.salty&&metered.brushTail.length);
  assert.equal(metered.sauceDose,cap);assert.ok(metered.strokes.every(mark=>mark.coat===1));
 }
});
test('salt prompts appear on the brush in both languages inside the shared mobile crop',()=>{
 const p=sauce(),scene=Object.create(Scene.prototype),seen=[],language=getLanguage();
 scene.ctx=new Proxy({},{get:()=>()=>{}});
 scene.panel=(x,y,w,h)=>assert.ok(x>=364&&x+w<=916&&y>=376&&y+h<=627);
 scene.text=message=>seen.push(message);
 try{
  for(const lang of ['zh','en']){
   setLanguage(lang);
   for(const amount of [.1,saltyDose-.2,saltyDose+.01]){
    p.sauceDose=amount;scene.drawSauceBrush(457,421,-.5,'#704928',p);
   }
  }
  assert.deepEqual(seen,['快咸了','偏咸','Nearly salty','Salty']);
 }finally{setLanguage(language);}
});
