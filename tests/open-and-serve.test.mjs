import assert from 'node:assert/strict';
import test from 'node:test';
import {FirstPan,firstPoint,offerFirstPan} from '../dist/js/systems/first.js';
import {freshProfile} from '../dist/js/systems/progress.js';
import {Game} from '../dist/js/systems/game.hot.js';
import {idleGesture,openingRequest,restockStatus,insideGriddle,canSweep,sweepFold,rushGoalText,rushResultText} from '../dist/js/ui.hot.js';
import {brushSauce,spreadBatter} from './helpers.mjs';

function dot(i){
 const a=i*Math.PI/16;
 return firstPoint((300+143*Math.cos(a))/600,(145+62*Math.sin(a))/284);
}
test('title griddle carries the same pancake into the first ticket without spending a second serving',()=>{
 const profile=freshProfile(),before=structuredClone(profile);
 assert.ok(offerFirstPan(profile));
 const f=new FirstPan(profile);
 assert.equal(f.take(),null);
 assert.ok(f.down(dot(0)));
 for(let i=1;i<=16;i++)f.move(dot(i));
 f.release();
 const half=f.pan.spread;
 assert.ok(half>.35&&half<.65);
 for(let i=16;i<=32;i++)f.move(dot(i));
 assert.equal(f.pan.spread,half);
 assert.ok(f.down(dot(14)));
 for(let i=15;i<=35;i++)f.move(dot(i));
 assert.ok(f.ready);
 const g=f.take();g.started=true;g.newCustomer();
 assert.equal(g.cooking,f.pan);
 assert.equal(g.cooking.stage,'egg');
 assert.equal(g.time,150);assert.equal(g.cooking.heat,0);
 assert.equal(g.roster.total,2);assert.equal(g.roster.done,0);
 assert.equal(g.inventory.stock.batter,7);
 assert.equal(g.target.recipe.egg,1);
 assert.equal(g.target.storySlot,0);
 assert.equal(f.take(),null);assert.equal(f.down(dot(0)),false);
 assert.deepEqual(profile,before);
});

test('a tap or a jump off the title griddle cannot complete a pancake, and opening partially keeps coverage',()=>{
 const p=freshProfile(),f=new FirstPan(p);
 assert.equal(firstPoint(0,0),null);
 assert.equal(firstPoint(NaN,1),null);
 f.down(dot(2));f.move(dot(2));f.release();
 assert.equal(f.pan.spread,0);
 f.down(dot(0));f.move(dot(1));f.move(null);f.move(dot(12));f.move(dot(13));f.release();
 assert.ok(f.pan.spread>0&&f.pan.spread<.3);
 const g=f.take();assert.equal(g.cooking.stage,'batter');assert.equal(g.cooking.spread,f.pan.spread);
 for(const updated of [{days:2},{panCount:2},{rotorOn:true},{story:{...p.story,served:1}},{story:{...p.story,step:2}}]){
  assert.equal(offerFirstPan({...p,...updated}),false);
 }
});

function firstRush(){
 const g=Game.rushHour('classic');g.started=true;g.newCustomer();
 g.addFood('batter');spreadBatter(g.cooking);g.cooking.flip(0);
 g.addFood('sweet');g.addFood('crisp');
 for(let n=0;n<45;n++)g.tick(.1);
 return g;
}
const bag={x:751,y:659},bottom={x:660,y:554},center={x:640,y:506},lift={x:620,y:463},guest={x:445,y:185};
test('the bag must actually cross the pancake, fold it and settle before serving',()=>{
 const g=firstRush(),p=g.cooking;
 assert.equal(canSweep(g),false);
 brushSauce(p);assert.ok(canSweep(g));
 assert.equal(sweepFold(p,bag,guest),false);
 assert.equal(sweepFold(p,bag,{x:411,y:550}),false);
 assert.equal(p.stage,'flipped');
 assert.equal(sweepFold(p,bag,bottom),false);
 assert.ok(p.foldDragging&&p.foldProgress>0);
 assert.equal(sweepFold(p,bottom,center),false);
 assert.ok(sweepFold(p,center,lift));assert.equal(p.stage,'folded');
 assert.equal(p.bag(),false);
 p.tick(.23);assert.ok(p.bag());assert.ok(g.serve(true));
 assert.equal(g.swept,1);assert.equal(g.rush.correct,1);assert.equal(g.rush.score,174);
 assert.equal(g.serve(true),false);assert.equal(g.swept,1);
 assert.match(rushGoalText(g,true),/350/);
 assert.match(rushResultText(g,true),/176/);
});

test('a half-lift rolls back and the one-stroke shortcut stays out of the way of mistakes and pause',()=>{
 const g=firstRush(),p=g.cooking;brushSauce(p);
 g.paused=true;assert.equal(canSweep(g),false);g.paused=false;
 g.addFood('crisp');assert.equal(canSweep(g),false);g.liftExtra('crisp');
 assert.ok(canSweep(g));
 sweepFold(p,bag,bottom);p.releaseFold();p.tick(.4);
 assert.equal(p.stage,'flipped');assert.ok(canSweep(g));assert.equal(g.rush.orders,0);
 sweepFold(p,bag,bottom);
 assert.ok(sweepFold(p,bottom,guest),'sparse input crosses the end of a real fold');
 assert.ok(p.undoFold());
 g.discard();assert.equal(canSweep(g),false);
 assert.equal(g.swept,0);assert.equal(g.rush.score,0);
});

test('idle hints never play the order and the traced gestures work through the actual shell, coating and fold rules',()=>{
 const g=Game.openStall(freshProfile());g.started=true;g.newCustomer();
 const pan=g.cooking;
 g.addFood('batter');spreadBatter(pan);g.addFood('egg');
 assert.equal(idleGesture(g,1),null);assert.equal(idleGesture(g,5),null);
 assert.ok(idleGesture(g,3));assert.equal(pan.heldEgg.phase,'held');
 assert.ok(pan.beginEgg(698,510));pan.releaseEgg();
 g.paused=true;assert.equal(idleGesture(g,3),null);g.paused=false;
 const [begin,end]=idleGesture(g,3).path;
 assert.equal(pan.ingredients.egg,undefined);
 assert.ok(pan.beginEgg(begin.x,begin.y));
 assert.ok(pan.pullEgg(end.x,end.y,g.inventory));pan.tick(.36);
 function followPath(){
  const [start,...tail]=idleGesture(g,3).path;
  pan.beginBrush(start.x,start.y);let p=start;
  for(const q of tail){
   assert.ok(insideGriddle(q.x,q.y));
   pan.drag(q.x,q.y,Math.hypot(p.x-q.x,p.y-q.y));p=q;
  }
  pan.finishStroke();
 }
 assert.equal(pan.eggSpread,0);followPath();
 assert.equal(pan.eggSpread,1);assert.ok(pan.flip(1));
 g.addFood('sweet');assert.equal(pan.sauce,0);followPath();assert.equal(pan.sauce,1);
 assert.equal(idleGesture(g,3),null);
 g.addFood('crisp');
 const [edge,lift]=idleGesture(g,3).path;
 assert.equal(pan.stage,'flipped');assert.ok(pan.beginFold(edge.x,edge.y));
 assert.ok(pan.pullFold(lift.x,lift.y));assert.equal(pan.stage,'folded');
});
test('the first guests mention what changed and the restock warning only appears near empty',()=>{
 const g=Game.openStall(freshProfile());g.started=true;g.newCustomer();
 const cues=[/单蛋/,/葱花香菜都要/,/别放香菜/,/双蛋/];
 for(let n=0;n<4;n++){
  g.openingCompleted=n;g.target.recipe=g.makeRecipe();
  assert.match(openingRequest(g,true),cues[n]);
  assert.doesNotMatch(openingRequest(g,false),/[\u4e00-\u9fff]/);
 }
 assert.equal(restockStatus(g,true),'');
 g.inventory.take('batter');assert.equal(restockStatus(g,true),'点我补货');
 g.inventory.take('batter',5);assert.equal(restockStatus(g,false),'Restock · 1 low');
 g.inventory.take('ham',8);assert.equal(restockStatus(g,true),'补货 · 2 种不足');
 g.profile.mode='tianjin';assert.equal(restockStatus(g,true),'补货 · 1 种不足');
});
