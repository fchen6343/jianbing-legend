import test from 'node:test';
import assert from 'node:assert/strict';
import {Game,cookTimes} from '../dist/js/systems/game.hot.js';
import {freshProfile} from '../dist/js/systems/progress.js';
import {nextAction,onFold,toolEnabled} from '../dist/js/ui.hot.js';
import {completeFold,spreadBatter} from './helpers.mjs';

function wrap(g=new Game(()=>.4,freshProfile())){
 g.started=true;g.newCustomer();
 g.target.recipe={batter:1};
 const p=g.cooking;
 g.addFood('batter');spreadBatter(p);p.heat=.4;assert.ok(p.flip(0));
 completeFold(p);
 return {g,p,press:{pan:p,guest:g.target.id}};
}
test('the folded package can be lifted by either end but never by a tool or the ticket',()=>{
 for(const x of [533,640,748])for(const y of [448,503,557])assert.ok(onFold({x,y}));
 for(const [x,y] of [[640,361],[640,658],[464,501],[756,611],[640,NaN],[Infinity,520]])
  assert.equal(onFold({x,y}),false);
});
test('pressure helps the last browning only, never advances the rest of the kitchen',()=>{
 const a=wrap(),b=wrap(),{g,p,press}=a;
 assert.ok(g.canPressFold);assert.ok(g.canCarryFold);
 assert.equal(p.secondsUntilReady(),3.6);assert.ok(Math.abs(p.secondsUntilReady(true)-1.2)<1e-7);
 assert.match(nextAction(g).detail,/按住饼身/);
 assert.match(nextAction(g,null,true).key,/自动递出/);
 for(let i=0;i<10;i++){g.tick(.1,press);b.g.tick(.1);}
 assert.ok(Math.abs(p.heat-3.4)<1e-7);assert.ok(Math.abs(b.p.heat-1.4)<1e-7);
 assert.equal(g.time,b.g.time);assert.equal(g.target.patience,b.g.target.patience);
 assert.equal(p.foldTime,b.p.foldTime);
 assert.equal(g.money,0);assert.equal(g.catches,0);assert.equal(g.swept,0);
 p.heat=cookTimes.ready-.15;g.tick(.1,press);assert.equal(p.heat,cookTimes.ready);
 assert.ok(!g.canPressFold);assert.ok(g.canCarryFold);
 assert.match(nextAction(g).detail,/拖给客人/);
 g.tick(.1,press);assert.equal(p.heat,cookTimes.ready+.1);assert.equal(p.secondsUntilReady(true),0);
 p.heat=p.scorchAt;g.tick(.1,press);assert.equal(p.heat,p.scorchAt+.1);
});
test('losing contact resumes normal heating and changing tickets cancels the pressure',()=>{
 const {g,p,press}=wrap();
 g.tick(.1,press);const first=p.heat;
 g.tick(.1);assert.equal(p.heat,first+.1);
 g.paused=true;g.tick(.1,press);assert.equal(p.heat,first+.1);
 g.paused=false;g.newCustomer();g.customers.at(-1).recipe={batter:1};
 g.selectCustomer(g.customers.at(-1).id);
 assert.ok(g.canPressFold);
 const before=p.heat;g.tick(.1,press);assert.equal(p.heat,before+.1);
 g.ended=true;assert.ok(!g.canCarryFold);g.tick(.1,press);assert.equal(p.heat,before+.1);
});
test('a second pan cannot use another wrap or invite the player to cook against a reserved ticket',()=>{
 const profile=freshProfile();profile.panCount=2;
 const {g,p,press}=wrap(new Game(()=>.25,profile));
 assert.ok(g.switchPan(1));assert.equal(g.target,undefined);
 assert.match(nextAction(g).detail,/点客人/);assert.ok(!g.canCarryFold);
 const before=p.heat;
 g.tick(.1,press);assert.equal(p.heat,before+.1);
 assert.ok(g.selectCustomer(press.guest));assert.equal(g.cooking,p);
 assert.ok(g.canCarryFold);
});
test('missing or extra fillings, an open fold and a packed bag cannot use the new shortcut',()=>{
 const {g,p,press}=wrap();
 g.target.recipe.crisp=1;assert.ok(!g.canCarryFold);
 const before=p.heat;g.tick(.1,press);assert.equal(p.heat,before+.1);
 assert.match(nextAction(g).detail,/展开补上/);
 g.addFood('crisp');assert.equal(p.stage,'flipped');assert.ok(!g.canCarryFold);
 completeFold(p);assert.ok(g.canCarryFold);
 delete g.target.recipe.crisp;assert.ok(!g.canCarryFold);
 g.target.recipe.crisp=1;p.tick(4);assert.ok(p.bag());assert.ok(!g.canCarryFold);
});
test('rush gets the direct drag but no faster clock, heat, or early pack. Practice remains guided',()=>{
 for(const mode of ['classic','tianjin']){
  const {g,p,press}=wrap(Game.rushHour(mode));
  assert.ok(g.canCarryFold);assert.ok(!g.canPressFold);
  const before=g.time;g.tick(.1,press);assert.equal(p.heat,.5);assert.equal(g.time,before-.1);
  assert.equal(toolEnabled(g,'bag'),false);
  assert.doesNotMatch(nextAction(g).detail,/按住饼身/);assert.equal(g.rush.score,0);
 }
 const {g,p,press}=wrap(new Game(()=>.25,freshProfile(),true));
 assert.ok(!g.canCarryFold);assert.ok(!g.canPressFold);
 g.tick(.1,press);assert.equal(p.heat,.5);
});
