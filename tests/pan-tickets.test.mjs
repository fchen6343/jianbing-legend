import test from 'node:test';
import assert from 'node:assert/strict';
import {Game} from '../dist/js/systems/game.hot.js';
import {freshProfile,restoreProfile} from '../dist/js/systems/progress.js';
import {panTicketView} from '../dist/js/ui.hot.js';
import {setLanguage} from '../dist/js/i18n.js';
import {spreadBatter,crackEgg,spreadEgg} from './helpers.mjs';

function open(count=3){
 const g=new Game(()=>.25,Object.assign(freshProfile(),{panCount:3}));
 g.started=true;
 const recipes=[{batter:1,egg:1,sweet:1},{batter:1,egg:2,chili:1},{batter:1,egg:1,scallion:1,crisp:1}];
 for(let i=0;i<count;i++){
  g.newCustomer();
  Object.assign(g.customers[i],{recipe:recipes[i],noCilantro:true,look:i});
 }
 return g;
}
function start(g){
 g.addFood('batter');spreadBatter(g.cooking);
 assert.equal(g.cooking.stage,'egg');
}
const guests=g=>panTicketView(g).map(t=>t.id);
test('C02 previews never double-book a customer and switching follows the three tickets',()=>{
 const g=open();
 assert.deepEqual(guests(g),[1,2,3]);
 assert.deepEqual(panTicketView(g).map(t=>t.preview),[false,true,true]);
 start(g);
 assert.ok(g.switchPan(1));start(g);
 assert.ok(g.switchPan(2));start(g);
 for(const n of [0,2,1,2,0,1]){
  assert.ok(g.switchPan(n));
  assert.deepEqual(guests(g),[1,2,3]);
  assert.equal(g.target.id,n+1);
  assert.equal(panTicketView(g).find(t=>t.selected).number,n+1);
  assert.ok(panTicketView(g).every(t=>!t.preview));
 }
 assert.ok(g.selectCustomer(1));
 assert.equal(g.activePan,0);
 assert.deepEqual(guests(g),[1,2,3]);
 assert.equal(g.selectCustomer(999),false);
});

test('C02 each pan tracks its own missing food, active egg, heat and dietary note in both languages',()=>{
 const g=open();
 start(g);crackEgg(g.cooking,g.inventory);spreadEgg(g.cooking);
 g.switchPan(1);start(g);
 g.switchPan(2);g.addFood('batter');
 const zh=panTicketView(g);
 assert.deepEqual(zh.map(t=>t.short),['翻面','鸡蛋 ×2','摊糊']);
 assert.equal(zh[1].need,'egg');
 assert.ok(zh[1].label.includes('不加香菜'));
 setLanguage('en');
 try{
  const en=panTicketView(g);
  assert.deepEqual(en.map(t=>t.short),['Flip','2 eggs','Spread']);
  assert.ok(en.every((t,i)=>t.name==='Pan '+(i+1)&&t.label.includes('No cilantro')&&!/\p{Script=Han}/u.test(t.label)));
  const p=g.pans[1];
  p.heat=p.scorchAt-7;
  const hot=panTicketView(g);
  assert.equal(hot[1].short,'Hot!');
  assert.equal(hot[1].need,'egg');
  assert.equal(hot[0].heat,false);
  assert.equal(hot[2].short,'Spread');
 }finally{setLanguage('zh');}
});

test('C02 walkouts leave the cooking pan intact until the player assigns a replacement',()=>{
 const g=open(2);
 start(g);const original=g.cooking;
 assert.ok(g.switchPan(1));start(g);
 g.customers[0].patience=.01;g.tick(.1);
 assert.equal(g.lost,1);
 assert.deepEqual(guests(g),[undefined,2,undefined]);
 assert.ok(panTicketView(g)[0].reroute);
 assert.equal(panTicketView(g)[0].state,'待改派');
 assert.ok(g.switchPan(0));
 assert.equal(g.cooking,original);
 assert.equal(g.cooking.stage,'egg');
 assert.equal(g.target,undefined);
 g.newCustomer();
 assert.ok(panTicketView(g)[0].reroute);
 assert.ok(g.selectCustomer(3));
 assert.equal(panTicketView(g)[0].reroute,false);
 assert.deepEqual(guests(g),[3,2,undefined]);
 assert.ok(g.switchPan(1));
 assert.deepEqual(guests(g),[3,2,undefined]);
});

test('C02 a legacy profile keeps one pan, spare pans wait and reordering empty previews stays distinct',()=>{
 const g=new Game(()=>.4,restoreProfile('{"version":1,"wallet":23,"days":3}'));
 assert.equal(g.panTickets().length,1);
 const h=open(1);
 assert.deepEqual(guests(h),[1,undefined,undefined]);
 assert.equal(panTicketView(h)[2].short,'等客');
 h.newCustomer();h.newCustomer();
 assert.ok(h.selectCustomer(3));
 assert.deepEqual(guests(h),[3,1,2]);
 assert.ok(h.switchPan(1));
 assert.equal(h.target.id,1);
 assert.equal(new Set(guests(h)).size,3);
});
