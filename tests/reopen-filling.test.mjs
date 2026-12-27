import test from 'node:test';
import assert from 'node:assert/strict';
import {Game,craftResult,foldTarget,missingBrush} from '../dist/js/systems/game.js';
import {freshProfile} from '../dist/js/systems/progress.js';
import {nextAction,tutorialAllows} from '../dist/js/ui.js';
import {spreadBatter,crackEgg,spreadEgg,completeFold,brushSauce} from './helpers.mjs';

function stall(step,served=0,mode='classic',panCount=1){
 const profile=freshProfile();
 profile.story={step,served,signature:'crisp'};profile.mode=mode;profile.panCount=panCount;
 const g=Game.openStall(profile,()=>.25);
 g.started=true;g.newCustomer();
 return g;
}
function flipped(g){
 const p=g.cooking;
 g.addFood('batter');spreadBatter(p);
 for(let n=0;n<g.requiredEggs;n++)crackEgg(p,g.inventory);
 spreadEgg(p);assert.ok(p.flip(g.requiredEggs));
 return p;
}

test('the double-crisp special takes one portion per rescue and waits for real stock',()=>{
 const g=stall(4),p=flipped(g);
 g.addFood('scallion');g.addFood('sweet');brushSauce(p);
 g.inventory.stock.crisp=1;
 completeFold(p);assert.deepEqual(g.foldOmissions,['crisp']);
 g.addFood('crisp');assert.equal(p.ingredients.crisp,1);
 completeFold(p);assert.deepEqual(g.foldOmissions,['crisp']);
 const heat=p.heat;
 assert.ok(g.inventory.request());g.addFood('crisp');
 assert.equal(p.stage,'folded');assert.equal(p.ingredients.crisp,1);
 assert.deepEqual(nextAction(g).focus,['boss']);
 for(let i=0;i<51;i++)g.tick(.1);
 const stock={...g.inventory.stock};
 g.addFood('crisp');assert.ok(p.heat>heat+5);
 assert.deepEqual(g.inventory.stock,{...stock,crisp:stock.crisp-1});
 assert.deepEqual(p.ingredients,g.target.recipe);
 completeFold(p);assert.deepEqual(g.foldOmissions,[]);
 g.addFood('crisp');assert.equal(p.stage,'folded');
 p.tick(.25);assert.ok(p.bag());g.addFood('crisp');g.addFood('sweet');
 assert.deepEqual(g.inventory.stock,{...stock,crisp:stock.crisp-1});
 assert.ok(g.serve());assert.equal(g.money,15);assert.equal(g.profile.story.served,1);
});

test('Tianjin mixed sauce keeps the existing stroke and still needs a real stroke of the new color',()=>{
 const g=stall(3,3,'tianjin'),p=flipped(g);
 g.addFood('sweet');p.beginBrush(540,502);p.drag(720,502,180);p.endStroke();
 assert.ok(p.sauce>0&&p.sauce<1);
 const strokes=structuredClone(p.strokes),pool=p.saucePool('sweet'),{sauce,heat,eggSpread}=p;
 const stock={...g.inventory.stock};
 completeFold(p);assert.deepEqual(g.foldOmissions,['chili','youtiao']);
 g.addFood('ham');assert.equal(p.stage,'folded');
 g.addFood('chili');assert.equal(p.activeSauce,'chili');
 assert.deepEqual(p.strokes,strokes);
 assert.deepEqual([p.saucePool('sweet'),p.sauce,p.heat,p.eggSpread],[pool,sauce,heat,eggSpread]);
 assert.equal(missingBrush(p),'chili');assert.ok(!craftResult(p,g.target.recipe).full);
 brushSauce(p);assert.ok(craftResult(p,g.target.recipe).full);
 completeFold(p);assert.deepEqual(g.foldOmissions,['youtiao']);
 g.addFood('youtiao');assert.equal(p.activeSauce,'chili');
 assert.deepEqual(g.inventory.stock,{...stock,chili:stock.chili-1,youtiao:stock.youtiao-1});
 completeFold(p);p.tick(.25);assert.ok(p.bag());assert.ok(g.serve());
 assert.equal(g.crafted,1);assert.ok(g.story.complete);
});

test('a second touch cannot interrupt a live fold but can correct a released half-fold',()=>{
 const g=stall(2),p=flipped(g),{x,y}=foldTarget;
 g.addFood('sweet');g.addFood('crisp');
 assert.ok(p.beginFold(x,y));p.pullFold(x,y-45);
 const progress=p.foldProgress,stock={...g.inventory.stock};
 assert.ok(progress>0);assert.deepEqual(g.foldOmissions,[]);
 g.addFood('scallion');assert.equal(p.foldProgress,progress);
 assert.ok(p.foldDragging);assert.deepEqual(g.inventory.stock,stock);
 p.releaseFold();assert.deepEqual(g.foldOmissions,['scallion']);
 g.addFood('scallion');assert.equal(p.stage,'flipped');
 assert.equal(p.foldProgress,0);assert.deepEqual(p.ingredients,g.target.recipe);
 assert.deepEqual(g.inventory.stock,{...stock,scallion:stock.scallion-1});
});

test('two irons keep their own tickets and only the selected pancake reopens',()=>{
 const g=stall(3,0,'classic',2),first=flipped(g);
 g.addFood('sweet');g.addFood('crisp');completeFold(first);
 g.newCustomer();assert.ok(g.switchPan(1));
 const second=flipped(g);
 g.addFood('sweet');g.addFood('crisp');completeFold(second);
 assert.deepEqual(g.foldOmissions,['cilantro']);
 assert.ok(g.switchPan(0));assert.deepEqual(g.foldOmissions,['scallion']);
 const stock={...g.inventory.stock};
 g.addFood('cilantro');assert.deepEqual(g.inventory.stock,stock);
 g.addFood('scallion');assert.deepEqual(first.ingredients,g.target.recipe);
 assert.equal(second.stage,'folded');
 assert.ok(g.switchPan(1));g.addFood('cilantro');
 assert.deepEqual(second.ingredients,g.target.recipe);
 assert.deepEqual(g.inventory.stock,{...stock,scallion:stock.scallion-1,cilantro:stock.cilantro-1});
});

test('practice still requires the guided topping before folding',()=>{
 const g=new Game(()=>.25,undefined,true);
 g.started=true;g.newCustomer();
 const p=flipped(g);g.addFood('sweet');brushSauce(p);
 assert.ok(!tutorialAllows(g,'fold'));assert.ok(tutorialAllows(g,'food:crisp'));
 // Even a forced fold outside the guided input path cannot unlock the shortcut.
 completeFold(p);const stock={...g.inventory.stock};
 assert.deepEqual(g.foldOmissions,[]);g.addFood('crisp');
 assert.equal(p.stage,'folded');assert.deepEqual(g.inventory.stock,stock);
});

test('rush rescue keeps the live clock, excludes pause and records just one scored handoff',()=>{
 const g=Game.rushHour('tianjin',168,JSON.stringify({v:1,mode:'tianjin',splits:[[90,168]]}));
 g.started=true;g.newCustomer();
 const p=g.cooking,ticket=g.target;
 g.addFood('batter');
 for(let i=0;i<32;i++){
  const a=i*Math.PI/16;
  p.drag(640+135*Math.cos(a),505+58*Math.sin(a),26);g.tick(.125);
 }
 assert.ok(p.flip(g.requiredEggs));g.addFood('sweet');brushSauce(p);
 completeFold(p);g.tick(3);
 const stock={...g.inventory.stock},heat=p.heat;
 g.paused=true;g.tick(15);g.addFood('crisp');
 assert.deepEqual(g.foldOmissions,[]);assert.equal(p.stage,'folded');
 assert.deepEqual(g.inventory.stock,stock);
 g.paused=false;assert.deepEqual(g.foldOmissions,['crisp']);g.addFood('crisp');
 assert.equal(g.target,ticket);assert.equal(p.heat,heat);
 assert.deepEqual([g.time,g.rushSpeed,g.rush.orders,g.rush.score],[83,22,0,0]);
 completeFold(p);g.tick(1);assert.ok(p.bag());assert.ok(g.serve());
 assert.deepEqual([g.time,g.rush.orders,g.rush.score,g.rush.chain,g.money],[82,1,170,1,0]);
 assert.deepEqual(g.pace.delta,{seconds:1,points:2});
});
