import assert from 'node:assert/strict';
import {foods} from '../dist/js/systems/game.hot.js';
import {spreadBatter,crackEgg,spreadEgg,completeFold,brushSauce} from './helpers.mjs';

export function cookOrder(g,recipe=g.target.recipe){
 const p=g.cooking;
 g.addFood('batter');spreadBatter(p);
 for(let i=0;i<(recipe.egg||0);i++)crackEgg(p,g.inventory,610+i*47,492);
 if(recipe.egg)spreadEgg(p);
 assert.ok(p.flip(recipe.egg??0));
 for(const [id] of foods){
  if(id==='egg'||id==='batter')continue;
  for(let i=0;i<(recipe[id]||0);i++)g.addFood(id);
 }
 if(recipe.sweet||recipe.chili)brushSauce(p);
 completeFold(p);p.tick(.23);assert.ok(p.bag());
}
