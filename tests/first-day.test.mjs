import assert from 'node:assert/strict';
import test from 'node:test';
import {Game,foods} from '../dist/js/systems/game.js';
import {buyWarmer,toggleWarmer,warmerCost} from '../dist/js/systems/equipment.js';
import {restoreProfile} from '../dist/js/systems/progress.js';
import {spreadBatter,crackEgg,spreadEgg,completeFold,brushSauce} from './helpers.mjs';

function cookOrder(g,recipe=g.target.recipe){
 const p=g.cooking;
 g.addFood('batter');spreadBatter(p);
 for(let i=0;i<recipe.egg;i++)crackEgg(p,g.inventory,610+i*47,492);
 spreadEgg(p);assert.ok(p.flip());
 for(const [id] of foods){
  if(id==='egg'||id==='batter')continue;
  for(let i=0;i<(recipe[id]||0);i++)g.addFood(id);
 }
 if(recipe.sweet||recipe.chili)brushSauce(p);
 completeFold(p);p.tick(.23);assert.ok(p.bag());
}

test('first-day cookbook only advances after a correct delivery',()=>{
 const g=new Game(()=>.2,undefined,false,true);
 g.started=true;g.newCustomer();g.newCustomer();assert.equal(g.customers.length,1);
 const starter={batter:1,egg:1,sweet:1,crisp:1};
 assert.deepEqual(g.target.recipe,starter);assert.equal(g.target.noCilantro,false);
 cookOrder(g,{...starter,cilantro:1});assert.equal(g.serve(),false);
 assert.deepEqual(g.target.recipe,starter);
 cookOrder(g);assert.ok(g.serve());assert.ok(g.profile.wallet>=warmerCost);
 assert.deepEqual(g.target.recipe,{...starter,scallion:1,cilantro:1});
 cookOrder(g);assert.ok(g.serve());
 assert.deepEqual(g.target.recipe,{...starter,scallion:1});assert.ok(g.target.noCilantro);
 cookOrder(g);assert.ok(g.serve());assert.equal(g.target.recipe.egg,2);
 cookOrder(g);assert.ok(g.serve());assert.equal(g.guidedOrder,false);
 g.newCustomer();assert.ok(g.customers.length>1);
});

test('the first correct order funds a persistent warmer that improves the next held order',()=>{
 const g=new Game(()=>.2,undefined,false,true);
 g.started=true;g.newCustomer();assert.ok(!buyWarmer(g));
 cookOrder(g);assert.ok(g.serve());const balance=g.profile.wallet;assert.ok(!buyWarmer(g));g.ended=true;
 assert.ok(buyWarmer(g));assert.equal(g.profile.wallet,balance-warmerCost);assert.ok(!buyWarmer(g));
 assert.ok(restoreProfile(JSON.stringify(g.profile)).warmerOn);
 assert.ok(!restoreProfile('{"version":1,"warmerOn":true}').warmerOn);
 g.ended=false; cookOrder(g);
 for(let i=0;i<100;i++)g.tick(.1);
 assert.equal(g.servingWarmth,100);assert.ok(!toggleWarmer(g));
 const control=new Game(()=>.2);
 control.started=true;control.newCustomer();cookOrder(control);
 for(let i=0;i<100;i++)control.tick(.1);
 assert.ok(control.servingWarmth<70);
 assert.ok(g.serve());g.ended=true;assert.ok(toggleWarmer(g));assert.equal(g.warmingActive,false);
});
