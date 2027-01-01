import assert from 'node:assert/strict';
import test from 'node:test';
import {beatWav,beatStep} from '../dist/js/systems/audio.hot.js';

const tick=30/108;
const first=['pour','spread','egg','eggDrop','spread','flip','pour','brush','crisp','fold','bag','coin'];
const wavBytes=async steps=>Buffer.from(await (await beatWav(steps)).arrayBuffer());

test('the replay caption follows the swung score, then the refrain, without inventing extra moves',()=>{
 assert.equal(beatStep([],0),null);
 for(const t of [-1,NaN,Infinity,32*tick])assert.equal(beatStep(first,t),null);
 for(let i=0;i<12;i++)assert.equal(beatStep(first,i*2*tick+.01),first[i]);
 assert.equal(beatStep(first,tick*24),'hook');
 assert.equal(beatStep(first,tick*32-.01),'hook');
 const steps=['egg','brush',...Array(21).fill('fold'),'coin'];
 assert.equal(beatStep(steps,tick*1.05),'egg');
 assert.equal(beatStep(steps,tick*1.09),'brush');
 assert.equal(beatStep(steps,tick*23.2),'coin');
 const extended=['pour',...Array(298).fill('crisp'),'bag'];
 assert.equal(beatStep(extended,0),'pour');
 assert.equal(beatStep(extended,tick*23.5),'bag');
});
test('instrumental WAV decodes as 24 kHz mono PCM, with attack, ending and headroom',async()=>{
 const blob=await beatWav(first);
 assert.equal(blob.type,'audio/wav');
 const b=Buffer.from(await blob.arrayBuffer());
 assert.equal(b.toString('ascii',0,4),'RIFF');
 assert.equal(b.toString('ascii',8,16),'WAVEfmt ');
 assert.equal(b.toString('ascii',36,40),'data');
 assert.equal(b.readUInt32LE(4),b.length-8);
 assert.equal(b.readUInt32LE(40),b.length-44);
 assert.deepEqual([20,22,34].map(i=>b.readUInt16LE(i)),[1,1,16]);
 assert.equal(b.readUInt32LE(24),24000);assert.equal(b.readUInt32LE(28),48000);
 assert.equal(b.length,44+Math.round(32*tick*24000)*2);
 let peak=0,sums=[0,0,0,0];
 for(let i=44;i<b.length;i+=2){
  const value=Math.abs(b.readInt16LE(i));peak=Math.max(peak,value);
  sums[Math.floor((i-44)/(b.length-44)*4)]+=value;
 }
 assert.ok(peak>1000&&peak<=Math.ceil(32767*.84));
 assert.ok(sums.every(v=>v>300000));
});
test('WAV follows the action order, is deterministic and renders without opening a device',async()=>{
 const a=await wavBytes(first);
 assert.ok(a.equals(await wavBytes(first.slice())));
 assert.ok(!a.equals(await wavBytes(first.slice().reverse())));
 await assert.rejects(beatWav([]),/No actions/);
});
