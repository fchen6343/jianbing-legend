import test from 'node:test';
import assert from 'node:assert/strict';
import {Game} from '../dist/js/systems/game.hot.js';
import {Scene,parcelHome,liftParcel,parcelPose} from '../dist/js/render/scene.hot.js';
import {cookOrder} from './cook-order.mjs';
import {spreadBatter,completeFold} from './helpers.mjs';

test('portrait lifts use the exact pan crop, including the shorter multi-pan iron',()=>{
 for(const multi of [false,true]){
  const frame=parcelHome(true,multi,.75,.1);
  assert.equal(frame.wrap,0,'the last tuck still precedes insertion');
  const top=multi?450:416;
  assert.equal(frame.x-276*frame.size,0);
  assert.equal(frame.y-128*frame.height,top);
  assert.equal(frame.y+123*frame.height,744);
 }
});

test('a very fast handoff completes the last tuck before opening the bag',()=>{
 for(const held of [false,true])for(const progress of [0,.25,.72,1]){
  const from=parcelHome(false,false,progress,0);
  const at=t=>parcelPose(t,from,{x:445,y:272},held,from.size,from.wrap);
  let previous=at(0);
  assert.equal(previous.fold,progress);
  assert.equal(previous.wrap,0);
  for(let i=1;i<=60;i++){
   const p=at(i/120);
   if(p.fold<1)assert.equal(p.wrap,0);
   assert.ok(p.fold>=previous.fold&&p.wrap>=previous.wrap);
   assert.ok(p.size<=previous.size+1e-9);
   if(p.opacity<.05){assert.equal(p.wrap,.7);break;}
   previous=p;
  }
 }
});

test('a missed drag falls back to the iron and a second pickup starts at the actual falling pose',()=>{
 const home=parcelHome(true,false,1,.7);
 const hand={...home,x:140,y:208,tilt:.075,grip:1,size:.62,height:.62};
 assert.deepEqual(liftParcel(0,home,hand,false),home);
 assert.deepEqual(liftParcel(.09,home,hand,false),hand);
 const partial=liftParcel(.085,hand,home,true);
 assert.ok(partial.x>hand.x&&partial.x<home.x);
 assert.ok(partial.y>hand.y&&partial.y<home.y);
 assert.equal(partial.wrap,.7);
 assert.deepEqual(liftParcel(0,partial,hand,false),partial);
 assert.deepEqual(liftParcel(.19,hand,home,true),home);
});

function handoff(g=new Game(()=>.4),tall=true,folded=false){
 g.started=true;g.newCustomer();
 const pan=g.cooking,view=Object.create(Scene.prototype);
 if(folded){
  g.target.recipe={batter:1};
  g.addFood('batter');spreadBatter(pan);assert.ok(pan.flip(0));completeFold(pan);
 }else{
  g.target.recipe={batter:1,egg:1,sweet:1,crisp:1};
  cookOrder(g);
 }
 const surface={width:tall?720:1280};
 view.clock=0;view.visibleFold=1;view.bagDelay=0;
 view.paints=0;
 view.paintPacket=(_,p,frame)=>{assert.equal(p,pan);view.frame=frame;view.paints++;};
 const drag=(time,touch)=>{
  view.clock=time;view.carrying=!!touch;
  view.updateLift(g,tall,true);
  view.drawParcel(surface,g,tall);
  if(touch)view.drawHandOff(surface,pan,touch);
 };
 return {g,pan,view,surface,drag};
}

test('early automatic delivery follows the iron instead of an old pointer position, and yields to the next order',()=>{
 const {g,pan,view,surface,drag}=handoff();
 const point={x:115,y:199,over:true};
 drag(0,point);drag(.1,point);drag(.11);drag(.31);
 assert.equal(view.lift,undefined);
 pan.tick(.45);drag(.8);
 assert.ok(g.serve());view.passToGuest(g,pan,true,point);
 view.drawParcel(surface,g,true);
 const start=view.frame;
 assert.equal(start.x,360);assert.equal(start.y,parcelHome(true,false,1,.45).y);
 assert.equal(start.wrap,.45);
 const stock=g.inventory.stock.batter;
 g.addFood('batter');view.drawParcel(surface,g,true);
 assert.equal(g.inventory.stock.batter,stock-1);
 assert.equal(view.parcel,undefined);assert.equal(view.frame,start);
});

test('release continues the pose actually drawn, even during the first lift frame',()=>{
 const point={x:130,y:200,over:true};
 for(const dt of [.009,.04,.08,.16]){
  const {g,pan,view,surface,drag}=handoff();
  drag(0,point);drag(dt,point);
  const held=view.frame;
  assert.ok(g.serve());
  view.passToGuest(g,pan,true,point);view.carrying=false;
  view.drawParcel(surface,g,true);
  for(const key of ['x','y','size','height','tilt','wrap','fold','grip'])assert.equal(view.frame[key],held[key],key);
  g.tick(.05);view.drawParcel(surface,g,true);
  assert.ok(view.frame.wrap>held.wrap);
 }
});

test('a cooked sweep continues to rise while the last fold settles, but a raw sweep goes back to cook',()=>{
 for(const raw of [false,true]){
  const {g,pan,view,surface,drag}=handoff(undefined,true,true);
  if(raw)pan.heat=1;
  const point={x:119,y:198,over:true};
  view.visibleFold=.45;drag(0,point);drag(.04,point);
  const last=view.frame;
  view.queued=true;view.visibleFold=.62;drag(.066);drag(.09);
  if(raw){
   assert.ok(view.lift.returning);
   assert.ok(view.frame.y>last.y);
   drag(.27);assert.equal(view.lift,undefined);
  }else{
   assert.ok(!view.lift.returning);
   assert.ok(view.frame.y<last.y);
   assert.equal(view.frame.wrap,0);
   pan.tick(.23);assert.ok(pan.bag());drag(.23);
   const lifted=view.frame;
   assert.ok(g.serve());view.passToGuest(g,pan,true,point);
   view.drawParcel(surface,g,true);
   assert.equal(view.frame.y,lifted.y);
   assert.equal(view.frame.fold,lifted.fold);
   assert.equal(view.frame.wrap,0);
   g.reaction.age=.3;view.drawParcel(surface,g,true);
   assert.equal(view.frame.fold,1);assert.ok(view.frame.wrap>.4);
   assert.ok(view.frame.opacity>.95,'the bag remains visible during insertion');
  }
 }
});

test('grabbing a falling bag paints one packet, with no snap back to the pointer',()=>{
 const {view,drag}=handoff();
 const point={x:154,y:321,over:false};
 drag(0,point);drag(.12,point);drag(.13);drag(.18);
 const previous=view.frame,before=view.paints;
 drag(.18,{x:600,y:461,over:false});
 assert.equal(view.paints,before+1);
 assert.equal(view.frame,previous);
});

test('the receipt receives the parcel even when the next customer immediately takes the same spot',()=>{
 for(const tall of [true,false])for(const mode of ['regular','crowd','rush']){
  const game=mode==='rush'?Game.rushHour('classic'):new Game(()=>.4);
  const {g,pan,view,surface,drag}=handoff(game,tall),customer=g.target;
  if(mode==='crowd'){g.newCustomer();g.newCustomer();}
  drag(0);assert.ok(g.serve());
  assert.equal(g.reaction.customer,customer);assert.notEqual(g.target,customer);
  view.passToGuest(g,pan,tall,null);
  g.reaction.age=.36;view.drawParcel(surface,g,tall);
  const {x,y,opacity,wrap}=view.frame;
  assert.ok(opacity>.6&&wrap>.66);
  if(mode==='regular'){
   assert.equal(x,tall?248:594);
   assert.ok(tall?y>=150&&y<178:y>=190&&y<225);
  }else if(tall){
   assert.equal(x,360);
   assert.ok(mode==='rush'?y>=201&&y<=245:y>=82&&y<=122);
  }else{
   assert.equal(x,mode==='rush'?631:485);assert.ok(y>=149&&y<=225);
  }
 }
});

test('the empty iron reuses all five fold surfaces throughout delivery and releases them afterwards',()=>{
 const tiles=[],original=globalThis.document;
 const gradient=()=>({addColorStop(){}});
 const ctx=new Proxy({globalAlpha:1,createLinearGradient:gradient,createRadialGradient:gradient,
  getTransform:()=>({a:1,b:0,c:0,d:1,e:0,f:0}),measureText:()=>({width:48})},
  {get:(target,key)=>target[key]??(()=>{})});
 const images=new Proxy({},{get:()=>({complete:true,naturalHeight:800,naturalWidth:800})});
 const surface={width:1280,height:720,getContext:()=>ctx};
 const foldTiles=()=>tiles.filter(c=>c.width===420&&c.height===190);
 try{
  globalThis.document={createElement(name){
   assert.equal(name,'canvas');
   const c={getContext:()=>ctx};tiles.push(c);return c;
  }};
  const {g,pan}=handoff(),scene=new Scene(surface,images);
  const frame=()=>{
   g.tick(1/60);scene.draw(g,1/60);scene.drawParcel(surface,g,false);
  };
  frame();
  const first=foldTiles();assert.equal(first.length,5);
  const cache=scene.foldFaces;
  assert.ok(g.serve());scene.passToGuest(g,pan,false,null);
  for(let i=0;i<24;i++){
   frame();assert.equal(scene.foldFaces,cache);
  }
  assert.deepEqual(foldTiles(),first);
  for(let i=0;i<5;i++)frame();
  assert.equal(scene.parcel,undefined);assert.equal(scene.foldFaces,undefined);
 }finally{
  if(original===undefined)delete globalThis.document;
  else globalThis.document=original;
 }
});
