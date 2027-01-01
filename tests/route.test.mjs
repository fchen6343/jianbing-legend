import {getLanguage,setLanguage} from '../dist/js/i18n.js';
import {dailyRecipe,regularPlan} from '../dist/js/systems/regulars.js';
import {Viewfinder,focusState} from '../dist/js/render/viewfinder.hot.js';
import {chapterLines} from '../dist/js/render/line-six.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import {Game} from '../dist/js/systems/game.hot.js';
import {freshProfile,restoreProfile} from '../dist/js/systems/progress.js';
import {chooseShot,pickedShot,availableShots,photoJob,inFrame,photoRoll,photoLine,shotName,shotTip,printFee} from '../dist/js/systems/route.js';
import {servicePlan} from '../dist/js/systems/neighborhood.js';
import {receiptParts} from '../dist/js/systems/receipt.js';
import {beginHerbSlide} from '../dist/js/systems/first.js';
import {CrispSnap,FlipReturn,nextAction,serviceBadge} from '../dist/js/ui.hot.js';
import {crackEgg,spreadEgg,spreadBatter,brushSauce,completeFold} from './helpers.mjs';
import {cookOrder} from './cook-order.mjs';
const restore=p=>restoreProfile(JSON.stringify(p));
function open(p){
 const g=Game.openStall(p,()=>.2);
 g.started=true;g.newCustomer();
 return g;
}
function restock(g){
 if(g.inventory.request())g.inventory.tick(6);
}
function fill(g){
 restock(g);
 cookOrder(g);assert.ok(g.serve());
}
function finish(g){
 while(!g.ended)fill(g);
 assert.ok(g.soldOut&&g.settleService());
 return restore(g.profile);
}
function at(phase,mode='classic'){
 const p=freshProfile();
 p.mode=mode;p.days=phase;
 p.story.step=phase>2?phase-1:1;
 if(phase===2)p.story.served=3;
 return p;
}
function toShot(p,shot){
 assert.ok(chooseShot(p,shot,()=>true));
 const g=open(restore(p));
 while(!g.target?.shot&&!g.ended)fill(g);
 assert.equal(g.target?.shot,shot);
 assert.equal(g.target.place,photoJob(g.profile).seat);
 assert.deepEqual(nextAction(g).focus,['food:batter']);
 restock(g);
 return g;
}
function perform(g){
 const c=g.target,p=g.cooking;
 g.addFood('batter');spreadBatter(p);
 for(let i=0;i<c.recipe.egg;i++)crackEgg(p,g.inventory);
 if(c.recipe.egg)spreadEgg(p);
 if(c.shot==='catch'){
  const flip=FlipReturn.start(g,{x:414,y:505},{x:535,y:505});
  assert.ok(flip);assert.ok(p.flip(0));flip.advance(g,{x:640,y:505});assert.ok(flip.advance(g,{x:426,y:505}));
 }else{
  if(c.shot==='herbs'){
   const pinch=beginHerbSlide(g,'scallion');g.addFood('scallion');assert.ok(pinch.finish());
  }else if(c.recipe.scallion)g.addFood('scallion');
  assert.ok(p.flip(c.recipe.egg));
  g.addFood('sweet');brushSauce(p);g.addFood('crisp');
  if(c.shot==='snap'){
   const snap=CrispSnap.start(g);snap.advance(g,{x:640,y:502});
   assert.ok(snap.advance(g,{x:742,y:503}));
  }
 }
 const sweep=c.shot==='usual';
 assert.ok(inFrame(c,p,sweep),c.shot);
 if(!sweep)assert.ok(!inFrame({...c,id:c.id+8},p,sweep));
 completeFold(p);p.tick(.23);assert.ok(p.bag());
 const before=g.money;
 assert.ok(g.serve(sweep));
 assert.equal(g.money-before,g.reaction.receipt.earned);
}
test('six mornings form a complete story, with optional manual shots and three real menu branches',()=>{
 for(const [mode,choices] of [['classic',['eggs','snap','usual']],['tianjin',['catch','herbs','sunrise']]]){
  let p=freshProfile();p.mode=mode;
  for(let day=1;day<=6;day++){
   assert.equal(servicePlan(p).phase,day);
   assert.equal(servicePlan(p).total,day+1);
   if(day%2){
    assert.deepEqual(availableShots(p),[]);
    p=finish(open(p));continue;
   }
   const shot=choices[day/2-1],g=toShot(p,shot);
   assert.equal(g.target.place,day===2&&shot==='eggs'?1:day);
   if(day>2)assert.equal(g.target.regular,undefined);
   assert.ok(!chooseShot(g.profile,shot,()=>true),'committed tickets lock the photo');
   perform(g);
   assert.equal(g.newPhoto,shot);assert.equal(g.reaction.receipt.photo,shot);
   for(const zh of [true,false]){
    assert.ok(shotTip(shot,zh));
    assert.ok(serviceBadge(g,g.reaction,zh).includes(shotName(shot,zh)));
    assert.ok(receiptParts(g.reaction.receipt,zh).tricks.some(s=>s.includes('+'+printFee)));
   }
   p=finish(g);
   assert.ok(p.album.shots.includes(shot));
  }
  assert.deepEqual(p.album.picks,choices);
  assert.equal(p.album.shots.length,3);
  assert.equal(availableShots(p).length,6);
  const repeat=toShot(p,choices[2]);
  perform(repeat);
  assert.equal(repeat.newPhoto,undefined);
  assert.equal(repeat.reaction.receipt.photo,undefined);
  p=finish(repeat);
  assert.equal(p.album.shots.length,3);
  assert.equal(photoJob(p),undefined);
 }
});
test('a miss, refused ticket or early close preserves the choice without minting a print',()=>{
 const g=toShot(at(4),'herbs');
 const target=g.target;
 cookOrder(g,{batter:1});assert.equal(g.serve(),false);
 assert.equal(g.target.shot,target.shot);
 assert.equal(g.newPhoto,undefined);
 assert.equal(g.profile.album.shots.length,0);
 g.paused=true;assert.ok(g.closeDay());assert.ok(g.settleService());
 const next=open(restore(g.profile));
 assert.equal(next.target.shot,'herbs');
 assert.deepEqual(next.target.recipe,target.recipe);
 assert.equal(availableShots(next.profile).length,0);
 fill(next);
 assert.equal(next.newPhoto,undefined,'two taps are not a slide');
 assert.equal(finish(next).album.shots.length,0);
});
test('a saved negative memory takes precedence; new neighbours talk about the bus',()=>{
 const wang={regular:{id:'wang'}};
 assert.match(photoLine(1,wang,true),/六路/);
 assert.match(photoLine(1,wang,false),/No. 6/);
 wang.regular.previous={outcome:'left'};
 assert.equal(photoLine(1,wang,true),'');
 assert.equal(photoLine(1,wang,false),'');
});
test('legacy progress has no invented photos. All six missed shots are playable in the market',()=>{
 let p=restore(at(7));
 assert.equal(p.album,undefined);
 for(const shot of photoRoll){
  const original=open(restore(p)),g=toShot(p,shot);
  assert.equal(g.roster.total,original.roster.total);
  for(let i=0;i<g.roster.total-1;i++)assert.deepEqual(g.roster.recipe(i),original.roster.recipe(i));
  perform(g);
  assert.equal(g.newPhoto,shot);
  p=finish(g);
 }
 assert.deepEqual(p.album.shots,photoRoll);
});
test('choices are reversible before service, save conflicts roll back, bad picks never replace a ticket',()=>{
 const p=at(2);
 assert.ok(!chooseShot(p,'usual',()=>true));assert.ok(!p.album);
 assert.ok(!chooseShot(p,'eggs',()=>false));assert.ok(!p.album);
 assert.ok(chooseShot(p,'eggs',()=>true));assert.equal(pickedShot(p),'eggs');
 assert.ok(!chooseShot(p,'catch',()=>false));assert.equal(pickedShot(p),'eggs');
 assert.ok(chooseShot(p,'eggs',()=>true));assert.equal(pickedShot(p),undefined);
 p.album={shots:['snap','snap','bogus'],picks:['usual','eggs','snap'],encore:{shot:'usual',origin:2}};
 const copy=restore(p);
 assert.deepEqual(copy.album,{shots:['snap'],picks:[null,null,null]});
 assert.equal(photoJob(copy),undefined);
 assert.equal(pickedShot(restore({...p,album:42})),undefined);
});
test('free play retains the same camera seat and order when the day is split, even across a reload',()=>{
 const p=at(7);chooseShot(p,'catch',()=>true);
 const g=open(p),aim=photoJob(p);
 fill(g);g.paused=true;assert.ok(g.closeDay());assert.ok(g.settleService());
 const copy=restore(p);
 assert.deepEqual(photoJob(copy),aim);assert.equal(availableShots(copy).length,0);
 assert.ok(!chooseShot(copy,'sunrise',()=>true));
});

test('the camera responds once to real motion, never to an idle, paused or foreign ticket',()=>{
 const g=toShot(at(4),'herbs');
 const finder=new Viewfinder();
 let n=0;
 finder.onClick=()=>n++;
 const p=g.cooking,person=g.target;
 assert.equal(focusState(g),'lineup');
 g.addFood('batter');spreadBatter(p);
 assert.equal(focusState(g),'ready');
 const link=beginHerbSlide(g,'scallion');g.addFood('scallion');assert.ok(link.finish());
 g.paused=true;finder.tick(g,.1);
 assert.equal(n,0);g.paused=false;
 finder.tick(g,.2);finder.tick(g,.4);
 assert.equal(finder.state,'caught');assert.equal(n,1);
 finder.expose(p,person,2);assert.equal(n,1);
 g.newCustomer();
 assert.equal(inFrame({...person,id:person.id+1},p),false);
 assert.equal(focusState(new Game()),undefined);
});
test('the third morning remembers the recipe sold. The market can add prints without rewriting past dialogue',()=>{
 const p=at(3);p.story.signature='egg';
 const result=finish(open(p));
 assert.equal(result.album.debut,'egg');
 result.story.signature='crisp';
 assert.match(chapterLines(3,restore(result),true)[1],/双蛋/);
 assert.match(chapterLines(3,restore(result),false)[1],/twin eggs/);
 const past=at(7);
 past.album={shots:[],picks:['catch','snap','usual']};
 const before=chapterLines(4,past,true);
 const market=toShot(past,'snap');perform(market);
 const after=finish(market);
 assert.ok(after.album.shots.includes('snap'));
 assert.deepEqual(chapterLines(4,after,true),before);
});
test('a partial list with only the photo left keeps its guest and recipe and can also earn the daily stamp',()=>{
 for(const [phase,shot,id] of [[4,'herbs','mei'],[4,'snap','wang'],[6,'usual','li'],[6,'sunrise','li']]){
  const g=toShot(at(phase),shot),expected=g.target.recipe;
  g.paused=true;assert.ok(g.closeDay());assert.ok(g.settleService());
  const p=restore(g.profile),stamps=p.regulars.stamps;
  assert.deepEqual(dailyRecipe(p),expected);
  assert.equal(regularPlan(p).id,id);
  const next=open(p);
  assert.ok(next.target.regular.daily);assert.equal(next.target.shot,shot);
  assert.deepEqual(next.target.recipe,expected);
  perform(next);assert.equal(p.regulars.stamps,stamps+1);
  assert.equal(next.newPhoto,shot);assert.ok(next.soldOut);
 }
});
test('a partially served market day after closing can offer a different remaining walk-in tomorrow',()=>{
 const g=open(at(7)),expected=g.roster.recipe(2);fill(g);fill(g);
 g.paused=true;assert.ok(g.closeDay());assert.ok(g.settleService());
 const p=restore(g.profile),preview=dailyRecipe(p),next=open(p);
 assert.deepEqual(next.target.recipe,expected);
 assert.equal(next.target.place,2);
 assert.ok(next.target.regular.daily);assert.deepEqual(next.target.recipe,preview);
 fill(next);assert.ok(next.reaction.regular.earned);
 assert.equal(dailyRecipe(p),undefined);
});

test('photo, fifth sticker and closing line agree with one payment and no next guest',()=>{
 const g=toShot(at(2),'catch');
 g.streak=4;g.profile.recordStreak=4;
 perform(g);
 for(const zh of [true,false]){
  const badge=serviceBadge(g,g.reaction,zh);
  assert.match(badge,/★/);assert.doesNotMatch(badge,/¥3/);
  assert.equal(receiptParts(g.reaction.receipt,zh).tricks.filter(t=>t.includes('+3')).length,1);
 }
 assert.doesNotMatch(g.reaction.shout,/下一位|Next up/);
});

test('a final sweep earns His usual and keeps the driver farewell in either language',()=>{
 const lang=getLanguage();
 try{
  for(const [language,line] of [['zh','这份慢慢吃！'],['en','Take your time!']]){
   setLanguage(language);
   const g=toShot(at(6),'usual'),count=g.swept;
   perform(g);
   assert.equal(g.swept,count+1);
   assert.equal(g.reaction.shout,line);
   assert.equal(g.reaction.receipt.photo,'usual');
   assert.deepEqual(g.profile.album.shots,['usual']);
   assert.ok(g.soldOut);
  }
 }finally{setLanguage(lang);}
});
