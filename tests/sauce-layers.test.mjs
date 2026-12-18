import test from 'node:test';
import assert from 'node:assert/strict';
import {Cooking,Inventory} from '../dist/js/systems/game.js';
import {Scene} from '../dist/js/render/scene.js';

function swipe(p,x=510,y=467,length=100){
 p.beginBrush(x,y);p.drag(x+length,y,length);p.endStroke();
}

for(const metered of [false,true])for(const [first,second] of [['sweet','chili'],['chili','sweet']]){
 test((metered?'metered':'free')+' brush · '+first+' then '+second+' preserves old marks, including saturated overlaps',()=>{
  const p=new Cooking(metered,false,.62),stock=new Inventory();
  p.stage='flipped';p.add(first,stock);
  for(let i=0;i<5;i++)swipe(p);
  const dry=structuredClone(p.strokes),wet=structuredClone(p.brushTail);
  assert.ok(dry.length&&dry.every(mark=>mark.sauce===first));
  assert.equal(p.saucePool(first),0);
  p.add(second,stock);
  assert.equal(p.activeSauce,second);
  assert.equal(p.saucePool(first),0);
  assert.equal(p.saucePool(second),1);
  assert.deepEqual(p.strokes,dry);
  assert.deepEqual(p.brushTail,wet);
  swipe(p); // The same cells must accept a different sauce.
  assert.deepEqual(p.strokes.slice(0,dry.length),dry);
  const top=p.strokes.slice(dry.length);
  assert.ok(top.length&&top.every(mark=>mark.sauce===second&&mark.coat===1));
  const inventory={...stock.stock},coverage=p.sauce,oldPool=p.saucePool(second);
  assert.ok(p.selectSauce(first));
  assert.equal(p.activeSauce,first);
  assert.deepEqual(stock.stock,inventory);
  assert.equal(p.sauce,coverage);
  assert.deepEqual(p.ingredients,{sweet:1,chili:1});
  assert.equal(p.saucePool(first),0);
  swipe(p);
  assert.equal(p.saucePool(second),oldPool);
  assert.equal(p.strokes.at(-1).sauce,first);
  assert.ok(p.strokes.at(-1).run>top.at(-1).run);
  assert.deepEqual(stock.stock,inventory);
  assert.equal(p.sauce,coverage);
  if(metered){
   assert.deepEqual([...new Set(p.brushTail.map(m=>m.sauce))],[first,second]);
   assert.equal(p.brushTail.at(-1).sauce,first);
  }else assert.equal(p.brushTail.length,0);
 });
}

test('failed pours and pan switches leave the right color loaded, selecting a ticket never draws a connector',()=>{
 const p=new Cooking(),other=new Cooking(),stock=new Inventory();
 p.stage=other.stage='flipped';
 p.add('sweet',stock);other.add('chili',stock);
 assert.equal(p.activeSauce,'sweet');
 assert.equal(other.activeSauce,'chili');
 stock.stock.chili=0;p.add('chili',stock);
 assert.equal(p.selectSauce('chili'),false);
 assert.equal(p.activeSauce,'sweet');
 stock.stock.chili=1;p.add('chili',stock);
 p.beginBrush(520,476);p.drag(560,476,40);
 const start=p.strokes.length;
 assert.ok(p.selectSauce('sweet'));
 p.drag(749,526,200);
 assert.equal(p.strokes.length,start);
 p.drag(780,526,31);p.endStroke();
 assert.ok(p.strokes.slice(start).every(m=>m.x>749&&m.sauce==='sweet'));
 p.add('chili',stock);
 assert.equal(p.activeSauce,'sweet');
 assert.ok(p.selectSauce('chili')); // No stock to buy more, but this pancake already has chili.
 p.fold();assert.equal(p.selectSauce('sweet'),false);
});

// Record the real dry surface and the individual stamps used on the wet canvas.
function paintProbe(t){
 const doc=globalThis.document;
 t.after(()=>{if(doc===undefined)delete globalThis.document;else globalThis.document=doc;});
 function canvas(){
  const c={
   images:[],paint:[],beginPath(){},save(){},restore(){},clip(){},ellipse(){},stroke(){},
   moveTo(){},quadraticCurveTo(){},lineTo(){},scale(){},rotate(){},translate(){},
   createRadialGradient(){return {addColorStop(pos,color){if(pos===0)this.center=color;}};},
   fill(){this.paint.push(this.fillStyle);},
   fillRect(){this.center=this.fillStyle.center;},
   clearRect(){this.images.length=0;},
   drawImage(img){this.images.push(img.getContext('2d'));}
  };
  return {getContext:()=>c};
 }
 globalThis.document={createElement:canvas};
 const scene=new Scene(canvas(),{market:{},trayFood:{},background:{},neighbors:{},foodAtlas:{},hands:{},kitchen:{}});
 return p=>{scene.ctx.images.length=0;scene.drawSauce(p);return scene.ctx.images;};
}

test('adding a bowl reuses the dry surface and mixed wet tips replay in paint order on a fresh scene',t=>{
 const draw=paintProbe(t),p=new Cooking(true),stock=new Inventory();
 p.stage='flipped';p.add('sweet',stock);swipe(p);
 const [surface,wet]=draw(p),brown=surface.paint.slice(),firstStamp=wet.images[0];
 assert.ok(brown.length&&firstStamp);
 p.add('chili',stock);
 assert.equal(draw(p)[0],surface);
 assert.deepEqual(surface.paint,brown);
 swipe(p,680,536,81);draw(p);
 assert.deepEqual(surface.paint.slice(0,brown.length),brown);
 assert.notEqual(surface.paint[brown.length],brown[0]);
 assert.equal(wet.images[0],firstStamp);
 assert.notEqual(wet.images.at(-1).center,firstStamp.center);
 p.selectSauce('sweet');swipe(p,540,467,65);draw(p);
 assert.equal(wet.images.at(-1),firstStamp);
 const [replayed,tail]=paintProbe(t)(p);
 assert.deepEqual(replayed.paint,surface.paint);
 assert.deepEqual(tail.images.map(s=>s.center),wet.images.map(s=>s.center));
});
