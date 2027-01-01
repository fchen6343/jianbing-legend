import test from 'node:test';
import assert from 'node:assert/strict';
import {Cooking,Game,Inventory,foldTarget,customerComment} from '../dist/js/systems/game.hot.js';
import {setLanguage} from '../dist/js/i18n.js';
import {spreadBatter} from './helpers.mjs';

test('a shallow circle spreads batter while preserving the circular coverage gate',()=>{
 const cooking=new Cooking();
 cooking.add('batter',new Inventory());
 for(let i=0;i<=32;i++){
  const angle=i/32*Math.PI*2;
  cooking.drag(640+42*Math.cos(angle),505+19.3*Math.sin(angle),8);
 }
 assert.equal(cooking.stage,'egg');
});

test('regrabbing the shell measures travel from the new contact and never spends twice',()=>{
 const cooking=new Cooking(), inventory=new Inventory();
 cooking.add('batter',inventory);
 spreadBatter(cooking);
 cooking.pickEgg(inventory);
 assert.ok(cooking.beginEgg(640,490));
 assert.equal(cooking.pullEgg(670,490,inventory),false);
 cooking.releaseEgg();
 assert.equal(cooking.heldEgg.open,0);
 assert.equal(cooking.pullEgg(700,490,inventory),false);
 assert.ok(cooking.beginEgg(695,470));
 assert.equal(cooking.pullEgg(698,470,inventory),false);
 assert.ok(cooking.pullEgg(651,470,inventory));
 assert.equal(cooking.pullEgg(640,470,inventory),false);
 assert.equal(inventory.stock.egg,11);
});

test('fold accepts a grab toward either side of the lower edge',()=>{
 const cooking=new Cooking();
 cooking.stage='flipped';
 const h=foldTarget;
 assert.ok(cooking.beginFold(h.x+110,h.y+4));
 assert.ok(cooking.pullFold(h.x+105,h.ty));
 assert.equal(cooking.stage,'folded');
});

test('wrong orders name missing and extra portions in both languages',()=>{
 try{
  for(const [language,expected] of [['zh',/少1份鸡蛋.*多1份香菜/],['en',/Egg ×1 missing.*Cilantro ×1 extra/i]]){
   setLanguage(language);
   const game=new Game();
   game.newCustomer();
   game.target.recipe={batter:1,egg:2};
   game.cooking.ingredients={batter:1,egg:1,cilantro:1};
   game.cooking.heat=8;game.cooking.stage='bagged';
   assert.equal(game.serve(),false);
   assert.match(game.message,expected);
   assert.equal(game.money,3);
  }
 }finally{setLanguage('zh');}
});

test('the departing customer comments on this plate after the next order appears',()=>{
 const g=new Game(()=>.2,undefined,false,true);g.started=true;g.newCustomer();
 const serve=(recipe,actual,correct)=>{
  g.target.recipe=recipe;g.target.noCilantro=true;
  g.cooking.heat=8;g.cooking.stage='bagged';g.cooking.ingredients={...actual};const id=g.target.id;
  assert.equal(g.serve(),correct);assert.notEqual(g.target.id,id);
  return customerComment(g.reaction.customer,g.reaction.actual);
 };
 const recipe={batter:1,egg:2};
 assert.match(serve(recipe,recipe,true),/两个蛋/);
 assert.match(serve(recipe,{...recipe,cilantro:1},false),/不要香菜/);
 setLanguage('en');try{assert.match(customerComment(g.reaction.customer,g.reaction.actual),/no cilantro/);}
 finally{setLanguage('zh');}
 for(let i=0;i<30;i++)g.tick(.1);assert.equal(g.reaction,null);
});
