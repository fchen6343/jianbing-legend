import assert from 'node:assert/strict';
import test from 'node:test';
import {Scene,herbScatter,fillingPieces,packingPose} from '../dist/js/render/scene.hot.js';
import {Game} from '../dist/js/systems/game.hot.js';
import {spreadBatter,crackEgg,spreadEgg} from './helpers.mjs';

test('each portion covers center, middle and rim in all quadrants with stable positions',()=>{
 for(const herb of ['cilantro','scallion','sesame']){
  const pieces=herbScatter(herb,0);
  assert.equal(pieces.length,25);
  assert.deepEqual(pieces,herbScatter(herb,0));
  assert.notDeepEqual(pieces,herbScatter(herb,1));
  const radii=pieces.map(({x,y})=>Math.hypot((x-640)/190,(y-502)/79));
  assert.ok(radii.some(r=>r<.15));
  assert.ok(radii.some(r=>r>.85));
  assert.ok(radii.every(r=>r<1));
  for(const sx of [-1,1])for(const sy of [-1,1]){
   assert.ok(pieces.filter(({x,y})=>Math.sign(x-640)===sx&&Math.sign(y-502)===sy).length>=4);
  }
 }
});

test('herbs settle per portion and follow the visible side through flipping',()=>{
 const originalImage=globalThis.Image;
 const points=[];
 const context={save(){},restore(){},translate(x,y){points.push([x,y]);},rotate(){}};
 let scene;
 try{globalThis.Image=class {};scene=new Scene({getContext:()=>context});}
 finally{if(originalImage)globalThis.Image=originalImage;else delete globalThis.Image;}
 scene.ellipse=()=>{};
 const g=new Game(),p=g.cooking;
 g.addFood('batter');spreadBatter(p);crackEgg(p,g.inventory);spreadEgg(p);
 g.addFood('cilantro');scene.notify('','food:cilantro',g);
 scene.drawHerbs(p,true);
 assert.ok(points.length<25);
 points.length=0;
 scene.clock=.6;scene.drawHerbs(p,true);
 assert.deepEqual(points,herbScatter('cilantro',0).map(({x,y})=>[x,y]));
 points.length=0;
 assert.ok(p.flip());
 scene.drawHerbs(p,false);
 assert.equal(points.length,0);
 g.addFood('cilantro');scene.notify('','food:cilantro',g);
 scene.clock=1.2;scene.drawHerbs(p,false);
 assert.deepEqual(points,herbScatter('cilantro',1).map(({x,y})=>[x,y]));
 assert.equal(p.ingredients.cilantro,2);
});

test('ham is placed across the pancake and each youtiao follows the center line',()=>{
 const ham=fillingPieces('ham',0),youtiao=fillingPieces('youtiao',0);
 assert.equal(ham.length,3);
 assert.ok(ham[0].x<565&&ham[1].x===640&&ham[2].x>715);
 assert.equal(youtiao.length,1);
 assert.equal(youtiao[0].x,640);
 assert.equal(youtiao[0].y,502);
 assert.ok(youtiao[0].w>youtiao[0].h*6);
 for(const food of ['ham','pork','sausage','chicken','lettuce','crisp','youtiao']){
  const placements=Array.from({length:5},(_,i)=>fillingPieces(food,i));
  assert.equal(new Set(placements.map(pieces=>JSON.stringify(pieces))).size,5);
  assert.ok(placements.flat().every(({x,y,w,h})=>x-w/2>443&&x+w/2<837&&y-h/2>419&&y+h/2<585));
 }
});

test('five individual lettuce leaves land from left to right before folding',()=>{
 const scene=Object.create(Scene.prototype);
 const noop=()=>{},leaves=[];
 scene.ctx={save:noop,restore:noop,rotate:noop,translate:noop,scale:noop};scene.ellipse=noop;
 scene.drawServingPiece=id=>leaves.push(id);
 const p=new Game().cooking;p.ingredients={lettuce:1};
 scene.ingredientArrivals=new WeakMap([[p,new Map([['lettuce',[0]]])]]);
 for(const [t,count] of [[0,1],[.26,3],[.8,5]]){
  leaves.length=0;scene.clock=t;scene.drawFillings(p,false);
  assert.deepEqual(leaves,Array(count).fill('lettuce'));
 }
 const row=fillingPieces('lettuce',0);
 assert.ok(row.slice(1).every((leaf,i)=>leaf.x>row[i].x && leaf.x-row[i].x<leaf.w));
 assert.ok(Math.max(...row.map(leaf=>leaf.y))-Math.min(...row.map(leaf=>leaf.y))<8);
});

test('packing lifts and aligns the whole pancake above the mouth before lowering it inside',()=>{
 const start=packingPose(0),lift=packingPose(.32),finish=packingPose(1);
 assert.equal(start.scale,1);assert.equal(start.centerY,502);
 assert.ok(lift.centerY+50*lift.scale<lift.bagY+10);
 assert.ok(finish.centerY>lift.centerY);assert.equal(finish.scale,lift.scale);
 const bounds=110*finish.scale;
 assert.ok(640-bounds>=573&&640+bounds<=707);
 const frontLip=finish.bagY+30;
 assert.ok(finish.centerY-72*finish.scale<frontLip);
 assert.ok(finish.centerY+50*finish.scale>frontLip);
 assert.deepEqual(packingPose(5),finish);
});

test('ordinary brush coats new ground and deposits more on a return sweep',()=>{
 const p=new Game().cooking;p.stage='flipped';p.ingredients.sweet=1;
 p.beginBrush(640,502);
 for(let i=0;i<200;i++)p.drag(640+(i%2)*4,502,1000);
 assert.ok(p.sauce<.10);assert.ok(p.canFold());
 p.endStroke();p.beginBrush(520,465);p.drag(755,465,235);
 const before=p.strokes.length;p.drag(520,468,235);
 assert.ok(p.strokes.length>before);assert.ok(p.strokes.every(mark=>!mark.thin));
 const partial=p.sauce;
 p.endStroke();p.drag(799,520,250);assert.equal(p.sauce,partial);
 for(const y of [476,500,524,548]){
  p.endStroke();p.beginBrush(505,y);p.drag(775,y,270);
 }
 assert.ok(p.canFold());assert.equal(p.sauce,1);
});
test('the batter ridge follows contact and its tracks break at lift-off',()=>{
 const p=new Game().cooking;p.stage='batter';
 p.drag(755,498,12);p.drag(749,508,12);
 assert.equal(p.batterTrail.length,2);assert.ok(p.batterTrail[1].dx<0);
 p.endStroke();p.drag(580,520,20);assert.ok(p.batterTrail.at(-1).start);
 p.tick(.8);assert.ok(p.heat-p.batterTrail.at(-1).time>.65);
});
