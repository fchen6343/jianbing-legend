import test from 'node:test';
import assert from 'node:assert/strict';
import {CounterStock,shownStock} from '../dist/js/render/counter.js';
import {stockCapacity} from '../dist/js/systems/game.js';

// Observe the actual canvas calls without requiring a browser or a native image decoder.
function stockFixture(t,id){
 const oldDocument=globalThis.document;
 t.after(()=>{if(oldDocument===undefined)delete globalThis.document;else globalThis.document=oldDocument;});
 const atlas={},foodArt={},callLog=[],frames=[];
 let transforms=[];
 const ctx={
  globalAlpha:1,
  setTransform(){transforms=[];},
  translate(x,y){transforms.push(['move',x,y]);},
  rotate(a){transforms.push(['rotate',a]);},
  scale(x,y){transforms.push(['scale',x,y]);},
  save(){frames.push({a:this.globalAlpha,length:transforms.length});},
  restore(){const f=frames.pop();this.globalAlpha=f.a;transforms.length=f.length;},
  drawImage(image,...rect){
   const name=image===atlas?'atlas':image===foodArt?'food':typeof image==='string'?image:'shadow';
   callLog.push({name,rect,alpha:this.globalAlpha,transforms:[...transforms]});
  },
  createLinearGradient(){return {addColorStop(){}};},
  createRadialGradient(){return {addColorStop(){}};},
  stroke(){callLog.push({name:'stroke',color:this.strokeStyle});},
  fill(){callLog.push({name:'fill'});},
  fillRect(){},clearRect(){callLog.length=0;},beginPath(){},moveTo(){},lineTo(){},
  quadraticCurveTo(){},bezierCurveTo(){},closePath(){},clip(){},ellipse(){},arc(){}
 };
 globalThis.document={createElement(){return {getContext:()=>ctx};}};
 const stock=new CounterStock(),surface={drawImage(){}};
 return (count,clock)=>{
  stock.draw(surface,atlas,foodArt,id,count,{x:0,y:0,w:314,h:65},clock,name=>name,false);
  assert.equal(frames.length,0);
  return callLog.slice();
 };
}

test('only a top slice lifts, retaining its color while its shadow recedes at the tray',t=>{
 const draw=stockFixture(t,'ham'),full=draw(8,0);
 assert.deepEqual(draw(7,1),full);
 const moving=draw(7,1.16),done=draw(7,1.4);
 const pieces=log=>log.filter(x=>x.name==='food');
 assert.equal(pieces(full).length,8);
 assert.deepEqual(pieces(moving).slice(0,-1),pieces(done));
 const top=pieces(full).at(-1),gripped=pieces(moving).at(-1);
 assert.equal(gripped.alpha,1);
 assert.ok(gripped.transforms[0][2]<top.transforms[0][2]);
 assert.ok(gripped.transforms[0][1]<top.transforms[0][1]);
 const shadow=moving.filter(x=>x.name==='shadow').at(-1);
 assert.ok(shadow.alpha>0&&shadow.alpha<1);
 assert.equal(shadow.transforms.length,0);
 assert.equal(pieces(done).length,7);
});

test('stack height changes, last portion disappears completely and a refill rebuilds from below',t=>{
 for(const id of ['ham','sausage','lettuce','youtiao','crisp','chicken','pork','egg']){
  const draw=stockFixture(t,id),full=stockCapacity(id);
  const pieces=log=>log.filter(x=>x.name==='food'||x.name===id||
   (x.name==='atlas'&&x.rect[0]===(id==='egg'?1084:816)));
  assert.equal(pieces(draw(full,0)).length,full,id);
  for(const [i,target] of [full/2,1,0].entries()){
   draw(target,1+i);
   assert.equal(pieces(draw(target,1.8+i)).length,target,id);
  }
  draw(full,4);
  const returning=pieces(draw(full,4.37)),restored=pieces(draw(full,4.8));
  assert.ok(returning.length>=full/2&&returning.length<full,id);
  assert.deepEqual(returning.slice(0,-1),restored.slice(0,returning.length-1),id);
  assert.equal(restored.length,full,id);
 }
});

test('herbs, grains and both sauces leave the container empty after the final serving',t=>{
 for(const id of ['cilantro','scallion','sesame','chili','sweet']){
  const draw=stockFixture(t,id);
  const food=log=>log.filter(x=>x.name===id||(x.name==='atlas'&&x.rect[1]===325));
  assert.ok(food(draw(1,0)).length>0,id);
  draw(0,1);
  assert.equal(food(draw(0,1.8)).length,0,id);
  draw(8,2);
  assert.ok(food(draw(8,2.8)).length>0,id);
 }
});

test('a pour ripples and settles inside a fixed vessel, with no motion left at rest',t=>{
 for(const id of ['batter','sweet','chili']){
  const draw=stockFixture(t,id),full=draw(8,0);
  draw(7,1);
  const pour=draw(7,1.26),settled=draw(7,1.6);
  const vessel=log=>log.find(x=>x.name==='atlas'&&x.rect[1]===2);
  const lines=log=>log.filter(x=>x.name==='stroke').length;
  assert.deepEqual(vessel(pour),vessel(full),id);
  assert.deepEqual(vessel(settled),vessel(full),id);
  assert.ok(lines(pour)>lines(full),id);
  assert.equal(lines(settled),lines(full),id);
  draw(0,2);
  const empty=draw(0,2.8);
  assert.deepEqual(vessel(empty),vessel(full),id);
  if(id==='batter')assert.equal(empty.filter(x=>x.name==='fill').length,0);
 }
});

test('a quick second pour preserves both the displayed quantity and surface tilt',()=>{
 const current=shownStock({from:8,to:7,since:0,duration:.52},.21);
 const next={from:current.count,to:6,since:.21,duration:.52,carry:current.wave};
 assert.deepEqual(shownStock(next,.21),current);
 assert.deepEqual(shownStock(next,.8),{count:6,wave:0});
});
