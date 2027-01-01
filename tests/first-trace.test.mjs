import test from 'node:test';
import assert from 'node:assert/strict';
import {FirstPan,FirstTrace,firstPoint} from '../dist/js/systems/first.js';
import {freshProfile,ProfileStore,restoreProfile} from '../dist/js/systems/progress.js';
import {Cooking} from '../dist/js/systems/game.hot.js';

const progress='jianbing-legend:progress';
const seen='jianbing-legend:first-trace-seen';
function make(data={}){
 const map=new Map(Object.entries(data)),storage={getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v)};
 const saves=new ProfileStore(()=>storage),p=saves.profile,preview=new FirstPan(p);
 return {map,saves,p,preview,guide:new FirstTrace(p,()=>storage),storage};
}
function sweep(preview,sign,from=0,to=48){
 for(let i=from;i<=to;i++){
  const a=sign*i*Math.PI/24;
  const pt=firstPoint((300+144*Math.cos(a))/600,(145+63*Math.sin(a))/284);
  if(i===from)preview.down(pt);else preview.move(pt);
 }
 preview.release();
}

test('first circle is directional-agnostic and fades only after covering the real pan',()=>{
 for(const sign of [1,-1]){
  const {guide,preview,map,saves,p}=make(),pan=preview.pan;
  assert.equal(guide.opacity(pan,.016),1);
  assert.equal(map.get(seen),'1');assert.equal(map.has(progress),false);
  sweep(preview,sign,0,19);
  assert.ok(pan.spread>0&&pan.spread<1);
  assert.equal(guide.opacity(pan,1),1);
  sweep(preview,sign,18);
  assert.equal(pan.stage,'egg');
  const g=preview.take();guide.transfer(g.cooking);
  assert.equal(g.cooking,pan);assert.equal(guide.opacity(pan,.18),.5);
  assert.equal(guide.opacity(pan,.18),0);
  assert.equal(guide.opacity(new Cooking(),1),0);
  assert.equal(p.firstTraceSeen,true);assert.ok(saves.save());
  for(const key of [progress,progress+':backup'])assert.equal(JSON.parse(map.get(key)).firstTraceSeen,true);
  assert.equal(restoreProfile(map.get(progress)).firstTraceSeen,true);
 }
});

test('the first trace can be disabled, transfers to the start button and does not reappear on reload',()=>{
 const {guide,preview,map,storage}=make();
 guide.setEnabled(false);assert.equal(guide.opacity(preview.pan,.01),0);
 assert.equal(map.has(seen),false);
 assert.equal(new FirstTrace(freshProfile(),()=>storage).enabled,false);
 guide.setEnabled(true);assert.equal(guide.opacity(preview.pan,.01),1);
 const pan=new Cooking();guide.transfer(pan);assert.equal(guide.opacity(pan,.01),1);
 const reopened=new FirstTrace(freshProfile(),()=>storage);
 assert.equal(reopened.opacity(new Cooking(),.01),0);
 guide.setEnabled(false);assert.equal(guide.opacity(pan,.01),0);
 assert.equal(map.get('jianbing-legend:ghost-guide'),'false');
});

test('legacy wallets, backup-only saves, damaged and newer profiles never get the opening ghost',()=>{
 const profile=freshProfile();delete profile.firstTraceSeen;profile.wallet=88;
 const old=JSON.stringify(profile);
 for(const data of [{[progress]:old},{[progress+':backup']:old},{[progress]:'{'},{[progress]:JSON.stringify({version:2})},{[seen]:'1'}]){
  const {guide,preview,map}=make(data);
  assert.equal(guide.opacity(preview.pan,.01),0);
  assert.deepEqual(Object.fromEntries(map),data);
 }
 assert.equal(restoreProfile(old).wallet,88);
 assert.equal(restoreProfile(old).firstTraceSeen,true);
 const denied=new FirstTrace(freshProfile(),()=>{throw new Error('denied');});
 assert.equal(denied.opacity(new Cooking(),.1),0);
});

test('reduced motion and a discarded first dish never animate a second ghost',()=>{
 const {guide,preview}=make();
 assert.equal(guide.opacity(preview.pan,.01,true),1);
 sweep(preview,1);assert.equal(guide.opacity(preview.pan,.01,true),0);
 const q=make();q.guide.opacity(q.preview.pan,.05);
 assert.equal(q.guide.opacity(new Cooking(),.01),0);
 assert.equal(q.guide.opacity(q.preview.pan,.01),0);
});
