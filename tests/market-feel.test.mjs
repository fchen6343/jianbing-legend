import test from 'node:test';
import assert from 'node:assert/strict';
import {Game,missingBrush,craftResult} from '../dist/js/systems/game.hot.js';
import {RushRun} from '../dist/js/systems/rush.js';
import {rimGrab,rimSweep,edgeDirection,yolkCrossing,coatingStatus,nextAction,serviceStats,tutorialAllows,toolEnabled} from '../dist/js/ui.hot.js';
import {spreadBatter,crackEgg,spreadEgg,brushSauce,completeFold} from './helpers.mjs';
import {setLanguage,t} from '../dist/js/i18n.js';

test('short contact is undecided, side-to-side is brushing and a clean upward pull is folding',()=>{
 const start={x:638,y:573};
 assert.equal(edgeDirection(start,{x:635,y:568}),'pending');
 for(const x of [570,730]){
  assert.equal(edgeDirection(start,{x,y:564}),'brush');
  assert.equal(edgeDirection(start,{x,y:588}),'brush');
 }
 assert.equal(edgeDirection(start,{x:646,y:543}),'fold');
 assert.equal(edgeDirection(start,{x:642,y:600}),'brush');
});

test('the rim shortcut can start on either handle, but a returning stroke on the dough cannot flip it',()=>{
 for(const direction of [-1,1]){
  const rim={x:640+228*direction,y:505};
  assert.equal(rimGrab(rim),true);
  assert.equal(rimSweep(rim,{x:640+120*direction,y:535}),true);
  assert.equal(rimSweep(rim,{x:640+180*direction,y:512}),false);
  assert.equal(rimSweep(rim,{x:640+110*direction,y:600}),false);
  assert.equal(rimSweep(rim,{x:640+310*direction,y:504}),false);
  assert.equal(rimGrab({x:640+177*direction,y:502}),false);
 }
});

test('a fast return across the yolk connects at the real contact and never bridges the tray or an off-pan jump',()=>{
 const yolk={x:640,y:502},left={x:582,y:502},right={x:704,y:502};
 for(const [from,to] of [[left,right],[right,left]])assert.deepEqual(yolkCrossing(from,to,yolk),yolk);
 assert.equal(yolkCrossing({x:260,y:520},right,yolk),null);
 assert.equal(yolkCrossing({...left,y:541},{...right,y:541},yolk),null);
 assert.equal(yolkCrossing(right,{x:-100,y:-100},yolk),null);
});

test('rush preview does not consume, mutate or reorder the next ticket on either menu',()=>{
 for(const mode of ['classic','tianjin']){
  const r=new RushRun(mode);
  for(let i=0;i<46;i++){
   const current=r.nextRecipe(),preview=r.peekNext();
   r.peekNext().egg=888;
   assert.deepEqual(r.nextRecipe(),current);
   assert.deepEqual(r.peekNext(),preview);
   assert.equal(r.orders,i);
   const seconds=2.5+i*.5;
   const points=r.deliver(i%3!==0,false,seconds);
   if(points)assert.equal(points,100+r.speedBonus(seconds)+Math.min(r.chain-1,5)*10);
   assert.deepEqual(r.nextRecipe(),preview);
  }
 }
});

function open(rush=false,tutorial=false){
 const g=rush?Game.rushHour('classic'):new Game(()=>.1,undefined,tutorial);
 g.started=true;g.newCustomer();return g;
}
test('the bowl reloads only a paid serving, even when stock is exhausted, with no duplicate recipe debit',()=>{
 const g=open(true),p=g.cooking;
 g.target.recipe={batter:1,sweet:1,chili:1};
 assert.equal(g.reloadSauce('sweet'),false);
 g.addFood('batter');spreadBatter(p);assert.ok(p.flip(0));
 g.addFood('sweet');g.addFood('chili');
 assert.equal(g.reloadSauce('crisp'),false);
 const paid={...p.ingredients};g.inventory.stock.sweet=0;
 const stock={...g.inventory.stock};
 for(let i=0;i<12;i++)assert.ok(g.reloadSauce(i%2?'sweet':'chili'));
 assert.equal(p.activeSauce,'sweet');
 brushSauce(p);
 assert.equal(p.sauce,1);assert.equal(missingBrush(p),'chili');
 assert.match(coatingStatus(p,true).text,/还缺辣/);
 assert.ok(nextAction(g).focus.includes('food:chili'));
 assert.equal(craftResult(p,g.target.recipe).full,false);
 assert.ok(g.reloadSauce('chili'));
 p.beginBrush(615,494);p.drag(700,494,85);p.finishStroke();
 assert.equal(craftResult(p,g.target.recipe).full,true);
 assert.deepEqual(p.ingredients,paid);
 assert.deepEqual(g.inventory.stock,stock);
 completeFold(p);assert.equal(g.reloadSauce('sweet'),false);
});

test('rush timer and raw safeguard allow making a ticket at leisure before the first pour',()=>{
 const g=open(true),p=g.cooking;
 for(let i=0;i<20;i++)g.tick(.1);
 assert.equal(serviceStats(g,1,true)[1][1],'倒糊开表');
 g.addFood('batter');
 assert.equal(serviceStats(g,1,true)[1][1],'1:30');
 const sweep=Array.from({length:28},(_,i)=>i*Math.PI*2/27);
 for(const a of sweep)p.drag(640+140*Math.cos(a),505+61*Math.sin(a),25);
 assert.ok(p.flip(0));g.addFood('sweet');g.addFood('crisp');
 completeFold(p);p.tick(.4);
 assert.equal(toolEnabled(g,'bag'),false);assert.equal(nextAction(g).key,'再烙一会儿');
 p.tick(3.61);assert.ok(toolEnabled(g,'bag'));
 for(let i=0;i<83;i++)g.tick(.1);
 assert.equal(g.rushSpeed,18);
 g.paused=true;g.tick(.1);assert.equal(g.rushSpeed,18);
});

test('practice teaches full-area painting. Repeated tiny strokes cannot skip the sauce step',()=>{
 const g=open(false,true),p=g.cooking;
 g.addFood('batter');spreadBatter(p);crackEgg(p,g.inventory);spreadEgg(p);
 assert.ok(p.flip(1,true));g.addFood('sweet');
 for(let i=0;i<25;i++){
  p.beginBrush(634,503);p.drag(648,503,14);p.finishStroke();
 }
 assert.ok(p.brushTravel>250&&p.sauce<.3);
 assert.ok(!tutorialAllows(g,'food:crisp'));
 assert.equal(nextAction(g).progress,p.sauce);
 brushSauce(p);assert.ok(tutorialAllows(g,'food:crisp'));
});
test('new instructions, live score and completion feedback are localized',()=>{
 const g=open(true);
 setLanguage('en');
 const check=()=>{
  const action=nextAction(g);
  const labels=[action.key,action.detail,...serviceStats(g,action.step,false).flat(),coatingStatus(g.cooking,false)?.text||''];
  for(const s of labels)assert.doesNotMatch(t(s),/\p{Script=Han}/u,s);
 };
 try{
  check();g.addFood('batter');check();spreadBatter(g.cooking);check();
  g.cooking.flip(0);g.addFood('sweet');check();brushSauce(g.cooking);check();
  g.addFood('crisp');completeFold(g.cooking);check();
  g.cooking.tick(.45);check();
 }finally{setLanguage('zh');}
});

test('one tap on a red filling lifts one extra and never restocks cooked food',()=>{
 for(const id of ['crisp','youtiao','sausage','ham','pork','lettuce','chicken']){
  const g=open(),p=g.cooking;
  g.target.recipe={batter:1,[id]:1};
  g.addFood('batter');spreadBatter(p);assert.ok(p.flip(0));
  const stock=g.inventory.stock[id];
  g.addFood(id);assert.equal(g.liftExtra(id),false);
  g.addFood(id);g.addFood(id);
  assert.equal(g.extraFilling,id);assert.ok(nextAction(g).focus.includes('order:'+id));
  g.paused=true;assert.equal(g.liftExtra(id),false);g.paused=false;
  assert.ok(g.liftExtra(id));assert.equal(p.ingredients[id],2);
  completeFold(p);assert.equal(g.liftExtra(id),false);
  assert.ok(p.undoFold());assert.ok(g.liftExtra(id));
  assert.equal(g.liftExtra(id),false);assert.equal(g.inventory.stock[id],stock-3);
  completeFold(p);p.tick(.3);assert.ok(p.bag());assert.ok(g.serve());
 }
});
test('extra toppings may be removed, coatings and toasted herbs stay on the pancake',()=>{
 const g=open(true),p=g.cooking;
 g.addFood('batter');spreadBatter(p);crackEgg(p,g.inventory);g.addFood('scallion');spreadEgg(p);
 assert.ok(p.flip());g.addFood('chili');g.addFood('ham');
 for(const id of ['batter','chili','scallion','egg'])assert.equal(g.liftExtra(id),false);
 assert.ok(g.liftExtra('ham'));assert.equal('ham' in p.ingredients,false);
 assert.equal(g.extraFilling,undefined);
});
test('rush retries retain the same ticket and clock even after an entire tray of discards',()=>{
 const g=open(true),guest=g.target;
 assert.equal(g.discard(),false);
 for(let i=0;i<12;i++){
  g.addFood('batter');g.tick(.1);assert.equal(g.cooking.stage,'batter');
  assert.ok(g.discard());assert.equal(g.target,guest);assert.equal(g.rush.orders,0);
 }
 assert.ok(Math.abs(g.time-88.8)<1e-6);
 const normal=open();
 const start=normal.inventory.stock.batter;
 normal.addFood('batter');assert.ok(normal.discard());
 assert.equal(normal.inventory.stock.batter,start-1);
});
test('partial work reports real coverage, with a hint when only one of two colors touched the pancake',async()=>{
 const {coatingReview}=await import('../dist/js/ui.hot.js');
 for(const both of [true,false]){
  const g=open(true),p=g.cooking;
  g.target.recipe=both?{batter:1,sweet:1,chili:1}:{batter:1,sweet:1};
  g.addFood('batter');spreadBatter(p);assert.ok(p.flip(0));
  g.addFood('sweet');
  if(both){brushSauce(p);g.addFood('chili');}
  else{p.beginBrush(500,502);p.drag(710,502,210);p.finishStroke();}
  completeFold(p);p.tick(.3);p.bag();assert.ok(g.serve());
  assert.equal(coatingReview(g.reaction,true),both?'双酱各刷一笔':'酱 '+Math.floor(p.sauce*100)+'%');
  assert.doesNotMatch(coatingReview(g.reaction,false),/\p{Script=Han}/u);
 }
});
