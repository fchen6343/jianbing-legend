import test from 'node:test';
import assert from 'node:assert/strict';
import {Cooking,Game,foldTarget,foods} from '../dist/js/systems/game.hot.js';
import {tutorialAction,tutorialAllows,toolEnabled} from '../dist/js/ui.hot.js';
import {t,setLanguage} from '../dist/js/i18n.js';
import {spreadBatter,crackEgg,spreadEgg,completeFold,brushSauce} from './helpers.mjs';

const h=foldTarget;
function ready(){
 const g=new Game(()=>.2,undefined,true);
 g.started=true;g.newCustomer();
 const p=g.cooking;
 g.addFood('batter');spreadBatter(p);crackEgg(p,g.inventory);spreadEgg(p);
 assert.ok(p.flip());g.addFood('sweet');brushSauce(p);g.addFood('crisp');
 return {g,p};
}

test('fold is one deliberate upward drag, not a click, wait or sideways swipe',()=>{
 const {p}=ready();
 assert.ok(p.fold());p.tick(30);assert.ok(!p.bag());
 assert.ok(!p.beginFold(850,502));
 assert.ok(p.beginFold(h.x,h.y));
 assert.ok(!p.pullFold(h.x+100,h.ty));
 assert.equal(p.foldProgress,0);
 assert.ok(!p.pullFold(h.x,h.y+15));
 assert.ok(p.pullFold(h.x,h.ty));
 assert.equal(p.stage,'folded');
});

test('partial release rolls back smoothly and a second drag can finish',()=>{
 const {p}=ready();
 assert.ok(p.beginFold(h.x,h.y));
 assert.ok(!p.pullFold(h.x,h.y-42));assert.ok(p.foldProgress>0);
 p.releaseFold();p.tick(.1);assert.equal(p.foldProgress,0);
 completeFold(p);assert.equal(p.stage,'folded');
});

test('unfold, refold and bag preserve the real recipe and inventory',()=>{
 const {g,p}=ready(),recipe={...p.ingredients},stock={...g.inventory.stock};
 completeFold(p);assert.ok(!p.bag());assert.ok(p.undoFold());
 assert.equal(p.stage,'flipped');
 completeFold(p);p.tick(.23);assert.ok(p.bag());
 assert.ok(!p.undoFold());assert.deepEqual(p.ingredients,recipe);
 assert.deepEqual(g.inventory.stock,stock);assert.ok(g.serve());
});

test('pausing freezes an unfinished fold and discard clears it',()=>{
 const {g,p}=ready();
 p.beginFold(h.x,h.y);p.pullFold(h.x,h.y-45);p.releaseFold();
 g.paused=true;const previous=p.foldProgress;g.tick(.1);assert.equal(p.foldProgress,previous);
 g.paused=false;g.tick(.1);assert.ok(p.foldProgress<previous);
 g.cooking=new Cooking();assert.equal(g.cooking.foldProgress,0);
});

test('tutorial points to the real drag target and enables bag only after settling',()=>{
 const {g,p}=ready();
 assert.ok(tutorialAllows(g,'fold:edge'));assert.equal(tutorialAction(g).step,9);
 p.beginFold(h.x,h.y);assert.deepEqual(tutorialAction(g).focus,['fold:edge']);
 p.pullFold(h.x,h.ty);assert.ok(!toolEnabled(g,'bag'));
 p.tick(.23);assert.ok(toolEnabled(g,'bag'));assert.equal(tutorialAction(g).step,10);
 setLanguage('en');try{assert.doesNotMatch(t('按住饼的下沿，向上拖拢'),/\p{Script=Han}/u);}finally{setLanguage('zh');}
});

test('normal and Tianjin recipes finish in one fold with no egg, one egg or two',()=>{
 for(const mode of ['classic','tianjin'])for(const eggs of [0,1,2]){
  const g=new Game(()=>.8);g.profile.mode=mode;g.started=true;g.newCustomer();
  g.target.recipe=eggs?{batter:1,egg:eggs,sweet:1,[mode==='classic'?'ham':'youtiao']:1}:{batter:1};
  const recipe=g.target.recipe,p=g.cooking;
  g.addFood('batter');spreadBatter(p);
  for(let i=0;i<eggs;i++)crackEgg(p,g.inventory);
  if(eggs)spreadEgg(p);
  assert.ok(p.flip(eggs));
  for(const [id] of foods)if(!['batter','egg'].includes(id))for(let i=0;i<(recipe[id]||0);i++)g.addFood(id);
  if(recipe.sweet)brushSauce(p);
  completeFold(p);p.tick(.23);assert.ok(p.bag());assert.ok(g.serve());
 }
});
