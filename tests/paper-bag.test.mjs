import test from 'node:test';
import assert from 'node:assert/strict';
import {Cooking} from '../dist/js/systems/game.hot.js';
import {Scene,parcelPose,packingPose,wrapContour} from '../dist/js/render/scene.hot.js';

test('the spatula supports the lift, then the roll slips behind the lip and the pleats spring back',()=>{
 const at=t=>packingPose(t,12);
 const start=at(0),lift=at(.16),open=at(.32),land=at(.54),spring=at(.625),rest=at(.7);
 assert.ok(start.bagX>open.bagX&&start.bagY>open.bagY);
 assert.ok(lift.centerX<open.centerX&&lift.tilt<0&&open.tilt>0);
 assert.ok(lift.blade>0&&open.blade>0&&land.blade===0);
 assert.equal(open.centerX,open.bagX);
 assert.equal(open.insert,0);assert.equal(rest.insert,1);
 assert.ok(land.width>rest.width&&land.height<rest.height);
 assert.ok(spring.width<rest.width&&spring.height>rest.height);
 assert.ok(packingPose(.32,29).lipDrop>packingPose(.32,3).lipDrop);
 assert.deepEqual(at(9),rest);
});

test('the moving packet clears the portrait crop and the heat label on a loaded griddle',()=>{
 for(const thickness of [3,12,30]){
  for(let i=0;i<=140;i++){
   const p=packingPose(i/200,thickness);
   const top=p.centerY-p.scale*(74*Math.cos(p.tilt)+105*Math.abs(Math.sin(p.tilt)));
   assert.ok(top>=376);
   for(const [x,y] of [[-75,15],[75,15],[75,56],[68,110],[0,120],[-68,110]]){
    const px=p.bagX+x*p.width*Math.cos(p.angle)-y*p.height*Math.sin(p.angle);
    const py=p.bagY+y*p.height*Math.cos(p.angle)+x*p.width*Math.sin(p.angle);
    assert.ok(py>376&&py<627);
    assert.ok(px<718||py<551||py>580);
   }
  }
 }
});

test('pickup can advance the animation without changing heat, serving time or the pancake',()=>{
 const scene=Object.create(Scene.prototype),p=new Cooking(),noop=()=>{};
 const rolls=[],blades=[];
 p.stage='bagged';p.foldTime=.16;p.heat=16;p.ingredients={batter:1,crisp:2,ham:1};
 const old=structuredClone(p.ingredients);
 scene.foldSurfaces=dish=>({shape:wrapContour(dish)});
 scene.foodAtlas={naturalWidth:460,naturalHeight:460};
 scene.sprite=id=>blades.push(id);scene.ellipse=noop;
 scene.ctx={globalAlpha:1,save:noop,restore:noop,translate:(x,y)=>{
  if(x===-640&&y===-502)rolls.push(last);
  last=[x,y];
 },rotate:noop,scale:noop,moveTo:noop,lineTo:noop,beginPath:noop,closePath:noop,
 quadraticCurveTo:noop,stroke:noop,fill:noop,clip:noop,drawImage:noop,
 createLinearGradient:()=>({addColorStop:noop})};
 let last;
 scene.drawWrapped=(dish,amount)=>{assert.equal(dish,p);assert.equal(amount,1);};
 scene.drawFilledBag(p);
 scene.drawFilledBag(p,true,.32);
 scene.drawFilledBag(p,true);
 scene.reduced=true;
 scene.drawFilledBag(p,false,.08);
 scene.drawFilledBag(p,true,.32);
 assert.deepEqual(blades,[14]);
 const expected=[.16,.32,.7,.7,.7].map(t=>{
  const {centerX,centerY}=packingPose(t,wrapContour(p).thickness);
  return [centerX,centerY];
 });
 assert.deepEqual(rolls,expected);
 assert.deepEqual(p.ingredients,old);
 assert.deepEqual([p.stage,p.heat,p.foldTime],['bagged',16,.16]);
});

test('the bag arcs from the pointer or iron into the correct hand, continuing rather than restarting the wrap',()=>{
 for(const held of [true,false])for(const hand of [{x:445,y:272},{x:920,y:272},{x:119,y:199}]){
  const start=held?{x:hand.x+3,y:hand.y-22}:{x:640,y:504};
  const length=held?.265:.425;
  const at=t=>parcelPose(t,start,hand,held,held?.62:1,held?.31:.08);
  assert.equal(at(0).x,start.x);assert.equal(at(0).y,start.y);
  assert.equal(at(0).size,held?.62:1);
  assert.equal(at(0).opacity,1);assert.equal(at(0).wrap,held?.31:.08);
  const peak=at(length*.435);
  assert.ok(peak.y<(start.y+hand.y)*.5-10);
  assert.ok(peak.size<at(0).size);
  let prev=at(0);
  for(let i=1;i<=60;i++){
   const v=at(i*length/60);
   assert.ok(v.opacity<=prev.opacity&&v.wrap>=prev.wrap&&v.size<=prev.size+1e-8);prev=v;
  }
  const end=at(length+.01);
  assert.equal(end.opacity,0);assert.equal(end.wrap,.7);
  assert.ok(Math.hypot(end.x-hand.x,end.y-hand.y)<.01);
 }
});
