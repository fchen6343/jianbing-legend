import test from 'node:test';
import assert from 'node:assert/strict';
import {Sound} from '../dist/js/systems/audio.js';

// Control the audio clock separately from render frames and complete notes
// as the browser would. Sources are retained here only for inspection.
class Param {
 value=0;
 setValueAtTime(v){this.value=v;}
 linearRampToValueAtTime(){}
 exponentialRampToValueAtTime(){}
 setTargetAtTime(){}
}
class AudioNode {
 gain=new Param();frequency=new Param();Q=new Param();playbackRate=new Param();
 disconnected=false;end=Infinity;
 connect(n){this.next=n;return n;}
 disconnect(){this.disconnected=true;}
 start(at=0){this.at=at;}
 stop(at=0){this.end=at;}
}
class Context {
 currentTime=0;sampleRate=44100;destination={};state='running';sources=[];samples=[];
 createGain(){return new AudioNode();}
 createBiquadFilter(){return new AudioNode();}
 createBufferSource(){const n=new AudioNode();this.sources.push(n);return n;}
 createOscillator(){return this.createBufferSource();}
 createBuffer(channels,length,rate){
  assert.equal(channels,1);
  const data=new Float32Array(length);
  const sample={duration:length/rate,getChannelData:()=>data};
  this.samples.push(sample);return sample;
 }
 advance(t){
  this.currentTime=t;
  for(const n of this.sources)if(n.end<=t)n.onended?.();
 }
}
function setup(){
 const s=new Sound(),ctx=new Context();s.ctx=ctx;
 return {s,ctx};
}
function performanceAt(streak,rush,duration,frames=[1/60]){
 const {s,ctx}=setup();
 for(let t=0,i=0;t<duration;t+=frames[i++%frames.length]){
  ctx.advance(t);s.tick(.016,false,false,false,undefined,streak,rush);
 }
 ctx.advance(duration);s.tick(.016,false,false,false,undefined,streak,rush);
 return {s,ctx};
}
function replaceGlobals(t,values){
 for(const [key,value] of Object.entries(values)){
  const original=Object.getOwnPropertyDescriptor(globalThis,key);
  Object.defineProperty(globalThis,key,{configurable:true,value});
  t.after(()=>{if(original)Object.defineProperty(globalThis,key,original);else delete globalThis[key];});
 }
}
class Line {constructor(text){this.text=text;}}
const bar=4*60/108;

test('the 24-bar tune stays in time under uneven rendering, breathes and loops with cached instruments',()=>{
 const length=bar*24;
 const {ctx}=performanceAt(0,false,length*2);
 const jitter=performanceAt(0,false,length*2,[.032,.101,.019,.077]).ctx;
 const events=c=>c.sources.map(n=>[n.at,n.buffer.duration,n.playbackRate.value,n.next.gain.value]);
 assert.deepEqual(events(jitter),events(ctx));
 const phrase=from=>ctx.sources.filter(n=>n.at>=from&&n.at<from+length);
 const first=phrase(0),repeat=phrase(length);
 assert.equal(first.length,repeat.length);
 first.forEach((n,i)=>{
  assert.ok(Math.abs(repeat[i].at-n.at-length)<1/ctx.sampleRate);
  assert.equal(repeat[i].buffer,n.buffer);assert.equal(repeat[i].playbackRate.value,n.playbackRate.value);
 });
 const leads=ctx.sources.filter(n=>n.buffer.duration>1&&n.at<length);
 const melodies=Array.from({length:24},(_,i)=>leads.filter(n=>Math.floor(n.at/bar)===i)
  .map(n=>Math.round(69+12*Math.log2(n.playbackRate.value))).join(','));
 assert.ok(new Set(melodies).size>=16);
 assert.equal(melodies[0],melodies[20]);assert.equal(melodies[7],'62');
 assert.ok(ctx.samples.length<=5);
 for(const sample of ctx.samples){
  const data=sample.getChannelData(0);
  assert.ok(data.every(Number.isFinite));
  assert.ok(data.some(v=>Math.abs(v)>.1));
  assert.ok(Math.abs(data[0])+Math.abs(data.at(-1))<.001);
 }
 ctx.advance(length*2+4);
 assert.ok(ctx.sources.every(n=>n.disconnected&&n.next.disconnected));
});

test('a sleeping audio context never queues an old shift or catches up with a burst',()=>{
 const {s,ctx}=setup();
 ctx.state='suspended';
 for(let i=0;i<60;i++)s.tick(.016,true);
 s.play('egg');s.motorActivity(true);assert.equal(ctx.sources.length,0);
 ctx.state='running';s.tick(.016,false);const count=ctx.sources.length;
 for(let i=0;i<60;i++)s.tick(.1,false);
 assert.equal(ctx.sources.length,count);
 ctx.advance(125);s.tick(125,false,false,false,undefined,10,true);
 assert.ok(ctx.sources.length-count<=6);
 assert.ok(ctx.sources.slice(count).every(n=>n.at>=125));
 ctx.advance(125.15);s.tick(.15,false);assert.ok(ctx.sources.length>count);
});

test('streaks and rush layer extra instruments without speeding up the hook',()=>{
 const takes=[[0,false],[3,false],[5,false],[10,false],[10,true]]
  .map(([streak,rush])=>performanceAt(streak,rush,bar*4-.2).ctx);
 for(let i=1;i<takes.length;i++){
  assert.ok(takes[i].sources.length>takes[i-1].sources.length);
  const lead=c=>c.sources.filter(n=>n.buffer.duration>1&&n.next.gain.value>.02).map(n=>n.at);
  assert.deepEqual(lead(takes[i]),lead(takes[0]));
 }
 assert.ok(performanceAt(0,true,bar*4-.2).ctx.sources.length>takes[1].sources.length);
 assert.equal(takes.at(-1).samples.length,5);
});

test('cooking impacts play immediately, only the quiet answer waits for a subdivision',()=>{
 const {s,ctx}=setup();
 for(const cue of ['egg','flip','crisp','bag','coin']){
  ctx.advance(ctx.currentTime+.34);s.tick(.016,false);
  const first=ctx.sources.length;
  s.play(cue);const added=ctx.sources.slice(first);
  assert.equal(added[0].at,ctx.currentTime,cue);
  const reply=added.at(-1);
  assert.ok(reply.at>ctx.currentTime&&reply.at-ctx.currentTime<.17,cue);
  assert.ok(reply.next.gain.value<.02,cue);
  s.play(cue);assert.equal(ctx.sources.length,first+added.length);
  s.musicOn=false;assert.ok(reply.disconnected);assert.ok(!added[0].disconnected);
  s.musicOn=true;
 }
});

test('hush clears music, queued calls, food, sizzle and motor without changing preferences',t=>{
 replaceGlobals(t,{speechSynthesis:undefined});
 const {s,ctx}=setup();
 s.tick(.016,true);s.motorActivity(true);s.play('crisp');s.callout('趁热来一张！','zh');
 assert.ok(ctx.sources.some(n=>n.at>.4));
 s.hush();s.hush();
 assert.ok(ctx.sources.every(n=>n.disconnected&&n.end===0));
 assert.ok(s.callsOn&&s.musicOn&&!s.muted);
 const first=ctx.sources.length;ctx.advance(90);s.tick(.016,false);
 assert.ok(ctx.sources.length>first&&ctx.sources.slice(first).every(n=>n.at>=90));
 s.muted=true;assert.ok(ctx.sources.every(n=>n.disconnected));
 const n=ctx.sources.length;s.tick(.016,true);s.play('coin');s.callout('Hot off the pan!','en');
 assert.equal(ctx.sources.length,n);
 s.muted=false;s.musicOn=false;s.tick(.016,false);assert.equal(ctx.sources.length,n);
 s.play('coin');assert.ok(ctx.sources.length>n);
 s.hush();assert.ok(!s.musicOn&&s.callsOn);
});

test('only matching local voices speak, with no queue and no late reply after cancellation',t=>{
 const said=[];let cancellations=0;
 const voices=[{lang:'zh-CN',localService:false},{lang:'en-US',localService:true},{lang:'zh-CN',localService:true}];
 replaceGlobals(t,{SpeechSynthesisUtterance:Line,speechSynthesis:{
  getVoices:()=>voices,speak:line=>said.push(line),cancel:()=>{cancellations++;}
 }});
 const {s,ctx}=setup();
 s.callout('趁热来一张！','zh');s.callout('不能叠音','zh');
 assert.equal(said.length,1);assert.equal(said[0].voice,voices[2]);
 assert.ok(said[0].pitch>1&&said[0].rate>1);
 s.speakReview('Too salty!','en-US');assert.equal(cancellations,1);
 assert.equal(said[1].voice,voices[1]);said[0].onerror();
 s.callout('Hot off the pan!','en');assert.equal(said.length,2);
 said[1].onend();s.callout('Hot off the pan!','en');
 assert.equal(said.length,3);s.callsOn=false;assert.equal(cancellations,2);
 said[2].onerror();assert.equal(ctx.sources.length,0);
 s.callout('No more calls','en');assert.equal(said.length,3);
 s.speakReview('Still a customer review','en');assert.equal(said.length,4);
 s.hush();assert.equal(cancellations,3);assert.ok(!s.callsOn);
});

test('missing or failed speech plays a single local hook even with backing music switched off',t=>{
 let utterance;const voices=[{lang:'zh-CN',localService:false}];
 replaceGlobals(t,{SpeechSynthesisUtterance:Line,speechSynthesis:{
  getVoices:()=>voices,speak:line=>{utterance=line;},cancel:()=>{}
 }});
 const {s,ctx}=setup();s.musicOn=false;
 s.callout('趁热来一张！','zh');s.callout('趁热来一张！','zh');
 assert.equal(utterance,undefined);assert.equal(ctx.sources.length,5);
 assert.ok(ctx.sources.every((n,i,a)=>!i||n.at>a[i-1].at));
 s.callsOn=false;assert.ok(ctx.sources.every(n=>n.disconnected));
 voices.push({lang:'zh-CN',localService:true});s.callsOn=true;s.callout('趁热来一张！','zh');
 utterance.onerror();utterance.onerror();assert.equal(ctx.sources.length,10);
 s.muted=true;assert.ok(ctx.sources.every(n=>n.disconnected));
});

test('a failed short opening call leaves the next gesture free to speak',t=>{
 const spoken=[];
 replaceGlobals(t,{SpeechSynthesisUtterance:Line,speechSynthesis:{
  getVoices:()=>[{lang:'zh-CN',localService:true}],speak:line=>spoken.push(line),cancel(){}
 }});
 const {s,ctx}=setup();
 s.callout('一摊！','zh',false);
 spoken[0].onerror();
 assert.equal(ctx.sources.length,0);
 ctx.advance(1.55);s.callout('二翻！','zh',false);
 assert.deepEqual(spoken.map(line=>line.text),['一摊！','二翻！']);
 spoken[1].onerror();
 assert.equal(ctx.sources.length,0);
 s.callout('三开饭！','zh');
 spoken[2].onerror();assert.equal(ctx.sources.length,5);
});

test('one replay click can await a suspended audio device, including the first context creation',async t=>{
 let release;
 class Sleeping extends Context {
  state='suspended';
  resume(){return new Promise(resolve=>{release=()=>{this.state='running';resolve();};});}
 }
 replaceGlobals(t,{AudioContext:Sleeping});
 const s=new Sound();
 let done=false;
 const pending=s.start().then(()=>{done=true;});
 assert.ok(s.ctx instanceof Sleeping);
 await Promise.resolve();assert.equal(done,false);
 release();await pending;
 assert.ok(s.replay(['pour','flip','coin'],'zh')>0);
 s.hush();assert.ok(s.ctx.sources.every(n=>n.disconnected));
});

test('audio initialization tolerates constructor errors and rejected resumes and can retry later',async t=>{
 replaceGlobals(t,{AudioContext:class {constructor(){throw new Error('blocked');}}});
 const s=new Sound();
 await s.start();assert.equal(s.ctx,null);
 const ctx=s.ctx=new Context();ctx.state='suspended';
 ctx.resume=()=>{throw new Error('not ready');};
 await s.start();assert.equal(s.replay(['pour'],'zh'),0);
 ctx.resume=()=>Promise.reject(new Error('denied'));
 await s.start();assert.equal(s.replay(['pour'],'zh'),0);
 ctx.resume=async()=>{ctx.state='running';};
 s.muted=true;await s.start();assert.equal(ctx.state,'suspended');
 s.muted=false;await s.start();assert.equal(ctx.state,'running');
 s.play('coin');assert.ok(ctx.sources.length>0);
});

test('speech and Web Audio are optional independent capabilities',t=>{
 replaceGlobals(t,{AudioContext:undefined,webkitAudioContext:undefined,speechSynthesis:undefined});
 const s=new Sound();
 s.start();s.play('coin');s.tick(.1,true);s.callout('趁热来一张！','zh');s.hush();
 assert.equal(s.ctx,null);
});
test('a denied speech service does not prevent music and food effects',t=>{
 replaceGlobals(t,{AudioContext:Context,speechSynthesis:{getVoices(){throw new Error('denied');}}});
 const s=new Sound();s.start();s.tick(.1,false);s.play('egg');
 assert.ok(s.ctx.sources.length>=4);s.hush();
});

test('spread and brush each give immediate, short and distinct tactile feedback',()=>{
 const {s,ctx}=setup();
 s.play('spread');s.play('brush');
 const [spread,brush,tail]=ctx.sources;
 assert.equal(spread.at,0);assert.equal(brush.at,0);assert.ok(tail.at>0);
 assert.notEqual(spread.next.frequency.value,brush.next.frequency.value);
 assert.ok(ctx.sources.every(n=>n.end<.2));
 ctx.advance(.3);assert.ok(ctx.sources.every(n=>n.disconnected));
});

test('an empty, muted or unavailable performance returns zero without scheduling anything',()=>{
 assert.equal(new Sound().replay(['spread'],'zh'),0);
 const {s,ctx}=setup();
 assert.equal(s.replay([],'zh'),0);
 s.muted=true;assert.equal(s.replay(['brush'],'en'),0);
 s.muted=false;ctx.state='suspended';assert.equal(s.replay(['flip'],'zh'),0);
 assert.equal(ctx.sources.length,0);
});

test('the four-bar performance preserves order and samples long shifts from first to last',()=>{
 const render=steps=>{
  const {s,ctx}=setup();s.musicOn=false;s.callsOn=false;
  const seconds=s.replay(Object.freeze(steps),'zh');
  assert.ok(Math.abs(seconds-4*bar)<1e-8);
  const beats=ctx.sources.filter(n=>n.buffer&&[.047,.034].includes(n.next.gain.value));
  assert.ok(beats.every((n,i)=>n.at<bar*3&&(!i||n.at>beats[i-1].at)));
  assert.ok(ctx.sources.every(n=>n.end<=seconds+.0001));
  ctx.advance(seconds+.1);assert.ok(ctx.sources.every(n=>n.disconnected));
  return beats.map(n=>[Math.round(1000*n.buffer.duration),Math.round(12*Math.log2(n.playbackRate.value))]);
 };
 const steps=['spread','egg','eggDrop','flip','sprinkle','brush','crisp','fold','bag','coin'];
 const signature=render(steps);
 assert.equal(signature.length,steps.length);
 assert.deepEqual(render([...steps].reverse()),[...signature].reverse());
 assert.deepEqual(render(['egg']),[signature[1]]);
 const full=render(['spread',...Array(298).fill('brush'),'coin']);
 assert.equal(full.length,24);assert.deepEqual(full[0],signature[0]);
 assert.deepEqual(full.at(-1),signature.at(-1));
 assert.ok(full.slice(1,-1).every(n=>String(n)===String(signature[5])));
});

test('foreground performance silences the backing track and calls the local refrain in the last bar',t=>{
 const spoken=[];let cancelled=0;
 replaceGlobals(t,{SpeechSynthesisUtterance:Line,speechSynthesis:{
  getVoices:()=>['zh-CN','en-US'].map(lang=>({lang,localService:true})),
  speak:line=>spoken.push(line),cancel:()=>{cancelled++;}
 }});
 const {s,ctx}=setup();
 s.tick(.016,true);s.motorActivity(true);const old=[...ctx.sources];
 const duration=s.replay(['egg','flip','crisp','bag','coin'],'zh-CN');
 assert.ok(old.every(n=>n.disconnected));
 const count=ctx.sources.length;
 ctx.advance(bar*3-.003);s.tick(.016,false);assert.equal(spoken.length,0);
 assert.equal(ctx.sources.length,count);
 s.musicOn=false;assert.ok(ctx.sources.some(n=>!n.disconnected));
 ctx.advance(bar*3+.002);assert.deepEqual(spoken.map(n=>n.text),['一摊，二翻，三开饭！']);
 ctx.advance(duration+.05);assert.equal(cancelled,1);
 assert.ok(ctx.sources.every(n=>n.disconnected));
 const start=ctx.currentTime;
 assert.equal(s.replay(['brush'],'en'),duration);
 ctx.advance(start+3*bar+.02);assert.equal(spoken.at(-1).text,'Spread, flip, dig in!');
 s.hush();assert.equal(cancelled,2);assert.ok(!s.musicOn&&s.callsOn);
});

test('stopping, muting, restarting and disabling calls cancel even late audio callbacks',t=>{
 const spoken=[];
 replaceGlobals(t,{SpeechSynthesisUtterance:Line,speechSynthesis:{
  getVoices:()=>[{lang:'zh-CN',localService:true}],speak:line=>spoken.push(line),cancel:()=>{}
 }});
 for(const mode of ['hush','mute','restart','calls']){
  const {s,ctx}=setup();s.musicOn=false;s.replay(['egg','coin'],'zh');
  const old=[...ctx.sources],pending=old.filter(n=>!n.buffer).map(n=>n.onended);
  assert.equal(pending.length,2);
  ctx.advance(1);
  if(mode==='hush')s.hush();
  if(mode==='mute')s.muted=true;
  if(mode==='calls')s.callsOn=false;
  if(mode==='restart'){s.replay(['bag'],'zh');s.hush();}
  if(mode!=='calls')assert.ok(old.every(n=>n.disconnected));
  ctx.advance(3*bar+.01);for(const callback of pending)callback();
  ctx.advance(12);
  assert.ok(ctx.sources.every(n=>n.disconnected));assert.equal(spoken.length,0);
 }
});

test('a performance without local speech gets one instrumental refrain and no lingering playback',t=>{
 replaceGlobals(t,{speechSynthesis:undefined});
 const {s,ctx}=setup();s.musicOn=false;
 const duration=s.replay(['spread','flip','coin'],'en');
 const n=ctx.sources.length;ctx.advance(3*bar+.008);
 assert.equal(ctx.sources.length,n+5);
 ctx.advance(duration+.001);assert.ok(ctx.sources.every(node=>node.disconnected));
 s.musicOn=true;s.tick(.016,false);assert.ok(ctx.sources.length>n+5);
});
