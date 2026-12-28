import test from 'node:test';
import assert from 'node:assert/strict';
import {Cooking} from '../dist/js/systems/game.js';
import {Scene,packingPose,wrapContour} from '../dist/js/render/scene.js';

function contour(ingredients){
 const p=new Cooking();p.ingredients=ingredients;return wrapContour(p);
}
const loaded={lettuce:2,ham:2,chicken:1,pork:1,youtiao:2,crisp:2};

test('fold retains the real layers and changes shape across the width of the food',()=>{
 const wafer=contour({crisp:1}),stick=contour({youtiao:1}),two=contour({youtiao:2}),large=contour(loaded);
 assert.ok(wafer.thickness<stick.thickness&&stick.thickness<two.thickness&&two.thickness<large.thickness);
 assert.equal(two.layers.length,2);
 assert.ok(Math.abs(two.layers[0].yOffset-two.layers[1].yOffset)>6);
 assert.equal(large.layers.filter(piece=>piece.id==='lettuce').length,10);
 assert.ok(two.edge[8].depth>two.edge[1].depth+5);
 for(const {edge,layers} of [wafer,two,large]){
  assert.ok(layers.every(piece=>piece.x>536&&piece.x<744));
  assert.ok(edge.every(e=>e.crest<e.lip&&e.lip<e.seam&&e.seam<=520));
 }
 assert.ok(large.edge[8].crest<wafer.edge[8].crest&&large.edge[8].seam>wafer.edge[8].seam);
 const herbsOnly=contour({egg:2,scallion:2,cilantro:1,sweet:1});
 assert.equal(herbsOnly.layers.length,0);
});

test('the mouth opens before entry and leaves clearance for a fully loaded pancake',()=>{
 for(const recipe of [{crisp:1},{youtiao:2},loaded]){
  const {thickness}=contour(recipe),at=time=>packingPose(time,thickness);
  assert.equal(at(0).opening,0);assert.equal(at(.32).opening,1);
  const raised=at(.32),rest=at(.7);
  assert.ok(raised.centerY+70*raised.scale<raised.bagY+8);
  assert.ok(raised.centerY-80*raised.scale>=376,'top stays inside the portrait crop');
  assert.ok(rest.centerY+48*rest.scale>rest.bagY+30+rest.lipDrop);
  assert.ok(rest.centerY-66*rest.scale<rest.bagY+30+rest.lipDrop);
  assert.deepEqual(at(5),rest);
  for(let i=32;i<=70;i++){
   const pose=at(i/100);
   assert.equal(pose.scale,raised.scale,'food must not keep shrinking as it enters');
   assert.ok(pose.width*69>=pose.scale*110,'both sides clear the bag');
   assert.ok(pose.bagY+pose.lipDrop+.58*204<627);
  }
 }
});

test('bag paints the folded pancake between the inner pocket and the clipped paper front',()=>{
 const scene=Object.create(Scene.prototype),draws=[],noop=()=>{};
 scene.foodAtlas={naturalWidth:460,naturalHeight:460};
 scene.ellipse=noop;scene.sprite=id=>assert.equal(id,14);
 scene.ctx={save:noop,restore:noop,translate:noop,scale:noop,rotate:noop,moveTo:noop,lineTo:noop,quadraticCurveTo:noop,
  beginPath:noop,closePath:noop,stroke:noop,createLinearGradient:()=>({addColorStop:noop}),
  // The shaded rear pocket is the first fill. Gussets and the seal have their own paint.
  fill:()=>{if(!draws.length)draws.push('inner');},clip:()=>draws.push('rim'),
  drawImage:img=>{assert.equal(img,scene.foodAtlas);draws.push('paper');}};
 const p=new Cooking();p.stage='bagged';p.ingredients={...loaded};
 scene.foldSurfaces=dish=>({shape:wrapContour(dish)});
 scene.drawWrapped=(dish,t)=>{assert.equal(dish,p);assert.equal(t,1);draws.push('pancake');};
 for(const t of [0,.15,.32,.52,.7]){
  p.foldTime=t;draws.length=0;scene.drawFilledBag(p);
  assert.deepEqual(draws,['inner','pancake','rim','paper']);
  assert.deepEqual(p.ingredients,loaded);
 }
});
