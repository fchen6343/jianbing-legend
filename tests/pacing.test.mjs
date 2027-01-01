import {spreadBatter,crackEgg,spreadEgg,brushSauce} from './helpers.mjs';
import test from 'node:test';import assert from 'node:assert/strict';import {Game,Cooking,Inventory} from '../dist/js/systems/game.hot.js';
const deliver=(g,correct=true)=>{g.newCustomer();g.cooking.ingredients=correct?{...g.target.recipe}:{};g.cooking.heat=8;g.cooking.stage='bagged';return g.serve();};
test('batter and egg require gestures while the amount brushed is optional',()=>{const p=new Cooking(),i=new Inventory();p.add('batter',i);p.drag(640,505,0);assert.equal(p.spread,0);p.drag(640,505,99999);assert.equal(p.stage,'batter');spreadBatter(p);crackEgg(p,i);p.drag(640,505,99999);assert.equal(p.flip(),false);spreadEgg(p);assert.ok(p.flip());p.add('sweet',i);p.drag(640,505,299);assert.equal(p.brushTravel,0);p.drag(640,505,1);assert.equal(p.brushTravel,0);assert.ok(p.canFold());brushSauce(p);assert.ok(p.fold());});
test('quick correct orders earn a capped streak tip, wrong orders reset it',()=>{const g=new Game(()=>.8);deliver(g);const first=g.money;deliver(g);const second=g.money-first;assert.equal(g.streak,2);assert.equal(second,first+1);for(let n=0;n<8;n++)deliver(g);const before=g.money;deliver(g);assert.equal(g.money-before,first+5);deliver(g,false);assert.equal(g.streak,0);assert.equal(g.money-g.profile.wallet,0);});

test('first guest sets the same interval as later arrivals and the expanded shop seats five',()=>{
 for(const [shop,delay,capacity] of [[false,9,3],[true,5,5]]){
  const game=new Game(()=>.4);
  game.profile.shop=shop;
  game.started=true;game.newCustomer();
  assert.equal(game.spawn,delay);
  for(let i=1;i<delay*10;i++)game.tick(.1);
  assert.equal(game.customers.length,1);
  game.tick(.1);game.tick(.1);
  assert.equal(game.customers.length,2);
  for(let i=0;i<delay*10*capacity;i++)game.tick(.1);
  assert.equal(game.customers.length,capacity);
 }
});
