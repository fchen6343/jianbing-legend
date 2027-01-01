import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Game} from '../dist/js/systems/game.hot.js';
import {freshProfile,restoreProfile,charm,patienceMultiplier,rewardService} from '../dist/js/systems/progress.js';
import {applyUpgrade,upgradeItems} from '../dist/js/systems/upgrades.js';
import {placements,workshopSlot,workshopDetails,upgradeArt} from '../dist/js/render/workshop.js';
import {Scene} from '../dist/js/render/scene.hot.js';
import {getLanguage,setLanguage} from '../dist/js/i18n.js';

function model(wallet){
 const g=new Game();g.profile.wallet=wallet;
 return g;
}
function inspect(g,room,id){
 const item=upgradeItems(g,room).find(v=>v.id===id);
 assert.ok(item,id);
 const slot=workshopSlot(item,true,false),details=workshopDetails(g,room,item,false);
 const confirm=details.match(/<button\b[^>]*\bdata-confirm=[^>]*>/)?.[0];
 assert.ok(confirm?.includes('data-target="'+id+'"'),id);
 return {slot,details,confirm};
}
test('clickable objects are inside the counter with distinct targets in all themes',()=>{
 const g=model(0);
 for(const theme of ['spring','dragon','autumn']){
  g.profile.festival=theme;
  for(const room of ['equipment','shop']){
   const before=JSON.stringify(g.profile),items=upgradeItems(g,room);
   assert.equal(items.length,room==='equipment'?9:6);
   for(const item of items){
    const [x,y,w,h]=placements[item.id];
    assert.ok(x>=0&&y>=0&&x+w<=1040&&y+h<=680,item.id);
    assert.ok(w*320/1040>=44&&h*320/1040>=38);
    for(const other of items.filter(v=>v!==item)){
     const [a,b,c,d]=placements[other.id];
     assert.ok(x+w<=a||a+c<=x||y+h<=b||b+d<=y,item.id+' overlaps '+other.id);
    }
    assert.match(workshopSlot(item,false,false),/data-state="locked"/);
    assert.match(workshopDetails(g,room,item,false),/disabled/);
    assert.match(upgradeArt(item.id),/<svg/);
   }
   assert.equal(JSON.stringify(g.profile),before);
  }
 }
});
test('pan purchases enforce prerequisites even if the stale button is pressed twice',()=>{
 const g=model(250);
 const buy=id=>applyUpgrade(g,'equipment',id,'buy');
 assert.equal(buy('pan3'),false);assert.equal(g.profile.wallet,250);
 assert.ok(buy('pan2'));assert.equal(buy('pan2'),false);
 assert.equal(g.profile.wallet,185);assert.equal(g.profile.panCount,2);
 assert.ok(buy('pan3'));assert.equal(g.profile.wallet,0);
 assert.equal(new Game(Math.random,restoreProfile(JSON.stringify(g.profile))).pans.length,3);
});
test('purchased tools activate, can be disabled and keep their state through save and restore',()=>{
 const g=model(1000);
 for(const [id,price] of Object.entries({warmer:12,rotor:90,flipper:145,swatter:58,heavyPlate:68,meteredBrush:32,supplyCart:48})){
  const wallet=g.profile.wallet;
  for(const action of ['buy','disable','enable']){
   assert.equal(applyUpgrade(g,'equipment',id,action),true);
   assert.equal(applyUpgrade(g,'equipment',id,action),false);
   const item=upgradeItems(g,'equipment').find(v=>v.id===id);
   assert.equal(item.owned,true);assert.equal(item.active,action!=='disable');
   assert.equal(g.profile.wallet,wallet-price);
  }
 }
 const shift=new Game(Math.random,restoreProfile(JSON.stringify(g.profile)));
 assert.ok(shift.warmingActive&&shift.swatterActive&&shift.profile.rotorOn&&shift.profile.flipperOn);
 assert.ok(shift.cooking.heavyPlate&&shift.cooking.meteredBrush);
 assert.equal(shift.inventory.refillSeconds,3);
});
test('decorations change charm, theme rewards remain earned, and expansion is a one-time purchase',()=>{
 const g=model(500),p=g.profile;
 const use=(id,action='buy')=>applyUpgrade(g,'shop',id,action);
 assert.ok(use('shop'));assert.equal(use('shop'),false);
 assert.ok(use('sign'));assert.equal(charm(p),2);
 assert.ok(use('sign','disable'));assert.equal(charm(p),0);
 assert.ok(use('sign','enable'));assert.equal(use('autumn'),false);
 assert.equal(use('spring-reward'),false);assert.equal(use('spring-reward','enable'),false);
 for(let i=0;i<6;i++)rewardService(p,0,true);
 assert.ok(p.equipped.includes('spring-reward'));assert.ok(use('spring-reward','disable'));
 assert.ok(use('spring-reward','enable'));assert.equal(charm(p),5);
 assert.equal(p.wallet,285);
});
test('funds, active service, hidden themes and unsupported actions cannot be bypassed',()=>{
 const g=model(11);
 assert.equal(applyUpgrade(g,'equipment','warmer','buy'),false);
 g.profile.wallet=500;
 assert.equal(applyUpgrade(g,'equipment','shop','buy'),false);
 assert.equal(applyUpgrade(g,'shop','rotor','buy'),false);
 g.started=true;g.paused=true;
 for(const room of ['equipment','shop'])for(const item of upgradeItems(g,room))
  assert.equal(applyUpgrade(g,room,item.id,'buy'),false);
 assert.deepEqual(g.profile,{...freshProfile(),wallet:500});
});
test('decor preview stays available when a different purchase makes the old confirmation unaffordable',()=>{
 const g=model(35);
 const initial=inspect(g,'shop','sign');
 assert.match(initial.slot,/aria-pressed="true"/);
 assert.match(initial.slot,/data-state="locked"/);
 assert.match(initial.details,/<button[^>]*data-preview[^>]*aria-pressed="false"/);
 assert.match(initial.confirm,/data-confirm="buy"/);
 assert.doesNotMatch(initial.confirm,/disabled/);
 assert.equal(applyUpgrade(g,'shop','sign','preview'),false);
 assert.deepEqual(g.profile,{...freshProfile(),wallet:35});

 assert.ok(applyUpgrade(g,'equipment','warmer','buy'));
 assert.equal(applyUpgrade(g,'shop','sign','buy'),false);
 const short=inspect(g,'shop','sign');
 assert.match(short.details,/data-preview/);
 assert.match(short.confirm,/disabled/);
 assert.match(short.details,/¥12/);
 assert.equal(g.profile.wallet,23);
 assert.deepEqual(g.profile.owned,[]);
 assert.equal(charm(g.profile),0);
});
test('a v1 save opens with installed, off and unowned objects distinct and no repeat charges',()=>{
 const legacy={version:1,wallet:0,days:7,shop:true,panCount:2,rotorOwned:true,rotorOn:false,
  owned:['sign','plant'],equipped:['plant'],festival:'dragon',events:{dragon:5}};
 const g=new Game(Math.random,restoreProfile(JSON.stringify(legacy)));
 for(const [room,id,state] of [
  ['equipment','pan2','active'],['equipment','pan3','locked'],['equipment','rotor','off'],
  ['shop','shop','active'],['shop','sign','off'],['shop','plant','active'],
 ]){
  const {slot,details,confirm}=inspect(g,room,id);
  assert.ok(slot.includes('data-state="'+state+'"'),id);
  if(state==='off'){
   assert.match(confirm,/data-confirm="enable"/);
   assert.doesNotMatch(confirm,/disabled/);
   assert.doesNotMatch(details,/data-preview/);
   assert.ok(applyUpgrade(g,room,id,'enable'));
  }else if(id==='plant')assert.match(confirm,/data-confirm="disable"/);
  else assert.match(confirm,/disabled/);
 }
 assert.match(inspect(g,'shop','dragon-reward').details,/5\/6/);
 const shift=new Game(Math.random,restoreProfile(JSON.stringify(g.profile)));
 assert.equal(shift.pans.length,2);
 assert.equal(shift.profile.days,7);
 assert.equal(shift.profile.wallet,0);
 assert.equal(shift.profile.rotorOn,true);
 assert.equal(charm(shift.profile),5);
 assert.match(inspect(shift,'shop','sign').slot,/data-state="active"/);
});
test('a legacy festival reward can be displayed free from order six, once and only in its own theme',()=>{
 const legacy={version:1,wallet:17,owned:['sign'],events:{spring:6,dragon:5,autumn:7}};
 const g=new Game(Math.random,restoreProfile(JSON.stringify(legacy)));
 const p=g.profile;
 p.festival='dragon';
 assert.match(inspect(g,'shop','dragon-reward').confirm,/disabled/);
 assert.equal(applyUpgrade(g,'shop','dragon-reward','enable'),false);
 assert.equal(applyUpgrade(g,'shop','spring-reward','enable'),false);
 for(const theme of ['spring','autumn']){
  p.festival=theme;
  const id=theme+'-reward',before=JSON.stringify(p);
  const {slot,confirm}=inspect(g,'shop',id);
  assert.match(slot,/data-state="off"/);
  assert.match(confirm,/data-confirm="enable"/);
  assert.doesNotMatch(confirm,/disabled/);
  assert.equal(applyUpgrade(g,'shop',id,'buy'),false);
  assert.equal(JSON.stringify(p),before);
  assert.ok(applyUpgrade(g,'shop',id,'enable'));
  assert.equal(applyUpgrade(g,'shop',id,'enable'),false);
  assert.match(inspect(g,'shop',id).slot,/data-state="active"/);
 }
 const saved=restoreProfile(JSON.stringify(p));
 assert.equal(saved.wallet,17);
 assert.deepEqual(saved.events,legacy.events);
 assert.deepEqual(saved.owned,['sign','spring-reward','autumn-reward']);
 assert.deepEqual(saved.equipped,['spring-reward','autumn-reward']);
});
test('decor preview shows the same capped patience bonus that guests receive',()=>{
 const g=model(45),p=g.profile;
 p.festival='autumn';
 p.owned=['sign','plant','awning','spring','dragon','spring-reward','dragon-reward'];
 p.equipped=[...p.owned];
 const item=upgradeItems(g,'shop').find(item=>item.id==='autumn');
 assert.equal(patienceMultiplier(p),1.48);
 assert.equal(item.description.match(/\d+%/)?.[0],'50%');
 assert.ok(applyUpgrade(g,'shop','autumn','buy'));
 assert.equal(patienceMultiplier(p),1.5);
});
test('service draws only displayed decorations, waits for the images and refreshes the sign when language changes',()=>{
 const originalImage=globalThis.Image,language=getLanguage();
 const images=[],drawn=[];
 const scene=Object.create(Scene.prototype);
 scene.ctx={drawImage(image,...rect){drawn.push({image,rect});}};
 scene.text=()=>{};
 const g=model(140);
 assert.ok(applyUpgrade(g,'shop','sign','buy'));
 assert.ok(applyUpgrade(g,'shop','plant','buy'));
 assert.ok(applyUpgrade(g,'shop','plant','disable'));
 assert.ok(applyUpgrade(g,'shop','spring','buy'));
 g.profile.festival='dragon';
 for(let i=0;i<6;i++)rewardService(g.profile,0,true);
 const shift=new Game(Math.random,restoreProfile(JSON.stringify(g.profile)));
 try{
  globalThis.Image=class {constructor(){images.push(this);}};
  setLanguage('zh');
  scene.drawDecor(shift);
  assert.equal(drawn.length,0);
  assert.equal(images.length,3);
  for(const image of images)Object.assign(image,{complete:true,naturalWidth:480});
  scene.drawDecor(shift);
  assert.equal(drawn.length,3);
  const artwork=drawn.map(({image})=>decodeURIComponent(image.src.split(',')[1]));
  for(const id of ['sign','spring','dragon-reward']){
   const body=upgradeArt(id).replace(/^<svg[^>]*>/,'');
   const svg=artwork.find(source=>source.endsWith(body));
   assert.ok(svg,id);
   for(const [,paint] of svg.matchAll(/url\(#([^)]+)\)/g))assert.ok(svg.includes('id="'+paint+'"'),paint);
  }
  setLanguage('en');
  drawn.length=0;
  scene.drawDecor(shift,true);
  for(const image of images)Object.assign(image,{complete:true,naturalWidth:480});
  drawn.length=0;
  scene.drawDecor(shift,true);
  assert.equal(drawn.length,3);
  assert.ok(drawn.some(({image})=>decodeURIComponent(image.src).includes('Jianbing')));
  for(const {rect:[x,y,w,h]} of drawn)assert.ok(w>0&&h>0&&x>=0&&y>=0&&x+w<=1280&&y+h<=720);
 }finally{
  setLanguage(language);
  if(originalImage===undefined)delete globalThis.Image;else globalThis.Image=originalImage;
 }
});
test('all workshop details are localized including festival goals',()=>{
 const g=model(0);
 setLanguage('en');
 try{
  for(const theme of ['spring','dragon','autumn']){
   g.profile.festival=theme;
   for(const room of ['equipment','shop'])for(const item of upgradeItems(g,room)){
    const details=workshopDetails(g,room,item,false).replace(/<svg[\s\S]*?<\/svg>/g,'');
    assert.doesNotMatch(details,/[一-鿿]/);
   }
  }
 }finally{setLanguage('zh');}
});
