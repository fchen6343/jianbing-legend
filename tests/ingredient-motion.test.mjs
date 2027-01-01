import test from 'node:test';
import assert from 'node:assert/strict';
import {Scene,herbScatter,herbMotion,fillingPieces,fillingMotion} from '../dist/js/render/scene.hot.js';
import {Game} from '../dist/js/systems/game.hot.js';

const herbs=['scallion','sesame','cilantro'];
test('a pinch starts immediately, turns in flight, touches down, bounces and keeps its seeded footprint',()=>{
 for(const id of herbs)for(let n=0;n<5;n++){
  const plan=herbScatter(id,n);
  assert.equal(plan[0].delay,0);
  for(const piece of plan){
   const at=t=>herbMotion(id,piece,t);
   const launch=at(0),contact=at(piece.flight),rest=at(.6-piece.delay);
   assert.equal(launch.x,piece.origin.x);
   assert.equal(launch.y,piece.origin.y);
   assert.ok(launch.lift>45);
   assert.equal(contact.y,contact.floor);
   assert.ok(at(piece.flight+.03).lift>0);
   assert.deepEqual([rest.x,rest.y,rest.angle,rest.lift,rest.back],[piece.x,piece.y,piece.angle,0,false]);
   const poses=Array.from({length:21},(_,i)=>at(piece.flight*i/20));
   assert.ok(poses.some(p=>p.back));
   assert.ok(poses.some(p=>p.height<.65));
   assert.ok(poses.every(p=>p.y>=389&&p.y<600&&p.floor>=p.y));
   assert.deepEqual(at(Infinity),rest);
  }
 }
 const mean=id=>herbScatter(id,0).reduce((sum,p)=>sum+p.delay+p.flight,0)/25;
 assert.ok(mean('cilantro')-mean('scallion')>.055);
});

test('different filling weights, flexibility and landing paths stay below the ticket and inside the portrait crop',()=>{
 const motion=(id,t)=>fillingMotion(id,fillingPieces(id,0)[0],t);
 assert.ok(motion('ham',.08).bend>4);
 assert.equal(motion('crisp',.08).bend,0);
 assert.ok(motion('crisp',.275).lift>motion('chicken',.275).lift);
 assert.ok(motion('lettuce',.20).lift>motion('pork',.20).lift);
 for(const id of ['ham','pork','chicken','sausage','crisp','lettuce','youtiao']){
  for(let n=0;n<5;n++)for(const piece of fillingPieces(id,n)){
   const at=t=>fillingMotion(id,piece,t);
   for(let i=0;i<=60;i++){
    const pose=at(i/100),c=Math.abs(Math.cos(pose.angle)),s=Math.abs(Math.sin(pose.angle));
    const w=piece.w*pose.width/2,h=(piece.h/2+Math.abs(pose.bend)*.54)*pose.height;
    const dx=w*c+h*s,dy=h*c+w*s;
    assert.ok(pose.x-dx>=364&&pose.x+dx<=916,id+' horizontal crop');
    assert.ok(pose.y-dy>=389&&pose.y+dy<=627,id+' ticket and tool rail');
    assert.ok(pose.lift>=0&&pose.y<=pose.floor);
   }
   const rest=at(.6);
   assert.deepEqual([rest.x,rest.y,rest.angle,rest.width,rest.height,rest.bend],[piece.x,piece.y,piece.angle,1,1,0]);
   assert.deepEqual(rest,at(Infinity));
  }
 }
});

test('rapid pinches and extra fillings use the real counts, including static captures and reduced motion',()=>{
 const g=new Game(),p=g.cooking,scene=Object.create(Scene.prototype);
 const noop=()=>{},draws=[],shadows=[];
 scene.ctx={save:noop,restore:noop,translate:noop,rotate:noop,scale:noop,globalAlpha:1};
 scene.drawDough=noop;scene.drawEggs=noop;
 scene.handArt=()=>draws.push('hand');
 scene.drawServingPiece=id=>draws.push(id);
 scene.ellipse=(...args)=>shadows.push(args);
 scene.ingredientArrivals=new WeakMap();scene.clock=0;
 const add=id=>{g.addFood(id);scene.notify('','food:'+id,g);};
 const paint=()=>{draws.length=shadows.length=0;scene.drawPancake(p);return [...draws];};
 p.stage='egg';
 add('cilantro');add('scallion');add('sesame');
 assert.ok(scene.sprinkling(p));
 assert.ok(herbs.every(id=>paint().includes(id)));
 scene.clock=.09;const moving=paint();
 assert.ok(moving.includes('hand'));assert.ok(moving.length<76);
 const firstShadows=structuredClone(shadows);
 assert.deepEqual(paint(),moving);assert.deepEqual(shadows,firstShadows);
 for(const mode of ['settleFood','reduced']){
  scene[mode]=true;
  assert.equal(scene.sprinkling(p),false);
  const settled=paint();
  assert.equal(settled.length,75);assert.ok(!settled.includes('hand'));
  scene[mode]=false;
 }
 scene.clock=.6;
 assert.equal(scene.sprinkling(p),false);assert.equal(paint().length,75);
 p.stage='flipped';p.flippedFor=1;
 assert.deepEqual(paint(),[]);
 add('cilantro');add('crisp');add('crisp');add('lettuce');
 const stock={...g.inventory.stock};
 scene.settleFood=true;
 const captured=paint();
 assert.equal(captured.filter(id=>id==='cilantro').length,25);
 assert.equal(captured.filter(id=>id==='crisp').length,6);
 assert.equal(captured.filter(id=>id==='lettuce').length,5);
 scene.settleFood=false;scene.clock+=1;
 assert.deepEqual(paint(),captured);assert.deepEqual(g.inventory.stock,stock);
});
