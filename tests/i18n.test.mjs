import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {runInNewContext} from 'node:vm';
import {t,setLanguage,foodLabel,getLanguage} from '../dist/js/i18n.js';
import {Game,foods,recipeText} from '../dist/js/systems/game.js';

test('switching language translates active messages, all ingredients and a full double-egg order',()=>{
 const game=new Game(()=>.2);game.newCustomer();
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

test('Pages streams one small bundle with every image and an exact download size',()=>{
 const html=fs.readFileSync('docs/index.html','utf8');
 const [,filename,size]=html.match(/loadGame\("\.\/(start-[a-f0-9]+\.js)",(\d+)\)/);
 const bundle=fs.readFileSync('docs/'+filename,'utf8');
 assert.equal(Buffer.byteLength(bundle),Number(size));
 assert.ok(Buffer.byteLength(bundle)<750_000);
 assert.ok(Buffer.byteLength(html)<10_000);
 assert.match(html,/<progress id="loading-progress"/);
 assert.doesNotMatch(html,/data:image/);
 const offline=fs.readFileSync('play.html','utf8');
 assert.ok(offline.includes(bundle));
 const images=Array.from(bundle.matchAll(/data:image\/webp;base64,([A-Za-z0-9+/=]+)/g));
 assert.equal(images.length,5);
 for(const [,data] of images)assert.equal(Buffer.from(data,'base64').toString('ascii',8,12),'WEBP');
 assert.ok(fs.existsSync('docs/.nojekyll'));
});

test('loading progress follows bytes and only boots after the last chunk',async()=>{
 const html=fs.readFileSync('docs/index.html','utf8');
 const code=html.match(/<script>([\s\S]*?)<\/script>/)[1];
 const source='console.log("摊位");';
 const bytes=new TextEncoder().encode(source),split=14;
 const samples=[],scripts=[];
 let read=0;
 const progress={set value(v){samples.push(v);}};
 const labels=new Map([['#loading-progress',progress],['#loading-percent',{}],['#loading-status',{}]]);
 const document={querySelector:id=>labels.get(id),createElement:()=>({}),head:{append:s=>scripts.push(s.textContent)}};
 const response={ok:true,body:{getReader:()=>({async read(){
  if(read++===0)return {value:bytes.slice(0,split)};
  assert.equal(scripts.length,0);
  if(read===2)return {value:bytes.slice(split)};
  return {done:true};
 }})}};
 const codeForTest=code.replace(/loadGame\("\.\/start-[a-f0-9]+\.js",\d+\);\s*$/,`loadGame("./test.js",${bytes.length});`);
 await runInNewContext(codeForTest,{document,fetch:async()=>response,TextDecoder});
 assert.deepEqual(samples,[Math.floor(90*split/bytes.length),90]);
 assert.deepEqual(scripts,[source]);
});
test('first paint waits until all five startup images decode',async()=>{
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
 assert.equal(decode.length,5);
 for(const resolve of decode.slice(0,4))resolve();
 await flush();
 assert.equal(frames.length,0);
 assert.equal(elements.get('#loading').hidden,false);
 assert.equal(elements.get('#loading-progress').value,98);
 decode[4]();
 await flush();
 assert.equal(frames.length,1);
 assert.equal(elements.get('#loading-progress').value,100);
});
