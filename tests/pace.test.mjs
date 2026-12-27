import test from 'node:test';
import assert from 'node:assert/strict';
import {Pace,RushRecord} from '../dist/js/systems/pace.js';
import {RushRun} from '../dist/js/systems/rush.js';

test('first full order meets the first goal, then the next targets track actual rush awards',()=>{
 const run=new RushRun('classic'),pace=new Pace('classic');
 for(const [i,target] of [150,350,550,750,1000,1000,1250,1500].entries()){
  assert.deepEqual(pace.goal,{target,remaining:target-run.score,personal:false});
  run.deliver(true,true,5);
  assert.ok(pace.record(run.orders,run.score,(i+1)*5));
  assert.equal(pace.delta,null);
 }
});

test('splits compare the same ticket even with a miss, including a faster but less complete order',()=>{
 const first=new Pace('classic');
 first.record(1,170,8.21);first.record(2,170,20);first.record(3,330,32.9);
 const saved=first.finish(false);
 assert.ok(saved&&saved.length<100);
 const retry=new Pace('classic',330,saved);
 assert.equal(retry.best,330);assert.equal(retry.delta,null);
 retry.record(1,124,5.83);
 assert.deepEqual(retry.delta,{seconds:2.4,points:-46});
 retry.record(2,300,22.39);
 assert.deepEqual(retry.delta,{seconds:-2.4,points:130});
 assert.deepEqual(retry.goal,{target:332,remaining:32,personal:true});
 retry.record(3,300,32.9);
 assert.deepEqual(retry.delta,{seconds:0,points:-30});
 retry.record(4,470,40);
 assert.equal(retry.delta,null);
 assert.deepEqual(retry.goal,{target:550,remaining:80,personal:false});
 assert.ok(retry.finish(false));
});

test('chasing the same ticket uses the cumulative clock, preserves misses and never recycles the final time',()=>{
 for(const mode of ['classic','tianjin']){
  const first=new Pace(mode);
  assert.equal(first.firstMiss,0);
  assert.ok(first.record(1,168,8.25));
  assert.ok(first.record(2,168,15.2));
  assert.ok(first.record(3,338,23.2));
  assert.equal(first.firstMiss,2);
  const previous=first.finish(false),retry=new Pace(mode,338,previous);
  assert.deepEqual(retry.chase(0,0),{seconds:8.3,missed:false});
  assert.deepEqual(retry.chase(0,8.25-1e-12),{seconds:0,missed:false});
  assert.deepEqual(retry.chase(0,8.4),{seconds:-.1,missed:false});
  assert.ok(retry.record(1,174,5));
  assert.deepEqual(retry.chase(1,5),{seconds:10.2,missed:true});
  assert.ok(retry.record(2,358,10));
  assert.deepEqual(retry.chase(2,12),{seconds:11.2,missed:false});
  assert.ok(retry.record(3,552,15));
  assert.equal(retry.chase(3,15),null);
  assert.equal(retry.firstMiss,0);
  assert.equal(retry.finish(true),null);
 }
});

test('chasing ignores an invalid clock, a stale ticket index and a score without matching splits',()=>{
 const prior=new Pace('classic');
 prior.record(1,0,5);prior.record(2,174,10);prior.record(3,174,15);
 const raw=prior.finish(false),p=new Pace('classic',174,raw);
 assert.equal(prior.firstMiss,1);
 assert.deepEqual(p.chase(0,0),{seconds:5,missed:true});
 assert.ok(p.record(1,174,6));
 for(const dt of [-1,NaN,Infinity,5.9,90.01])assert.equal(p.chase(1,dt),null);
 for(const i of [0,2,NaN,1.1])assert.equal(p.chase(i,6),null);
 assert.deepEqual(p.chase(1,6),{seconds:4,missed:false});
 for(const invalid of [new Pace('classic',174),new Pace('classic',176,raw),new Pace('tianjin',174,raw)]){
  assert.equal(invalid.chase(0,0),null);
  assert.equal(invalid.firstMiss,0);
 }
});

test('older score-only saves can gain splits on a tie, never by overwriting a newer best or on early exit',()=>{
 const pace=new Pace('tianjin',174);
 pace.record(1,174,4);
 assert.equal(pace.delta,null);
 assert.deepEqual(pace.goal,{target:176,remaining:2,personal:true});
 assert.equal(pace.finish(true),null);
 assert.equal(pace.finish(false,300),null);
 const raw=pace.finish(false,174);
 assert.ok(raw);
 const next=new Pace('tianjin',174,raw);
 next.record(1,174,6);
 assert.deepEqual(next.delta,{seconds:-2,points:0});
 assert.equal(next.finish(false),null);
 assert.equal(next.finish(false,0),null);
 next.record(2,358,11);
 assert.equal(next.finish(true),null);
 assert.equal(next.finish(false,358),null);
 assert.ok(next.finish(false));
});

test('a full-length run in each menu survives a replay without a rounding drift or a false lead',()=>{
 for(const mode of ['classic','tianjin']){
  const run=new RushRun(mode),first=new Pace(mode),steps=[];
  let remaining=run.duration;
  while(remaining>4.05){
   remaining-=4.05;
   run.deliver(run.orders%7!==0,run.orders%4!==0,4.05);
   const row=[run.orders,run.score,run.duration-remaining];
   steps.push(row);
   assert.ok(first.record(...row));
  }
  assert.equal(run.orders,22);
  const retry=new Pace(mode,run.score,first.finish(false));
  for(const [order,score] of steps){
   assert.ok(retry.record(order,score,order*4.05));
   assert.deepEqual(retry.delta,{seconds:0,points:0});
  }
 }
});

test('stale, malformed and cross-menu splits cannot create a comparison or damage an existing score',()=>{
 const saved=splits=>JSON.stringify({v:1,mode:'classic',splits});
 for(const invalid of ['{',null,'[]','null','358',saved([]),saved([[50,174],[100,357]]),
   saved([[100,174],[50,358]]),saved([[50,174],[901,358]]),saved([[50,174],[100,'358']]),
   saved([[50,174],[],[100,358]]),saved([[50,174],[100,358,0]]),saved([[50,174],[100,358]])+' '.repeat(1024),
   saved([[0,174],[100,358]]),saved([[50,0],[100,358]]),saved([[50,174.5],[100,358]]),
   JSON.stringify({v:1,mode:'tianjin',splits:[[50,174],[100,358]]}),
   JSON.stringify({v:2,mode:'classic',splits:[[50,174],[100,358]]})]){
  const pace=new Pace('classic',358,invalid);
  assert.equal(pace.chase(0,0),null);
  pace.record(1,174,6);
  assert.equal(pace.delta,null);
  assert.equal(pace.best,358);
  assert.equal(pace.finish(false),null);
 }
});

test('misses and duplicate or invalid updates cannot invent records or manufacture a time advantage',()=>{
 for(const badBest of [-1,NaN,Infinity,10.5,Number.MAX_SAFE_INTEGER,'330']){
  assert.equal(new Pace('classic',badBest).best,0);
 }
 const pace=new Pace('classic');
 assert.equal(pace.finish(false),null);
 assert.equal(pace.record(1,0,5),true);
 assert.equal(pace.finish(false),null);
 for(const args of [[1,160,9],[3,160,12],[2,160,3],[2,174,90.01],[2,NaN,10],[2,999,10],[2,170,Infinity]]){
  assert.equal(pace.record(...args),false);
 }
 assert.equal(pace.record(2,150,89.99),true);
 const again=new Pace('classic',150,pace.finish(false));
 again.record(1,0,5);again.record(2,150,89.9);
 assert.deepEqual(again.delta,{seconds:.1,points:0});
});

function memoryScores(){
 const values=new Map();
 return {values,getItem:key=>values.get(key)??null,setItem:(key,value)=>values.set(key,value)};
}
test('failed best writes stay visible only as a session score and retry on a tie or lower score',()=>{
 for(const retry of [174,122]){
  const store=memoryScores(),write=store.setItem;
  const record=new RushRecord('classic',()=>store);
  const pace=new Pace('classic');
  pace.record(1,174,5.4);
  store.setItem=()=>{throw Error('full');};
  assert.equal(record.finish(174,pace),true);
  assert.equal(record.sessionOnly,true);
  assert.equal(record.best,174);assert.equal(store.values.size,0);
  store.setItem=write;
  assert.equal(record.finish(retry,new Pace('classic',174,record.trail)),false);
  assert.equal(record.sessionOnly,false);
  const saved=new RushRecord('classic',()=>store);
  assert.equal(saved.best,174);
  assert.deepEqual(JSON.parse(saved.trail).splits,[[54,174]]);
  assert.equal(new RushRecord('tianjin',()=>store).best,0);
 }
});
test('a failed split save retries without lowering a score from another tab',()=>{
 const store=memoryScores(),write=store.setItem;
 let blocked=true;
 store.setItem=(key,value)=>{
  if(blocked&&key.includes(':pace:'))throw Error('trail quota');
  write(key,value);
 };
 const record=new RushRecord('classic',()=>store),pace=new Pace('classic');
 pace.record(1,174,5.2);
 record.finish(174,pace);assert.ok(!record.sessionOnly);assert.equal(store.values.size,1);
 blocked=false;record.finish(100);
 assert.deepEqual(JSON.parse(store.getItem('jianbing-legend:pace:classic')).splits,[[52,174]]);
 const other=new RushRecord('classic',()=>store),later=new Pace('classic',174,other.trail);
 later.record(1,174,5);later.record(2,358,10);other.finish(358,later);
 assert.equal(record.finish(300,pace),false);
 assert.equal(record.best,358);assert.equal(record.trail,other.trail);
});
test('inaccessible storage does not erase, fabricate or overwrite another tab’s best',()=>{
 const storage=memoryScores();
 let blocked=true;
 const best=new RushRecord('classic',()=>{if(blocked)throw Error('denied');return storage;});
 assert.ok(!best.finish(0));assert.ok(!best.sessionOnly);
 assert.ok(best.finish(152));assert.ok(best.sessionOnly);
 storage.setItem('jianbing-legend:rush:classic','350');
 blocked=false;best.refresh();
 assert.equal(best.best,350);assert.ok(!best.sessionOnly);
 assert.ok(!best.finish(Infinity));assert.equal(best.best,350);
});
