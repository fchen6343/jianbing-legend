import test from 'node:test';
import assert from 'node:assert/strict';
import {RushRun,rushCall} from '../dist/js/systems/rush.js';
import {Game} from '../dist/js/systems/game.hot.js';
import {cookOrder} from './cook-order.mjs';

test('a rush ticket stays put until delivery and a retry starts with a clean score and the same menu',()=>{
 const run=new RushRun('classic');
 assert.equal(run.duration,90);
 const changed=run.nextRecipe();
 changed.egg=4;
 delete changed.sweet;
 assert.deepEqual(run.nextRecipe(),{batter:1,sweet:1,crisp:1});
 assert.equal(run.orders,0);
 run.deliver(false,true,8);
 assert.deepEqual(run.nextRecipe(),{batter:1,egg:1,scallion:1});
 run.deliver(true,false,12);
 assert.deepEqual(run.nextRecipe(),{batter:1,egg:1,sweet:1,crisp:1});
 const retry=new RushRun('classic');
 assert.deepEqual(retry.nextRecipe(),{batter:1,sweet:1,crisp:1});
 assert.deepEqual([retry.orders,retry.score,retry.chain,retry.perfect,retry.correct,retry.bestChain],[0,0,0,0,0,0]);
 assert.equal(run.orders,2);
});

test('both rush menus alternate workload, allow the same coating work and can be cooked with their own ingredients',()=>{
 const classic=new RushRun('classic'),tianjin=new RushRun('tianjin');
 const seen={classic:new Set(),tianjin:new Set()};
 const previous={classic:[],tianjin:[]};
 const portions=r=>Object.values(r).reduce((sum,n)=>sum+n,0)-1;
 const workload=r=>[portions(r),r.egg??0,r.sweet??0,r.chili??0];
 for(let i=0;i<100;i++){
  assert.deepEqual(workload(classic.nextRecipe()),workload(tianjin.nextRecipe()));
  for(const [mode,run] of Object.entries({classic,tianjin})){
   const recipe=run.nextRecipe();
   assert.equal(recipe.batter,1);
   assert.ok(recipe.egg||recipe.sweet||recipe.chili);
   const hard=portions(recipe)>=5||recipe.egg>1||!!(recipe.sweet&&recipe.chili);
   assert.equal(hard,i>=3&&i%2===1);
   if(i===3)assert.ok(recipe.sweet&&recipe.chili&&!recipe.egg);
   if(i===5)assert.equal(recipe.egg,2);
   for(const prior of previous[mode])assert.notDeepEqual(recipe,prior);
   previous[mode]=[...previous[mode].slice(-1),recipe];
   const key=JSON.stringify(recipe);
   if(!seen[mode].has(key)){
    seen[mode].add(key);
    const g=new Game(()=>.5);
    g.switchMode(mode);
    g.newCustomer();
    const allowed=new Set(g.availableFoods.map(([id])=>id));
    assert.ok(Object.keys(recipe).every(id=>allowed.has(id)));
    g.target.recipe=recipe;
    cookOrder(g);
    assert.ok(g.serve(),mode+' '+key);
   }
   run.deliver(i%5!==0,true,12);
  }
 }
 assert.ok(seen.classic.size>=12&&seen.tianjin.size>=12);
 assert.notDeepEqual(seen.classic,seen.tianjin);
});

test('only correct tickets score. Full coating is optional and worth more than rushing an unfinished coat',()=>{
 const run=new RushRun('tianjin');
 assert.equal(run.deliver(true,false,18),100);
 assert.equal(run.deliver(true,true,12),172);
 assert.equal(run.deliver(true,false,6),144);
 assert.equal(run.deliver(false,true,5),0);
 assert.equal(run.score,416);
 assert.deepEqual([run.orders,run.correct,run.perfect,run.chain,run.bestChain],[4,3,1,0,3]);
 assert.equal(run.deliver(true,true,30),150);
 assert.deepEqual([run.score,run.chain,run.bestChain],[566,1,3]);
});

test('speed and chain awards are bounded and an invalid timer cannot corrupt the score',()=>{
 for(const [seconds,speed] of [[4,24],[6,24],[7,22],[7.0000000001,22],[7.1,20],[17,2],[17.1,0],[90,0],[NaN,0],[Infinity,0],[-1,0]]){
  const run=new RushRun('classic');
  assert.equal(run.deliver(true,false,seconds),100+speed);
 }
 const run=new RushRun('classic');
 const points=Array.from({length:10},()=>run.deliver(true,true,5));
 assert.deepEqual(points,[174,184,194,204,214,224,224,224,224,224]);
 assert.equal(run.score,points.reduce((sum,n)=>sum+n,0));
 assert.equal(run.perfect,10);
 assert.equal(run.bestChain,10);
});

test('the bilingual call follows a successful chain, stays short and falls silent on a miss',()=>{
 assert.equal(rushCall(1,true),'一摊，二翻，三开饭！');
 for(const zh of [true,false]){
  assert.equal(rushCall(0,zh),'');
  const lines=Array.from({length:24},(_,i)=>rushCall(i+1,zh));
  assert.ok(new Set(lines).size>=5);
  lines.forEach((line,i)=>{
   assert.ok(line.length>0&&line.length<=(zh?12:26));
   assert.equal(/\p{Script=Han}/u.test(line),zh);
   assert.notEqual(line,lines[i+1]);
  });
 }
});
