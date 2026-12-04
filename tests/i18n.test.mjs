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

test('Pages bundles every image in one offline-capable download under 1 MB',()=>{
 const html=fs.readFileSync('docs/index.html','utf8');
 assert.equal(html,fs.readFileSync('play.html','utf8'));
 assert.match(html,/id="language"/);
 assert.match(html,/id="loading"/);
 assert.doesNotMatch(html,/<script[^>]+src=/);
 const images=Array.from(html.matchAll(/data:image\/webp;base64,([A-Za-z0-9+/=]+)/g));
 assert.equal(images.length,5);
 for(const [,data] of images)assert.equal(Buffer.from(data,'base64').toString('ascii',8,12),'WEBP');
 assert.ok(Buffer.byteLength(html)<1_000_000);
 assert.ok(fs.existsSync('docs/.nojekyll'));
});

test('first paint waits until all five startup images decode',async()=>{
 const markup=fs.readFileSync('docs/index.html','utf8');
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
 decode[4]();
 await flush();
 assert.equal(frames.length,1);
});
