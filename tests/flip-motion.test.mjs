import test from 'node:test';
import assert from 'node:assert/strict';
import {Scene} from '../dist/js/render/scene.hot.js';
import {bladePose,catchPose,flipSeconds,liftSupport,releaseBlade} from '../dist/js/render/flex.hot.js';
import {Game} from '../dist/js/systems/game.hot.js';
import {freshProfile} from '../dist/js/systems/progress.js';
import {FlipReturn,rimSweep} from '../dist/js/ui.hot.js';
import {spreadBatter} from './helpers.mjs';

function griddle(){
 const g=new Game(()=>.3,freshProfile());
 g.started=true;g.newCustomer();g.target.recipe={batter:1};
 g.addFood('batter');const pan=g.cooking;spreadBatter(pan);
 const view=Object.create(Scene.prototype),noop=()=>{};
 const ctx={save:noop,restore:noop,translate:noop,scale:noop,fillRect:noop,beginPath:noop,
  moveTo:noop,lineTo:noop,stroke:noop,arc:noop,createRadialGradient:()=>({addColorStop:noop})};
 let blades,sheet;
 Object.assign(view,{clock:1,ctx,box:noop,text:noop,returning:null,pointer:{x:866,y:505},
  sheet:{draw(_ctx,side,level,phase){sheet={side,level,phase};}},
  drawBlade(side,pose){blades.push({side,...pose});}});
 function frame(dt){
  pan.tick(dt);view.clock+=dt;
  blades=[];sheet=null;
  if(pan.stage==='egg')view.drawBladeLift(pan,0);
  else{
   if(pan.flippedFor<flipSeconds)view.drawBladeLift(pan,pan.flippedFor/flipSeconds);
   view.drawFlipCatch(pan);
  }
  assert.ok(blades.length<=1,'two blades rendered for a single gesture');
  return {blade:blades[0],sheet};
 }
 view.setBlade(pan,866);frame(.3);
 return {g,pan,view,frame};
}

test('a slow stroke or a pause at the flip threshold never pulls the spatula back towards either rim',()=>{
 for(const hz of [24,60,120])for(const side of [-1,1])for(const rim of [203,226,254]){
  const {g,pan,view,frame}=griddle(),dt=1/hz;
  const at=depth=>({x:640+side*depth,y:505});
  const start=at(rim),trigger=at(rim-74),before=frame(0);
  view.setBlade(pan,start.x);view.lifting=true;view.pointer=start;
  assert.deepEqual(frame(0),before,'changing hands teleported the preview');
  const steps=Math.ceil(.3*hz);
  let last;
  for(let i=1;i<=steps;i++){
   view.pointer=at(rim-72*i/steps);assert.ok(!rimSweep(start,view.pointer));
   last=frame(dt);
  }
  view.pointer=trigger;view.lifting=false;
  const arc=view.returning=FlipReturn.start(g,start,trigger);
  assert.ok(arc&&pan.flip(0));assert.ok(!arc.advance(g,trigger));
  assert.deepEqual(frame(0),last,'a zero-time transition must retain the same steel and dough pose');
  const depth=last.blade.depth;
  for(let i=0;i<Math.ceil(.2*hz);i++){
   last=frame(dt);assert.equal(last.blade.side,side);
   assert.ok(Math.abs(last.blade.depth-depth)<1e-6,'stationary finger caused a delayed jump');
  }
  for(let i=1;i<=steps;i++){
   view.pointer=at(rim-74+(FlipReturn.reach-rim+74)*i/steps);
   assert.ok(!arc.advance(g,view.pointer));
   const next=frame(dt);
   assert.ok(next.blade.depth<last.blade.depth,'the blade stopped or reversed during an inward stroke');
   last=next;
  }
  assert.ok(arc.reached);assert.equal(last.blade.depth,FlipReturn.reach);
  view.pointer=at(FlipReturn.back);
  assert.ok(arc.advance(g,view.pointer));view.catchLanded(pan,side);view.returning=null;
  assert.equal(frame(0).blade.depth,FlipReturn.back);
  assert.equal(g.achievedMove,'catch');assert.equal(frame(.22).blade,undefined);
 }
});

test('letting go before the centre withdraws from the supported pose without awarding a catch',()=>{
 for(const side of [-1,1])for(const age of [.05,.15,.23,.5]){
  const {g,view,pan,frame}=griddle(),at=d=>({x:640+side*d,y:505});
  view.setBlade(pan,at(226).x);view.lifting=true;view.pointer=at(154);
  frame(.2);view.lifting=false;view.pointer=at(152);
  view.returning=FlipReturn.start(g,at(226),view.pointer);
  assert.ok(view.returning&&pan.flip(0));
  const held=frame(age);view.returning=null;
  assert.deepEqual(frame(0),held);
  assert.equal(frame(.22).blade,undefined);
  assert.equal(g.achievedMove,undefined);assert.equal(pan.stage,'flipped');
 }
});

test('a fast opposite-side grab lowers the old edge before lifting the new one and lands on time',()=>{
 assert.equal(liftSupport(.01,-.02,1,0,true).reverse,false);
 let previous=0;
 for(let i=0;i<=380;i++){
  const time=i/1000,support=liftSupport(time,-1.12,1.18,time,true);
  const pose=bladePose(support.time,support.level,0,true);
  if(i===0)assert.equal(support.level,1.12);
  if(i===56){assert.equal(support.level,0);assert.equal(pose.alpha,0);}
  if(support.reverse)assert.equal(support.time,0);
  assert.ok(support.time>=previous&&support.time<=flipSeconds);
  previous=support.time;
 }
 assert.equal(previous,flipSeconds);
 const from=bladePose(0,1,.8,true),to=catchPose(.16,-40,-1,0);
 assert.deepEqual(releaseBlade(from,to,0),from);
 for(const [key,value] of Object.entries(to)){
  assert.ok(Math.abs(releaseBlade(from,to,.16)[key]-value)<1e-8);
 }
});
