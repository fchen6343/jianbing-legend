import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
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

test('Pages starts with small HTML and deferred assets while offline remains self-contained',()=>{
 const html=fs.readFileSync('docs/index.html','utf8');
 const script=fs.readFileSync('docs/game.js','utf8');
 const offline=fs.readFileSync('play.html','utf8');
 assert.match(html,/id="language"/);
 assert.match(html,/<script defer src="\.\/game\.js\?v=[0-9a-f]+"/);
 assert.ok(Buffer.byteLength(html)<8000);
 assert.doesNotMatch(html,/data:image/);
 assert.doesNotMatch(script,/^import .+from /m);
 const assets=Array.from(script.matchAll(/"\.\/assets\/([^"]+\.webp)"/g),m=>m[1]);
 assert.equal(assets.length,5);
 for(const name of assets)assert.equal(fs.readFileSync('docs/assets/'+name).toString('ascii',8,12),'WEBP');
 const images=Array.from(offline.matchAll(/data:image\/webp;base64,([A-Za-z0-9+/=]+)/g));
 assert.equal(images.length,5);
 assert.ok(Buffer.byteLength(offline)<1_250_000);
 assert.doesNotMatch(offline,/<script[^>]+src=/);
 assert.ok(fs.existsSync('docs/.nojekyll'));
});
