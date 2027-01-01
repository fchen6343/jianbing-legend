import test from 'node:test';
import assert from 'node:assert/strict';
import {Game,isPlain} from '../dist/js/systems/game.hot.js';
import {freshProfile} from '../dist/js/systems/progress.js';
import {receiptLine} from '../dist/js/systems/receipt.js';
import {FlipReturn,nextAction,idleGesture,nextReward,canSweep} from '../dist/js/ui.hot.js';
import {t,setLanguage} from '../dist/js/i18n.js';
import {spreadBatter,crackEgg,spreadEgg,completeFold} from './helpers.mjs';
import {cookOrder} from './cook-order.mjs';

const start=g=>{g.started=true;g.newCustomer();return g;};
function stall(mode='classic',panCount=1){
 const p=freshProfile();p.mode=mode;p.panCount=panCount;
 const g=start(new Game(()=>.3,p));
 g.target.recipe={batter:1};
 return g;
}
function fifth(mode='classic'){
 const p=freshProfile();p.mode=mode;
 let g=start(Game.openStall(p,()=>.2));
 for(let i=0;i<4;i++){
  if(i===2){
   assert.ok(g.soldOut&&g.ended);assert.ok(g.settleService());
   g=start(Game.openStall(p,()=>.2));
   assert.equal(p.days,2);assert.equal(g.streak,2);assert.equal(g.dayStreak,0);
   assert.equal(g.money,0);assert.equal(g.movesEarned,0);
  }
  assert.ok(!g.catchAvailable);
  cookOrder(g);assert.ok(g.serve());
 }
 assert.equal(g.roster.left,1);assert.equal(g.streak,4);assert.equal(g.dayStreak,2);
 assert.ok(isPlain(g.target.recipe));assert.ok(g.catchAvailable);
 return g;
}
function ready(g){
 g.addFood('batter');spreadBatter(g.cooking);
 assert.ok(g.cooking.canFlip(0));
 return g.cooking;
}
const at=(side,depth,y=505)=>({x:640+depth*side,y});
function toss(g,side=-1,depth=137){
 const arc=FlipReturn.start(g,at(side,226),at(side,depth));
 assert.ok(arc);assert.equal(arc.side,side);
 assert.ok(g.cooking.flip(0));assert.ok(arc.live(g));
 assert.equal(arc.advance(g,at(side,depth)),false);
 return arc;
}
function pack(g){
 const p=g.cooking;completeFold(p);p.tick(.23);assert.ok(p.bag());
 return g.serve(true);
}
test('the fifth plain order pays two extra coins for catching on either side, once at handoff',()=>{
 for(const mode of ['classic','tianjin'])for(const side of [-1,1]){
  const g=fifth(mode),initial=g.money,previous=g.movesEarned,wallet=g.profile.wallet;
  assert.match(nextAction(g).key,/回铲/);
  const p=ready(g),arc=toss(g,side);
  assert.match(nextAction(g,arc).detail,/饼心/);
  p.tick(.17);assert.ok(!arc.advance(g,at(side,33)));
  assert.match(nextAction(g,arc).detail,/拉回/);
  p.tick(.17);assert.ok(arc.advance(g,at(side,182)));
  assert.ok(!arc.advance(g,at(side,200)));
  assert.equal(g.achievedMove,'catch');
  assert.equal(g.money,initial);assert.equal(g.catches,0);
  assert.ok(pack(g));
  assert.equal(g.money,initial+15);assert.equal(g.profile.wallet,wallet+15);
  assert.equal(g.streak,5);assert.equal(g.dayStreak,3);assert.ok(g.soldOut&&g.ended);
  assert.equal(g.movesEarned,previous+2);assert.equal(g.catches,1);
  assert.equal(g.reaction.stamp,5);assert.equal(g.reaction.receipt.craft,0);
  assert.match(receiptLine(g.reaction,true),/回铲接饼\+2/);
  assert.match(receiptLine(g.reaction,false),/\+2 Flip catch/);
  assert.equal(g.achievedMove,undefined);assert.ok(!g.serve());
 }
});
test('short, late, one-way or off-axis returns are normal flips and still make a clean pancake',()=>{
 for(const [elapsed,points] of [
  [0,[]],[.15,[0]],[.2,[51,177]],[.4,[0,137]],[.2,[0,-170]],
  [.951,[0,174]],[.4,[0,267,160]],[.2,[0,NaN,164]],
 ]){
  const g=stall();ready(g);const arc=toss(g);
  g.cooking.tick(elapsed);
  for(const x of points)assert.ok(!arc.advance(g,at(-1,x)));
  assert.equal(g.cooking.stage,'flipped');assert.equal(g.achievedMove,undefined);
  assert.ok(pack(g));assert.equal(g.money,9);assert.equal(g.movesEarned,0);
 }
 const g=stall();ready(g);const arc=toss(g,1,0);
 assert.ok(!arc.advance(g,at(1,145,570)));assert.ok(!arc.advance(g,at(1,175)));
});
test('the real demo fits the window and sparse touch samples can cross the center',()=>{
 const g=stall();ready(g);
 const demo=idleGesture(g,3.59);
 assert.ok(demo);assert.equal(demo.progress,1);assert.equal(demo.path.length,3);
 assert.equal(g.cooking.stage,'egg');assert.equal(g.achievedMove,undefined);
 const [start,middle,end]=demo.path,arc=FlipReturn.start(g,start,middle);
 assert.ok(arc);assert.ok(g.cooking.flip(0));
 assert.ok(!arc.advance(g,middle));g.cooking.tick(.51);assert.ok(arc.advance(g,end));
 for(const side of [-1,1]){
  const other=stall();const p=ready(other),flight=toss(other,side,-95);
  p.tick(FlipReturn.windowSeconds);
  assert.ok(flight.advance(other,at(side,FlipReturn.back)));
 }
});
test('catching requires a real rim flip, no assistant, tutorial, rush or idle credit',()=>{
 const g=stall();ready(g);
 assert.equal(FlipReturn.start(g,at(1,95),at(1,0)),null);
 assert.equal(FlipReturn.start(g,at(-1,221),at(-1,155)),null);
 assert.equal(FlipReturn.start(g,at(-1,221),at(-1,85,575)),null);
 const auto=stall();auto.profile.flipperOwned=auto.profile.flipperOn=true;
 for(const other of [auto,start(new Game(()=>.5,freshProfile(),true)),start(Game.rushHour('classic')),start(Game.openStall(freshProfile()))]){
  other.target.recipe={batter:1};ready(other);
  assert.ok(!other.catchAvailable);
  assert.equal(FlipReturn.start(other,at(1,220),at(1,0)),null);
  assert.doesNotMatch(nextAction(other).detail,/拉回接住/);
 }
 assert.ok(g.cooking.flip(0));assert.ok(pack(g));assert.equal(g.movesEarned,0);
});
test('a return cannot continue through a discard, switched guest, stopped shift or new iron',()=>{
 for(const invalidate of [
  g=>{g.paused=true;},g=>{g.ended=true;},g=>g.discard(),
  g=>{g.newCustomer();assert.ok(g.selectCustomer(g.customers.at(-1).id));},
  g=>g.switchPan(1),
 ]){
  const g=stall('classic',2);ready(g);const arc=toss(g,1,0);invalidate(g);
  assert.ok(!arc.live(g));assert.ok(!arc.advance(g,at(1,170)));
  assert.equal(g.achievedMove,undefined);
 }
});
test('no catch payout on a replacement ticket, spoiled pancake or wrong filling',()=>{
 for(const spoil of ['swap','burnt','scorch','extra','raw']){
  const g=stall(),p=ready(g);assert.ok(toss(g,1,0).advance(g,at(1,172)));
  if(spoil==='swap'){
   g.newCustomer();g.customers.at(-1).recipe={batter:1};assert.ok(g.selectCustomer(g.customers.at(-1).id));
  }else if(spoil==='extra')g.addFood('crisp');
  else p.heat=spoil==='raw'?1:spoil==='burnt'?p.charAt:p.scorchAt;
  pack(g);assert.equal(g.catches,0);assert.equal(g.movesEarned,0);
  assert.equal(g.reaction.receipt.move,undefined);
 }
});
test('the raw plain pancake can be swept straight to its guest without teaching an unsafe bag tap',()=>{
 const g=fifth(),p=ready(g);p.heat=.65;
 assert.ok(p.flip(0));assert.ok(canSweep(g));assert.ok(g.protectRaw);
 assert.match(nextAction(g).detail,/熟了自动递出/);
 assert.ok(nextAction(g).focus.includes('fold:edge'));
 setLanguage('en');
 try{assert.match(t(nextAction(g).detail),/Serves when golden/);}
 finally{setLanguage('zh');}
});
test('the next reward is one achievable sticker or festival item, never an already earned repeat',()=>{
 const g=fifth();
 assert.match(nextReward(g,true),/街坊好评/);assert.match(nextReward(g,false),/Local Favorite/);
 g.profile.recordStreak=5;assert.equal(nextReward(g,true),'');
 g.profile.events.spring=5;
 assert.match(nextReward(g,true),/福字/);assert.match(nextReward(g,false),/Fortune/);
 g.profile.owned.push('spring-reward');assert.equal(nextReward(g,true),'');
 g.streak=9;assert.match(nextReward(g,true),/金牌摊主/);
 ready(g);assert.equal(nextReward(g,true),'');
 for(const other of [start(Game.rushHour('classic')),start(Game.openStall(freshProfile())),start(new Game(()=>.5,freshProfile(),true))]){
  other.streak=4;assert.equal(nextReward(other,true),'');
 }
});

test('a spoiled or permanently topped plain order never advertises a catch tip',()=>{
 for(const cause of ['egg','scallion','scorched','charred']){
  const g=fifth(),p=ready(g);
  if(cause==='egg'){crackEgg(p,g.inventory);spreadEgg(p);}
  else if(cause==='scallion')g.addFood('scallion');
  else p.heat=cause==='scorched'?p.scorchAt:p.charAt;
  assert.ok(!g.catchAvailable);assert.doesNotMatch(nextAction(g).detail,/接住|¥2/);
  assert.equal(FlipReturn.start(g,at(-1,226),at(-1,0)),null);
  assert.ok(p.flip(0));assert.match(nextAction(g).key,/多放|焦|糊/);
  assert.doesNotMatch(nextAction(g).detail,/不用加料/);
 }
});
