import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {runInNewContext} from 'node:vm';
import {t,setLanguage,foodLabel,getLanguage} from '../dist/js/i18n.js';
import {Game,foods,recipeText} from '../dist/js/systems/game.hot.js';

test('switching language translates active messages, all ingredients and a full double-egg order',()=>{
 const game=new Game(()=>.2);game.newCustomer();
 game.target.recipe={batter:1,egg:2,scallion:1,sweet:1,crisp:1};
 const message=game.message;
 setLanguage('en');
 try{
  assert.equal(getLanguage(),'en');
  assert.equal(t('真香！收到 ¥18，满意度 95'),'Delicious! Earned ¥18 · Rating 95');
  assert.equal(t('¥ 18   ·   120 秒   ·   满意 95'),'¥ 18 · 120s · Rating 95');
  for(const [id,label] of foods){
   assert.doesNotMatch(foodLabel(id),/\p{Script=Han}/u);
   assert.equal(t(label+'，加好了'),foodLabel(id)+' added');
   assert.equal(t(label+' 8'),foodLabel(id)+' 8');
  }
  assert.doesNotMatch(t(game.message),/\p{Script=Han}/u);
  assert.match(recipeText(game.target),/Egg ×2/);
  assert.doesNotMatch(recipeText(game.target),/\p{Script=Han}/u);
  setLanguage('zh');
  assert.equal(t(message),message);
  assert.match(recipeText(game.target),/鸡蛋 ×2/);
  assert.equal(game.message,message);
 }finally{setLanguage('zh');}
});

const shell=fs.readFileSync('docs/index.html','utf8');
const manifest=JSON.parse(shell.match(/loadGame\((\{[^;]+\})\);<\/script>/)[1]);
test('Pages reuses the artwork independently of code and the offline version includes the same images',()=>{
 const source=fs.readFileSync('docs/'+manifest.code);
 const atlas=fs.readFileSync('docs/'+manifest.art);
 assert.equal(source.length,manifest.codeSize);
 assert.equal(atlas.length,manifest.images.reduce((sum,n)=>sum+n,0));
 assert.ok(atlas.length<400_000);
 assert.ok(Buffer.byteLength(shell)<11_000);
 const offline=fs.readFileSync('play.html','utf8');
 const images=Array.from(offline.matchAll(/data:image\/webp;base64,([A-Za-z0-9+/=]+)/g),m=>Buffer.from(m[1],'base64'));
 assert.equal(manifest.images.length,7);
 assert.equal(manifest.extras.length,1);
 assert.equal(images.length,manifest.images.length+manifest.extras.length);
 assert.deepEqual(Buffer.concat(images.slice(0,manifest.images.length)),atlas);
 const plate=manifest.extras[0];
 assert.match(plate,/^\.\/plate-[0-9a-f]{12}\.webp$/);
 assert.ok(source.includes(plate));
 assert.deepEqual(images.at(-1),fs.readFileSync('docs/'+plate));
 assert.deepEqual(images.at(-1),fs.readFileSync('dist/assets/clay-plate.webp'));
 assert.ok(fs.existsSync('docs/.nojekyll'));
});

test('both downloads start together and boot only after all verified bytes arrive',async()=>{
 const loader=fs.readFileSync('tools/load-game.js','utf8');
 const source='console.log("摊位");',bytes=new TextEncoder().encode(source);
 for(const truncated of [false,true]){
  const samples=[],scripts=[],calls=[];
  const status={},progress={set value(v){samples.push(v);}};
  const labels=new Map([['#loading-progress',progress],['#loading-percent',{}],['#loading-status',status]]);
  const document={querySelector:id=>labels.get(id),createElement:()=>({}),head:{append:s=>scripts.push(s)}};
  let resume;
  const gate=new Promise(resolve=>{resume=resolve;});
  const fetch=async url=>{
   calls.push(url);
   if(url==='art')await gate;
   return new Response(url==='code'?bytes:new Uint8Array(truncated?3:4));
  };
  const task=runInNewContext(loader+`loadGame({code:'code',art:'art',codeSize:${bytes.length},images:[2,2]})`,{document,fetch,TextDecoder,URL,Blob});
  await new Promise(setImmediate);
  assert.deepEqual(calls,['code','art']);assert.equal(scripts.length,0);
  resume();await task;
  if(truncated){assert.equal(scripts.length,0);assert.match(status.textContent,/失败/);continue;}
  assert.equal(samples.at(-1),90);
  assert.equal(scripts[0].textContent,source);
  assert.equal(scripts[0].stallArt.length,2);
  for(const url of scripts[0].stallArt)URL.revokeObjectURL(url);
 }
});
test('first paint waits until all seven startup images decode',async()=>{
 const markup=fs.readFileSync('play.html','utf8');
 const code=markup.match(/<script>([\s\S]*?)<\/script>/)[1];
 const elements=new Map(),decode=[],frames=[];
 const noop=()=>{};
 const document={title:'Jianbing Legend',documentElement:{},addEventListener:noop,querySelector(id){
  if(!elements.has(id))elements.set(id,{hidden:false,textContent:'',getContext:()=>({}),getAttribute:()=>'',setAttribute:noop,addEventListener:noop});
  return elements.get(id);
 }};
 const flush=()=>new Promise(setImmediate);
 runInNewContext(code,{document,performance:{now:()=>0},Image:class{decode(){return new Promise(resolve=>decode.push(resolve));}},localStorage:{getItem:()=>null},requestAnimationFrame:cb=>frames.push(cb)});
 assert.equal(decode.length,7);
 for(const resolve of decode.slice(0,-1))resolve();
 await flush();
 assert.equal(frames.length,0);
 assert.equal(elements.get('#loading').hidden,false);
 assert.equal(elements.get('#loading-progress').value,90+Math.round(10*(decode.length-1)/decode.length));
 decode.at(-1)();
 await flush();
 assert.equal(frames.length,1);
 assert.equal(elements.get('#loading-progress').value,100);
});
