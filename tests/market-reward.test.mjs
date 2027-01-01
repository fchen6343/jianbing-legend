import test from 'node:test';
import assert from 'node:assert/strict';
import {Sound} from '../dist/js/systems/audio.hot.js';

function fixture(){
 const sound=new Sound(),notes=[],samples=[];
 const ctx={
  currentTime:2,state:'running',sampleRate:48000,destination:{},
  createBuffer(channels,n,rate){
   const data=new Float32Array(n);
   const buffer={duration:n/rate,getChannelData:()=>data};
   samples.push(buffer);
   return buffer;
  },
  createGain(){
   return {gain:{setValueAtTime(value){this.value=value;}},connect(){},disconnect(){this.released=true;}};
  },
  createBufferSource(){
   const source={playbackRate:{},connect(out){this.out=out;return out;},disconnect(){this.released=true;},
    start(at){this.at=at;},stop(at=0){this.end=at;}};
   notes.push(source);
   return source;
  }
 };
 sound.ctx=ctx;
 return {sound,ctx,notes,samples};
}
const pitches=notes=>notes.map(n=>Math.round(74+12*Math.log2(n.playbackRate.value)));

test('finishing batter, eggs and sauce builds a one-two-three rim rhythm even without music or calls',()=>{
 const {sound,ctx,notes,samples}=fixture();
 sound.musicOn=false;sound.callsOn=false;
 for(const [step,expected] of [['batter',[74]],['egg',[78,81]],['sauce',[81,83,86]]]){
  const count=notes.length;
  sound.reward(step);sound.reward(step);
  const added=notes.slice(count);
  assert.deepEqual(pitches(added),expected);
  assert.equal(added[0].at,ctx.currentTime);
  for(const [i,n] of added.entries()){
   assert.ok(!i||n.at>added[i-1].at);
   assert.ok(n.at<n.end&&n.end-ctx.currentTime<.4);
   assert.ok(n.out.gain.value>0&&n.out.gain.value<.06);
   n.onended();
   assert.ok(n.released&&n.out.released);
  }
  ctx.currentTime+=.5;
 }
 assert.equal(samples.length,1);
 const data=samples[0].getChannelData(0);
 const peak=Math.max(...data.map(Math.abs));
 assert.ok(peak>.5&&peak<=1);
 assert.ok(data[0]===0&&Math.abs(data.at(-1))<.001);
});

test('service taps harmonize with the coin cue, grow at 3/5/10, and leave room for the caller',()=>{
 for(const [streak,count] of [[1,2],[3,3],[5,4],[10,5],[100,5]]){
  const {sound,ctx,notes}=fixture();
  sound.reward('serve',streak);
  assert.deepEqual(pitches(notes),[69,74,78,81,86].slice(0,count));
  const unmasked=notes.map(n=>n.out.gain.value);
  assert.ok(notes.every(n=>n.end-ctx.currentTime<.46));
  ctx.currentTime+=.5;
  sound.callout('趁热走！','zh');
  const first=notes.length;
  sound.reward('serve',streak);
  assert.equal(notes.length-first,count);
  assert.ok(notes.slice(first).every((n,i)=>n.out.gain.value<unmasked[i]));
  sound.hush();
  assert.ok(notes.every(n=>n.released&&n.out.released&&n.end===0));
 }
});

test('unavailable contexts are silent, and pausing or muting cancels queued taps and resets retrigger protection',()=>{
 new Sound().reward('egg');
 const {sound,ctx,notes}=fixture();
 ctx.state='suspended';sound.reward('egg');
 ctx.state='closed';sound.reward('egg');
 ctx.state='running';sound.muted=true;sound.reward('egg');
 assert.equal(notes.length,0);
 sound.muted=false;sound.reward('egg');sound.hush();
 assert.equal(notes.length,2);
 sound.reward('egg');sound.muted=true;
 assert.equal(notes.length,4);
 assert.ok(notes.every(n=>n.released&&n.out.released&&n.end===0));
});
