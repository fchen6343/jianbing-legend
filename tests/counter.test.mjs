import test from 'node:test';
import assert from 'node:assert/strict';
import {shownStock} from '../dist/js/render/counter.hot.js';
import {foods} from '../dist/js/systems/game.hot.js';
import {stationRect,ticketSpace,toolIds,toolRect} from '../dist/js/ui.hot.js';

test('liquid follows the stock change smoothly and a restock picks up at the current level',()=>{
 const pour={from:8,to:7,since:12,duration:.52};
 const values=[12,12.1,12.2,12.3,12.4,12.52,13].map(t=>shownStock(pour,t));
 assert.equal(values[0].count,8);
 assert.ok(values.slice(1,5).every((v,i)=>v.count<values[i].count&&v.count>7));
 assert.ok(values.some(v=>v.wave!==0));
 assert.deepEqual(values.at(-1),{count:7,wave:0});
 const refill={from:values[2].count,to:8,since:12.2,duration:.74};
 assert.equal(shownStock(refill,12.2).count,values[2].count);
 assert.ok(shownStock(refill,12.48).count>refill.from&&shownStock(refill,12.48).count<8);
 assert.deepEqual(shownStock(refill,14),{count:8,wave:0});
});

test('the complete order and tool rail leave every ingredient station clear',()=>{
 const blocks=[ticketSpace,...foods.map((_,i)=>stationRect(i)),...toolIds.map((_,i)=>toolRect(i))];
 for(let i=0;i<blocks.length;i++)for(const b of blocks.slice(i+1)){
  const a=blocks[i];
  assert.ok(a.x+a.w<=b.x||b.x+b.w<=a.x||a.y+a.h<=b.y||b.y+b.h<=a.y);
 }
 for(const r of blocks)assert.ok(r.x>=0&&r.y>=0&&r.x+r.w<=1280&&r.y+r.h<=720);
});
