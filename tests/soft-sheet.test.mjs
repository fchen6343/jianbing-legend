import test from 'node:test';
import assert from 'node:assert/strict';
import {bladeArc,foldArc,wingArc,tuckPose,followFold,flapProfile} from '../dist/js/render/flex.hot.js';

function size(arc){
 let length=0;
 for(let i=1;i<arc.length;i++){
  const a=arc[i-1],b=arc[i];
  assert.ok(b.height>=-1e-8,'a link fell through the griddle');
  length+=Math.hypot(b.run-a.run,b.height-a.height);
 }
 return length;
}

test('the blade lifts a shoulder, leaves the far rim down and the tip drapes over it',()=>{
 const edge=bladeArc(1,0);
 assert.equal(edge[0].height,0);
 assert.ok(edge[42].height<4);
 assert.ok(edge[72].height>55);
 assert.ok(edge.at(-1).height<edge[72].height-15);
 assert.ok(edge.at(-1).angle<0);
});

test('the skin conserves arc length and lands inverted without going through the iron',()=>{
 for(const hold of [0,.84,1,1.23]){
  for(let i=0;i<=80;i++){
   const arc=bladeArc(hold,i/80);
   assert.ok(Math.abs(size(arc)-420)<1e-6);
   if(i===80)for(const [k,v] of arc.entries()){
    assert.ok(Math.abs(v.run-(210-5*k))<1e-6);
    assert.ok(Math.abs(v.height)<1e-6);
   }
  }
 }
 const flying=bladeArc(1,.5);
 assert.ok(flying.every(p=>p.height>15));
 assert.ok(Math.max(...flying.map(p=>p.run))-Math.min(...flying.map(p=>p.run))>4);
});

test('early fold curls at the edge, a thick filling rounds the crease without stretching the lid',()=>{
 for(const thickness of [3,10,20,31])for(let i=0;i<=60;i++){
  const arc=foldArc(i/60,thickness);
  assert.ok(Math.abs(size(arc)-210)<1e-6);
  assert.equal(arc[0].height,0);
  if(i===30)assert.ok(arc[39].angle-arc[4].angle>.72);
 }
 assert.ok(foldArc(1,25).at(-1).height>foldArc(1,4).at(-1).height+10);
});

test('both side flaps conserve their length and follow the gripped edge around fillings',()=>{
 for(const thickness of [0,6,18,32]){
  for(let i=0;i<=96;i++)assert.ok(Math.abs(size(wingArc(i/96,thickness))-106)<1e-6);
 }
 assert.ok(wingArc(1,26).at(-1).height>wingArc(1,4).at(-1).height+8);
 const left=tuckPose(.14,-1),right=tuckPose(.14,1);
 assert.ok(left.left>0&&left.right===0&&right.right===left.left&&right.left===0);
 assert.deepEqual(tuckPose(.445,-1),{left:1,right:1,close:0});
 for(const t of [0,.25,.5,.75,1]){
  const a=flapProfile(t,24,-1),b=flapProfile(t,24,1);
  assert.ok(a.length===43);
  for(const [i,p] of a.entries()){
   assert.ok(Math.abs(p.x+b[i].x-1280)<1e-8&&p.y===b[i].y);
   assert.ok(Math.abs(p.lean+b[i].lean)<1e-8&&p.width>.93);
  }
  if(t===.5)assert.ok(b.at(-1).x>648&&b.at(-1).corner>10);
  if(t===1){assert.equal(a[0].y,527);assert.equal(a.at(-1).y,407);}
 }
});

test('fast swipes still show the two tucks and the closing lid, and a release can reverse',()=>{
 for(const hz of [24,60,120]){
  let pos=0;
  const frames=[];
  while(pos<1&&frames.length<hz){
   pos=followFold(pos,1,1/hz,false);
   frames.push(tuckPose(pos,-1));
  }
  assert.equal(pos,1);
  assert.ok(frames.some(f=>f.left>0&&f.right===0));
  assert.ok(frames.some(f=>f.right>0&&f.right<1&&f.close===0));
  assert.ok(frames.some(f=>f.left===1&&f.right===1&&f.close>0&&f.close<1));
  assert.ok(frames.length/hz<.36);
  for(let i=0;i<hz/4;i++)pos=followFold(pos,0,1/hz,false);
  assert.equal(pos,0);
 }
 const held=followFold(.3,.5,1/60,true);
 assert.ok(held>.3&&held<.5);
 assert.equal(followFold(held,.1,0,true),held);
});
