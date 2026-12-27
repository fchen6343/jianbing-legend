import test from 'node:test';
import assert from 'node:assert/strict';
import {bladeArc,foldArc} from '../dist/js/render/flex.js';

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
