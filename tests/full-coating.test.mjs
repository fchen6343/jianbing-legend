import test from 'node:test';
import assert from 'node:assert/strict';
import {Cooking,Inventory,Game,eggAreas,coatingStamp} from '../dist/js/systems/game.hot.js';
import {spreadBatter,crackEgg,spreadEgg,brushSauce} from './helpers.mjs';

function eggs(...positions){
 const p=new Cooking(),stock=new Inventory();
 p.add('batter',stock);spreadBatter(p);
 for(const x of positions)crackEgg(p,stock,x,502);
 return p;
}
function sauce(metered=false){
 const p=new Cooking(metered),stock=new Inventory();
 p.stage='flipped';p.add('sweet',stock);
 return p;
}
function swipe(p,x,y,tx,ty=y,n=1){
 p.endStroke();p.beginBrush(x,y);
 for(let i=1;i<=n;i++)p.drag(x+(tx-x)*i/n,y+(ty-y)*i/n,Math.hypot(tx-x,ty-y)/n);
 p.endStroke();
}
function ring(p,r,n=24){
 for(let i=0;i<=n;i++){
  const a=2*Math.PI*i/n;
  p.drag(640+Math.cos(a)*202*r,502+Math.sin(a)*88*r,65);
 }
}
function progress(p){return p.stage==='egg'?p.eggSpread:p.sauce;}

test('three broad passes reach the rim with sparse or dense input, including two yolks in one sweep',()=>{
 for(const n of [1,5,80]){
  for(const p of [eggs(500),eggs(500,757),sauce(),sauce(true)]){
   swipe(p,500,502,798,502,n);
   assert.ok(progress(p)>0&&progress(p)<.65);
   assert.equal(p.gapTarget,null);
   swipe(p,482,458,798,458,n);
   assert.ok(progress(p)<1);
   swipe(p,785,548,495,548,n);
   assert.equal(progress(p),1);
   assert.equal(p.gapTarget,null);
   if(p.stage==='egg'){
    assert.ok(p.eggLayers.every(egg=>egg.broken&&egg.covered.every(Boolean)));
    assert.ok(p.canFlip(p.eggLayers.length,true));
   }else assert.equal(p.strokes.filter(s=>s.complete).length,1);
  }
 }
});

test('one loop can be enough to hand flip; assisted flips wait for full coverage of every real yolk',()=>{
 const p=eggs(640);p.beginBrush(640,502);
 ring(p,.82);
 assert.ok(p.eggSpread>.65&&p.eggSpread<1);
 assert.ok(p.canFlip());assert.ok(!p.canFlip(2));
 assert.ok(!p.flip(1,true));assert.equal(p.stage,'egg');
 ring(p,.36);assert.equal(p.eggSpread,1);assert.ok(p.flip(1,true));
 const manual=eggs(640);manual.beginBrush(640,502);ring(manual,.82);assert.ok(manual.flip());
 const two=eggs(640,800);
 two.beginBrush(640,502);ring(two,.5);
 assert.equal(two.eggLayers[0].spread,1);
 assert.equal(two.eggLayers[1].broken,false);
 assert.equal(two.eggSpread,0);assert.equal(two.gapTarget,null);
 assert.equal(two.canFlip(2),false);assert.equal(two.canFlip(2,true),false);
 two.endStroke();two.beginBrush(800,502);ring(two,.82);
 assert.ok(two.eggSpread>=.7&&two.eggSpread<1);
 assert.ok(two.gapTarget);assert.ok(two.canFlip(2));assert.ok(!two.canFlip(2,true));
 ring(two,.36);assert.ok(two.flip(2,true));
});

test('the hint points to an actual unpainted patch, changes after a touch-up and stops at 100%',()=>{
 for(const p of [eggs(640),sauce(),sauce(true)]){
  assert.equal(p.gapTarget,null);
  p.beginBrush(640,502);ring(p,.82,12);
  assert.ok(progress(p)>=.7&&progress(p)<1);
  const target=p.gapTarget;
  assert.ok(target&&target.x<640);
  assert.equal(p.gapTarget,target);
  const sample=eggAreas.findIndex(a=>a.x===target.x&&a.y===target.y);
  assert.ok(sample>=0);
  const marks=p.eggLayers[0]?.strokes??p.strokes;
  assert.ok(marks.every(mark=>{
   const s=coatingStamp(mark.x,mark.y,p.stage==='egg'?'egg':mark.thin?'metered':'free');
   return ((target.x-s.x)/s.rx)**2+((target.y-s.y)/s.ry)**2>1;
  }));
  const before=progress(p);swipe(p,target.x,target.y,target.x+20);
  assert.ok(progress(p)>before);assert.notDeepEqual(p.gapTarget,target);
  p.beginBrush(640,502);ring(p,.36);assert.equal(progress(p),1);assert.equal(p.gapTarget,null);
 }
});

test('leaving the pan breaks contact, while a small rim overshoot can still be coated',()=>{
 for(const p of [eggs(640),sauce(),sauce(true)]){
  swipe(p,640,502,720);
  const before=progress(p);
  const marks=p.eggLayers[0]?.strokes??p.strokes,count=marks.length;
  p.drag(1250,600,500);p.drag(464,502,60);
  assert.equal(progress(p),before);assert.equal(marks.length,count);
  p.drag(436,502,28);
  assert.ok(progress(p)>before);
  const resumed=marks.slice(count);
  assert.ok(resumed.length&&resumed.every(v=>v.x>=438&&v.x<=465));
 }
});

test('long paths keep the first coating, and repeating a small patch cannot fake completion',()=>{
 const p=eggs(640);p.beginBrush(640,502);
 for(let j=0;j<10;j++)for(let i=0;i<=60;i++)p.drag(465+(j%2?60-i:i)*5.8,500+j*4,6);
 const egg=p.eggLayers[0],before=egg.spread;
 assert.ok(egg.strokes.length>320&&before<1);
 assert.deepEqual(egg.strokes[0],{x:640,y:502,move:true});
 const original=structuredClone(egg.strokes);
 for(let i=0;i<1000;i++)p.drag(465+i%2,536,1);
 assert.equal(egg.spread,before);
 assert.deepEqual(egg.strokes.slice(0,original.length),original);
 spreadEgg(p);assert.equal(p.eggSpread,1);
 assert.deepEqual(egg.strokes.slice(0,original.length),original);
});

test('full coverage remains editable; loading a second sauce does not count as painting it',()=>{
 for(const metered of [false,true]){
  const p=sauce(metered),stock=new Inventory();
  brushSauce(p);assert.equal(p.sauce,1);
  const old=structuredClone(p.strokes);p.add('chili',stock);
  p.beginBrush(660,502);p.drag(660,502,1);p.endStroke();
  assert.deepEqual(p.strokes,old);
  swipe(p,515,502,755);assert.equal(p.strokes.at(-1).sauce,'chili');
  assert.ok(p.selectSauce('sweet'));swipe(p,755,503,515);
  assert.equal(p.strokes.at(-1).sauce,'sweet');
  assert.deepEqual(p.strokes.slice(0,old.length),old);
  assert.equal(p.strokes.filter(mark=>mark.complete).length,1);
  assert.equal(p.sauce,1);
  assert.deepEqual(p.ingredients,{sweet:1,chili:1});
 }
});

test('pan changes preserve a local gap without resuming the previous brush stroke',()=>{
 const g=new Game();g.started=true;g.pans=[eggs(640),sauce()];
 g.cooking.beginBrush(640,502);ring(g.cooking,.82);
 const target=g.cooking.gapTarget;
 assert.ok(target);assert.ok(g.switchPan(1));assert.equal(g.cooking.gapTarget,null);
 brushSauce(g.cooking);assert.equal(g.cooking.sauce,1);
 assert.ok(g.switchPan(0));assert.deepEqual(g.cooking.gapTarget,target);
 assert.equal(g.cooking.sauce,0);assert.equal(g.cooking.eggLast,null);
});

test('an early sparse sweep through separate yolks joins them only after they land',()=>{
 for(const firstSettled of [false,true])for(const reverse of [false,true]){
  const p=new Cooking(),stock=new Inventory();
  p.add('batter',stock);spreadBatter(p);
  for(const x of [510,765]){
   p.add('egg',stock);p.beginEgg(x,502);assert.ok(p.pullEgg(x+51,502,stock));
   if(x===510&&firstSettled)p.tick(.35);
  }
  const start=reverse?765:510,end=reverse?510:765;
  p.beginBrush(start,502);p.drag(end,502,255);p.finishStroke();
  assert.equal(p.eggSpread,0);assert.ok(!p.canFlip(2));
  p.tick(.29);
  const [a,b]=p.eggLayers;
  assert.ok(a.broken&&b.broken);assert.equal(a.spread,b.spread);
  assert.ok(a.spread>.35&&a.spread<.65);
  swipe(p,482,458,798);swipe(p,785,548,495);
  assert.ok(p.canFlip(2,true));assert.equal(stock.stock.egg,10);
 }
});
