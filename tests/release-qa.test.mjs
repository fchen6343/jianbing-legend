import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {Game,foods,foldTarget} from '../dist/js/systems/game.hot.js';
import {ProfileStore,freshProfile,restoreProfile} from '../dist/js/systems/progress.js';
import {initialLanguage} from '../dist/js/i18n.js';
import {stationRect,toolRect,toolEnabled,trialPoint,trialView,griddle} from '../dist/js/ui.hot.js';
import {portraitPoint} from '../dist/js/render/portrait.hot.js';
import {spreadBatter,spreadEgg,crackEgg,completeFold} from './helpers.mjs';

test('first launch follows the system with English fallback and honors an explicit choice',()=>{
 assert.equal(initialLanguage(null,'zh-Hant-HK'),'zh');
 for(const locale of ['fr-FR','EN-GB','', 'pt'])assert.equal(initialLanguage(null,locale),'en');
 assert.equal(initialLanguage('zh','en-US'),'zh');
 assert.equal(initialLanguage('en','zh-CN'),'en');
 assert.equal(initialLanguage('unknown','zh-CN'),'zh');
});

test('multi-pan touch and free trial follow the visible zoomed griddle',()=>{
 const g=new Game(Math.random,{...freshProfile(),panCount:3});
 assert.deepEqual(portraitPoint(g,360,432),{x:-100,y:-100});
 const trial=new Game();
 trial.addFood('batter');
 for(let i=0;i<=40;i++){
  const x=griddle.x+140*Math.cos(i*Math.PI/20),y=griddle.y+60*Math.sin(i*Math.PI/20);
  const finger=portraitPoint(g,(x-364)*720/552,450+(y-376)*294/251);
  assert.ok(Math.hypot(x-finger.x,y-finger.y)<1e-6);
  const preview=trialPoint((x-trialView.x)/trialView.w,(y-trialView.y)/trialView.h);
  assert.ok(Math.hypot(x-preview.x,y-preview.y)<1e-6);
  trial.cooking.drag(preview.x,preview.y,15);
 }
 assert.equal(trial.cooking.stage,'egg');
});

test('portrait routes each ingredient, tool, guest and griddle location to the matching action',()=>{
 const g=new Game();
 const classic=['batter','egg','sweet','chili','scallion','cilantro','sesame','crisp','ham','pork','sausage','chicken','lettuce','youtiao'];
 const center=r=>({x:r.x+r.w/2,y:r.y+r.h/2});
 for(const mode of ['classic','tianjin']){
  g.switchMode(mode);
  const cols=mode==='classic'?4:2;
  classic.filter(id=>g.availableFoods.some(([f])=>id===f)).forEach((id,i)=>{
   const w=i>=12?350:700/cols;
   const r=stationRect(foods.findIndex(([f])=>f===id));
   assert.deepEqual(portraitPoint(g,10+(i%cols+.5)*w,912+Math.floor(i/cols)*123),center(r),id);
  });
 }
 for(let i=0;i<5;i++)assert.deepEqual(portraitPoint(g,72+i*144,789),center(toolRect(i)));
 assert.deepEqual(portraitPoint(g,360,580),{x:640,y:501.5});
 assert.deepEqual(portraitPoint(g,118.8,154),{x:445,y:202});
 assert.deepEqual(portraitPoint(g,22,300),{x:-100,y:-100});
});

test('a fast first stroke starts at the yolk, and the flip tool respects double eggs',()=>{
 const g=new Game(()=>.2);g.newCustomer();g.target.recipe={batter:1,egg:2,sweet:1};g.addFood('batter');
 const p=g.cooking;spreadBatter(p);crackEgg(p,g.inventory,640,502);
 p.beginBrush(640,502);p.drag(722,502,65);
 assert.equal(p.eggLayers[0].broken,true);
 spreadEgg(p);assert.equal(p.eggSpread,1);assert.equal(toolEnabled(g,'flip'),false);
 crackEgg(p,g.inventory,583,507);spreadEgg(p);
 assert.ok(toolEnabled(g,'flip'));
});

test('aborted fold releases the pancake for sauce and missing ingredients',()=>{
 const g=new Game(),p=g.cooking;p.stage='flipped';g.addFood('sweet');
 const {x,y}=foldTarget;assert.ok(p.beginFold(x,y));p.pullFold(x,y-46);
 assert.ok(p.foldProgress>0&&p.foldProgress<1);p.releaseFold();p.tick(.32);
 assert.equal(p.stage,'flipped');assert.equal(p.foldProgress,0);
 g.addFood('crisp');assert.equal(p.ingredients.crisp,1);
 p.beginBrush(600,489);p.drag(670,489,70);assert.ok(p.brushTravel>50);
 completeFold(p);assert.ok(p.undoFold());assert.equal(p.flippedFor,1);
});

test('practice leaves time to read instructions without spoiling a meal',()=>{
 const g=new Game(Math.random,undefined,true);g.started=true;g.newCustomer();g.addFood('batter');
 const time=g.time;for(let i=0;i<1100;i++)g.tick(.1);
 assert.equal(g.time,time);assert.equal(g.cooking.doneness,'ready');
 assert.equal(g.cooking.stage,'batter');assert.equal(g.money,0);
});

test('multiple pans keep their orders, the final egg and the right handoff',()=>{
 const profile=freshProfile();profile.panCount=2;
 const g=new Game(()=>.8,profile);g.started=true;
 g.newCustomer();g.newCustomer();g.newCustomer();
 const [a,b,c]=g.customers;
 g.inventory.stock.egg=1;
 g.addFood('batter');spreadBatter(g.cooking);g.addFood('egg');
 assert.ok(g.switchPan(1));assert.equal(g.target,b);
 g.addFood('batter');spreadBatter(g.cooking);g.addFood('egg');
 assert.equal(g.cooking.heldEgg,null);
 g.cooking.stage='bagged';g.cooking.ingredients={...b.recipe};
 assert.ok(g.selectCustomer(a.id));assert.equal(g.activePan,0);assert.equal(g.target,a);
 g.addFood('egg');assert.equal(g.inventory.stock.egg,1);
 assert.ok(g.switchPan(1));assert.equal(g.target,b);
 g.theft={customer:b.id,food:'ham',remaining:1,slapped:false};
 assert.ok(g.serve());assert.equal(g.theft,null);assert.equal(g.target,c);
 assert.equal(g.pans[0].stage,'egg');
});

for(const mode of ['classic','tianjin'])test('ten cooked orders with replenishment, combo record and saved festival reward / '+mode,()=>{
 let seed=71;
 const g=new Game(()=>((seed=seed*16807%2147483647)/2147483647),undefined,false,true);
 g.profile.mode=mode;g.started=true;g.newCustomer();
 for(let order=1;order<=10;order++){
  const p=g.cooking,r=g.target.recipe;
  if(foods.some(([id])=>g.inventory.stock[id]<(r[id]||0))){
   assert.ok(g.inventory.request());g.inventory.tick(g.inventory.refillSeconds);
  }
  g.addFood('batter');spreadBatter(p);
  for(let i=0;i<(r.egg??0);i++)crackEgg(p,g.inventory,605+60*i,490);
  if(r.egg)spreadEgg(p);
  assert.equal(p.flip(r.egg??0),true);
  for(const [id] of g.availableFoods)if(!['egg','batter'].includes(id))
   for(let i=0;i<(r[id]||0);i++)g.addFood(id);
  if(r.sweet||r.chili){p.beginBrush(570,500);p.drag(706,500,136);}
  completeFold(p);p.tick(.3);assert.ok(p.bag());assert.ok(g.serve());
  assert.equal(g.streak,order);
 }
 const recovered=restoreProfile(JSON.stringify(g.profile));
 assert.equal(recovered.wallet,g.money);assert.equal(recovered.recordStreak,10);
 assert.ok(recovered.owned.includes('spring-reward'));
 assert.equal(g.cleanServed,10);assert.equal(g.bonusPoints,300);
});

const bridgeSource=readFileSync('tools/gamepix.js','utf8');
function mockPortal(interstitial){
 const calls=[],listeners={},window={GamePix:{
  lifecycle:{loading:n=>calls.push(n),loaded:async()=>calls.push('ready'),gameStart:()=>calls.push('play')},
  events:{on:(name,fn)=>listeners[name]=fn},ads:{interstitial}
 }};
 runInNewContext(bridgeSource,{window,console:{warn(){}}});
 const portal=window.stallPortal;
 portal.onBlock=flag=>calls.push(flag);
 return {portal,calls,listeners};
}
test('portal progress is monotone, starts once and waits for both ad and host to release',async()=>{
 let release,count=0;
 const {portal,calls,listeners}=mockPortal(()=>new Promise(resolve=>{count++;release=resolve;}));
 portal.start();portal.progress(50);portal.progress(50);portal.progress(35);portal.progress(100);
 await portal.ready();portal.start();portal.start();portal.progress(101);
 assert.deepEqual(calls,[0,50,100,'ready','play']);
 const ad=portal.betweenDays();listeners.pause();listeners.resume();
 assert.equal(portal.blocked,true);await portal.betweenDays();assert.equal(count,1);
 listeners.pause();release();await ad;assert.ok(portal.blocked);
 listeners.resume();listeners.resume();assert.equal(portal.blocked,false);
 assert.deepEqual(calls.slice(5),[true,false]);
});
test('no SDK or an unavailable ad cannot lock the game or add ads to public builds',async()=>{
 const window={};runInNewContext(bridgeSource,{window});assert.equal(window.stallPortal,undefined);
 const {portal,calls}=mockPortal(async()=>{throw Error('no fill');});
 await portal.ready();portal.start();await portal.betweenDays();
 assert.equal(portal.blocked,false);assert.deepEqual(calls.slice(-2),[true,false]);
 for(const file of ['play.html','docs/index.html','dist/index.html'])
  assert.doesNotMatch(readFileSync(file,'utf8'),/integration\.gamepix\.com|GamePixConfig/);
});

function localSaves(){
 const data=new Map();
 const storage={getItem:key=>data.get(key)??null,setItem:(key,value)=>data.set(key,value)};
 const open=()=>new ProfileStore(()=>storage);
 return {storage,data,open,key:'jianbing-legend:progress'};
}
test('wallet and kitchen upgrades survive damage to the primary profile and repair on the next save',()=>{
 const {open,key,data}=localSaves(),first=open();
 Object.assign(first.profile,{wallet:75,panCount:3,rotorOwned:true,rotorOn:true,recordStreak:8});
 assert.ok(first.save());data.set(key,'{"version":1,');
 const recovered=open();assert.equal(recovered.status,'restored');
 assert.deepEqual(recovered.profile,first.profile);
 recovered.profile.wallet+=12;assert.ok(recovered.save());assert.equal(open().profile.wallet,87);
 assert.equal(open().status,'ok');
});
test('stale tabs and unreadable or newer profiles cannot silently replace existing progress',()=>{
 const {open,data,key}=localSaves(),a=open(),b=open();
 a.profile.wallet=50;a.save();
 b.profile.wallet=19;assert.equal(b.save(),false);assert.equal(b.status,'changed');
 assert.equal(open().profile.wallet,50);
 const future='{"version":2,"wallet":990}';data.set(key,future);
 const c=open();assert.equal(c.status,'newer');assert.equal(c.save(),false);assert.equal(data.get(key),future);
 data.clear();data.set(key,'broken');assert.equal(open().save(),false);assert.equal(data.get(key),'broken');
});
test('blocked storage stays playable, and a failed backup never hides a successful write',()=>{
 const blocked=new ProfileStore(()=>{throw Error('storage blocked');});
 blocked.profile.wallet=15;assert.equal(blocked.save(),false);assert.equal(blocked.profile.wallet,15);
 const {open,storage,key,data}=localSaves(),g=open();
 storage.setItem=(k,v)=>{if(k!==key)throw Error('quota');data.set(k,v);};
 g.profile.wallet=57;assert.ok(g.save());assert.equal(g.status,'no-backup');assert.equal(open().profile.wallet,57);
});

test('a broken script transfer retries only that file and does not inflate or reset the progress bar',async()=>{
 const samples=[],calls=[],scripts=[],status={};
 const elements={'#loading-progress':{set value(n){samples.push(n);}},'#loading-percent':{},'#loading-status':status};
 const document={querySelector:id=>elements[id],createElement:()=>({}),head:{append:s=>scripts.push(s)}};
 const source='ready';
 const fetch=async url=>{
  calls.push(url);
  if(url==='art')return new Response(new Uint8Array(5));
  const i=calls.filter(u=>u==='code').length;
  if(i===1)return new Response('rea');
  if(i===2)throw new TypeError('reset');
  return new Response(source);
 };
 const loader=readFileSync('tools/load-game.js','utf8');
 await runInNewContext(loader+"loadGame({code:'code',art:'art',codeSize:5,images:[5]})",{document,fetch,TextDecoder,URL,Blob});
 assert.deepEqual(calls,['code','art','code','code']);
 assert.equal(scripts.length,1);assert.equal(scripts[0].textContent,source);
 assert.ok([27,45].includes(samples[0]));assert.deepEqual(samples.slice(1),[72,90]);
 URL.revokeObjectURL(scripts[0].stallArt[0]);
});
test('a permanent 404 yields a usable retry button without looping',async()=>{
 const status={},retry={hidden:true},elements={'#loading-progress':{},'#loading-percent':{},'#loading-status':status,'#retry':retry};
 let calls=0,reloads=0;
 const document={querySelector:id=>elements[id]};
 const fetch=async()=>{calls++;return new Response('',{status:404});};
 const loader=readFileSync('tools/load-game.js','utf8');
 await runInNewContext(loader+"loadGame({code:'code',art:'art',codeSize:5,images:[5]})",{document,fetch,location:{reload:()=>reloads++}});
 assert.equal(calls,2);assert.equal(retry.hidden,false);
 retry.onclick();assert.equal(reloads,1);
});


test('a damaged signature is recovered for the same day without rolling back newer sales',()=>{
 const {open,key,data}=localSaves(),original=open();
 original.profile.story={step:4,served:1,signature:'egg'};
 original.profile.wallet=95;assert.ok(original.save());
 const raw=JSON.parse(data.get(key));raw.story.signature='bad';raw.wallet=111;
 data.set(key,JSON.stringify(raw));
 const restored=open();
 assert.equal(restored.status,'restored');assert.equal(restored.profile.wallet,111);
 assert.equal(restored.profile.story.signature,'egg');assert.equal(restored.profile.story.served,1);
 assert.ok(restored.save());assert.equal(open().status,'ok');
 raw.story.step=5;data.set(key,JSON.stringify(raw));
 assert.equal(open().profile.story.signature,'crisp','old choices from another day are never substituted');
 delete raw.story;data.set(key,JSON.stringify(raw));assert.equal(open().status,'ok');
});

test('the deferred serving photo loads independently, refreshes once and permits a retry after failure',async t=>{
 const {Scene}=await import('../dist/js/render/scene.hot.js');
 const ImageBefore=globalThis.Image;
 t.after(()=>{if(ImageBefore===undefined)delete globalThis.Image;else globalThis.Image=ImageBefore;});
 let calls=0,paints=0;
 globalThis.Image=class{
  decode(){
   calls++;assert.equal(this.fetchPriority,'low');
   assert.equal(this.src,'./assets/clay-plate.webp');
   return calls===1?Promise.reject(Error('optional photo unavailable')):Promise.resolve();
  }
 };
 const view=Object.create(Scene.prototype);
 const refresh=()=>paints++;
 view.preparePlate(refresh);view.preparePlate(refresh);await new Promise(setImmediate);
 assert.equal(calls,1);assert.equal(paints,0);
 view.preparePlate(refresh);await new Promise(setImmediate);view.preparePlate(refresh);
 assert.equal(calls,2);assert.equal(paints,1);
});
