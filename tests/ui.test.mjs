import {spreadBatter,crackEgg,spreadEgg,completeFold} from './helpers.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {Game,foods} from '../dist/js/systems/game.js';
import {nextAction,toolEnabled,ingredientStatus,insideGriddle,tutorialAllows,tutorialStepCount} from '../dist/js/ui.js';

test('pause freezes the whole service, including patience, cooking, refill and theft',()=>{
 const g=new Game(()=>.2);g.started=true;g.newCustomer();g.inventory.take('egg');g.inventory.request();g.cooking.add('batter',g.inventory);g.theft={customer:g.target.id,food:'crisp',remaining:2,slapped:false};g.paused=true;
 const before=JSON.stringify(g);for(let i=0;i<50;i++)g.tick(.1);assert.equal(JSON.stringify(g),before);
 g.paused=false;g.tick(.1);assert.ok(g.time<180);assert.ok(g.inventory.refill<5);assert.ok(g.target.patience<100);assert.ok(g.cooking.heat>0);assert.ok(g.theft.remaining<2);
});

test('coaching follows a real double-egg order through spread, flip, sauce, bag and service',()=>{
 const g=new Game(()=>.2);g.newCustomer();
 assert.deepEqual(nextAction(g).focus,['food:batter']);
 g.cooking.add('batter',g.inventory);assert.deepEqual(nextAction(g).focus,['scrape']);
 spreadBatter(g.cooking);assert.ok(nextAction(g).focus.includes('food:egg'));
 for(let n=0;n<2;n++)crackEgg(g.cooking,g.inventory);for(const id of ['scallion','sesame','cilantro'])g.cooking.add(id,g.inventory);
 spreadEgg(g.cooking);assert.equal(ingredientStatus(g,'egg'),'done');assert.deepEqual(nextAction(g).focus,['flip']);
 assert.ok(toolEnabled(g,'flip'));assert.ok(g.cooking.flip());
 for(const [id] of foods)if(g.target.recipe[id]&&!g.cooking.ingredients[id])g.cooking.add(id,g.inventory);
 assert.deepEqual(nextAction(g).focus,['scrape']);assert.equal(toolEnabled(g,'fold'),false);
 g.cooking.drag(640,505,550);assert.deepEqual(nextAction(g).focus,['fold']);assert.ok(g.cooking.fold());completeFold(g.cooking);
 assert.equal(toolEnabled(g,'bag'),false);g.cooking.tick(.7);assert.deepEqual(nextAction(g).focus,['bag']);assert.ok(g.cooking.bag());
 assert.deepEqual(nextAction(g).focus,['customer:'+g.target.id]);assert.ok(g.serve());
 assert.ok(insideGriddle(640,505));assert.equal(insideGriddle(850,610),false);
});

test('single-egg tutorial focus follows the recipe and blocks skipped cooking steps',()=>{
 const g=new Game(()=>.2,undefined,true);
 g.newCustomer();
 const p=g.cooking;
 assert.equal(tutorialStepCount,9);
 assert.equal(tutorialAllows(g,'food:egg'),false);
 g.addFood('batter');spreadBatter(p);
 assert.deepEqual(nextAction(g).focus,['food:egg']);
 crackEgg(p,g.inventory);
 assert.deepEqual(nextAction(g).focus,['scrape']);
 spreadEgg(p);
 assert.deepEqual(nextAction(g).focus,['flip']);
 assert.ok(p.flip());
 assert.deepEqual(nextAction(g).focus,['food:crisp']);
 assert.equal(tutorialAllows(g,'food:sweet'),false);
 g.addFood('crisp');assert.ok(p.fold());
 assert.equal(nextAction(g).step,7);
 assert.equal(tutorialAllows(g,'bag'),false);
 completeFold(p);p.tick(.7);
 assert.equal(nextAction(g).step,8);
 assert.ok(p.bag());
 assert.equal(nextAction(g).step,9);
 assert.deepEqual(nextAction(g).focus,['customer:'+g.target.id]);
 assert.ok(g.serve());
});

test('first paid service introduces one new ingredient at a time before regular orders',()=>{
 const first=new Game(()=>.2,undefined,false,true);
 for(let i=0;i<3;i++)first.newCustomer();
 const base={batter:1,egg:1,sweet:1,crisp:1};
 assert.deepEqual(first.customers[0].recipe,base);
 assert.deepEqual(first.customers[1].recipe,{...base,scallion:1});
 assert.equal(first.customers[2].recipe.egg,2);
 assert.ok(first.switchMode('tianjin'));
 assert.deepEqual(first.customers[0].recipe,base);
 assert.deepEqual(first.customers[1].recipe,{...base,scallion:1});
 assert.equal(new Game(()=>.2).makeRecipe().egg,2);
});
