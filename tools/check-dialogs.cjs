const assert=require('node:assert/strict');
const {chromium,webkit}=require('playwright-core');
const {setup}=require('./check-gameplay.cjs');
const checkControls=require('./check-controls.cjs');
const {inspectSizes}=require('./check-results.cjs');

const viewports=[[320,568],[390,844],[568,320],[844,390],[1280,720]];
async function inspect(kit,id,name){
 const {page}=kit;
 const sheet=page.locator('#'+id);
 await sheet.waitFor();
 await sheet.evaluate(async node=>{
  await Promise.allSettled(node.getAnimations({subtree:true}).map(a=>a.finished));
 });
 for(const [width,height] of viewports){
  await page.setViewportSize({width,height});
  await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
  const buttons=await sheet.locator('button:visible').evaluateAll(nodes=>nodes.map(b=>b.id?'#'+b.id:
   b.dataset.page?'[data-page="'+b.dataset.page+'"]:is(button)':'[data-mode="'+b.dataset.mode+'"]'));
  await checkControls(page,buttons);
  const errors=await sheet.evaluate(el=>{
   const clipped=Array.from(el.querySelectorAll('button,h2,p')).filter(node=>node.scrollWidth>node.clientWidth+2);
   const missingPortrait=Array.from(el.querySelectorAll('.neighbor-talk canvas')).filter(c=>!c.getContext('2d').getImageData(110,107,1,1).data[3]);
   const unreadable=Array.from(el.querySelectorAll('.answer-list button')).filter(b=>{
    const stripe=getComputedStyle(b,'::before');
    if(!b.offsetWidth||Number(stripe.opacity)<.8)return false;
    const luminance=s=>s.match(/[0-9.]+/g).slice(0,3).map(Number).map(v=>v/255)
     .map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4)
     .reduce((sum,v,i)=>sum+v*[.2126,.7152,.0722][i],0);
    const a=luminance(getComputedStyle(b).color),bg=luminance(stripe.backgroundColor);
    return (Math.max(a,bg)+.05)/(Math.min(a,bg)+.05)<4.5;
   });
   return [...clipped,...missingPortrait,...unreadable].map(node=>node.id||node.tagName);
  });
  assert.deepEqual(errors,[],name+' '+width+' text, contrast or guest');
  if(width===390||width===568||width===1280)await kit.shot('dialog-'+name+'-'+width);
 }
 await page.setViewportSize({width:390,height:844});
}
async function inspectLobby(kit,label){
 const {page,shot}=kit;
 for(const [width,height] of viewports){
  await page.setViewportSize({width,height});
  await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
  const buttons=await page.locator('#lobby button:visible,#first-pan:visible,#home-open:visible').evaluateAll(nodes=>nodes.map(b=>
   b.id?'#'+b.id:'[data-shot="'+b.dataset.shot+'"]'));
  if(width!==844)await shot(label+'-'+width);
  await checkControls(page,buttons);
 }
 await page.setViewportSize({width:390,height:844});
}
async function visit(browser,english){
 const kit=await setup(browser,true,english?'en-US':'zh-CN');
 const {page,load,click,store,shot}=kit;
 const lang=english?'en':'zh';
 const check=(id,name)=>inspect(kit,id,lang+'-'+name);
 try{
  await inspectLobby(kit,lang+'-first');
  await page.evaluate(()=>localStorage.setItem('jianbing-legend:progress',JSON.stringify({
   version:1,days:3,wallet:84,firstTraceSeen:true,story:{step:2,served:0,signature:'crisp'},
   album:{shots:['catch'],picks:['catch',null,null]},recordStreak:5
  })));
  await load();
  await inspectLobby(kit,lang+'-return');
  await click('settings-open');
  await check('settings-dialog','settings');
  const guide=await page.locator('#ring-guide').getAttribute('aria-pressed');
  await click('ring-guide');
  assert.notEqual(await page.locator('#ring-guide').getAttribute('aria-pressed'),guide);
  await click('ring-guide');await click('language');await click('language');await click('settings-close');
  await click('hub-open');
  await inspectLobby(kit,lang+'-hub');
  if(!english){
   await click('equipment-open');await shot('dialog-equipment');await click('equipment-close');
   await click('shop-open');await shot('dialog-decor');await click('shop-close');
  }
  await click('mode-open');await check('mode-dialog','mode');
  const mode=page.locator('button[data-mode=tianjin]');
  await mode.tap();
  assert.equal(await mode.getAttribute('aria-pressed'),'true');
  await page.locator('button[data-mode=classic]').tap();
  await click('mode-close');await click('open-day');await click('pause');
  const openingHits=await page.locator('.pause-actions').evaluate(el=>{
   const appear=el.getAnimations().filter(a=>a.animationName==='show-answers');
   for(const a of appear){a.pause();a.currentTime=0}
   const heights=[...el.querySelectorAll('button:not([hidden])')].map(b=>b.getBoundingClientRect().height);
   for(const a of appear)a.play();
   return heights;
  });
  assert.ok(openingHits.every(h=>h>=44),lang+' pause targets '+openingHits);
  await check('pause-menu','pause');
  await page.locator('#resume-service').focus();
  await page.keyboard.press('Shift+Tab');
  assert.equal(await page.evaluate(()=>document.activeElement.id),'end-day');
  await page.keyboard.press('Tab');
  assert.equal(await page.evaluate(()=>document.activeElement.id),'resume-service');
  await click('pause-settings');await click('settings-close');
  assert.ok(await page.locator('#pause-menu').isVisible());
  await click('resume-service');await click('pause');await click('end-day');
  await page.locator('#day-receipt').waitFor();
  if(await page.locator('#skip-night').isVisible())await click('skip-night');
  await click('night-plan');await check('journal','goal');
  await click('journal-close');
  await click('ledger-open');await shot('dialog-'+lang+'-ledger');await click('journal-close');
  await click('regular-open');await shot('dialog-'+lang+'-people');await click('journal-close');
  const p=JSON.parse(await store('progress'));
  assert.deepEqual(p.album.shots,['catch']);
  assert.equal(p.wallet,84);
  assert.equal(p.story.signature,'crisp');
  assert.equal(p.days,4);
  await click('home-open');await click('rush-start');await click('pause');await click('end-day');
  await page.locator('#day-receipt').waitFor();
  await inspectSizes(page,'rush',name=>shot(lang+'-'+name));
  await click('rush-start');await click('pause');await click('end-day');
  await page.locator('#day-receipt').waitFor();
  assert.deepEqual(JSON.parse(await store('progress')),p);
  await click('open-day');await page.locator('#pause').waitFor();
  await page.evaluate(saved=>{
   localStorage.clear();
   localStorage.setItem('jianbing-legend:progress',JSON.stringify({...saved,days:8,mode:'tianjin',recordStreak:27,
    festival:'autumn',tomorrow:{code:'spread',count:3},regulars:{lastStampDay:4,stamps:3,last:{li:{day:4,outcome:'ready',sweet:1,egg:1}}}}));
  },p);
  await load();await click('hub-open');
  await inspectLobby(kit,lang+'-earned');
  assert.ok(await page.locator('#night-plan').isVisible());
  await click('night-plan');await click('journal-close');
  console.log('PASS '+lang+' dialogs, 5 sizes, preferences, pause, rush retry, v1 album and long-term goals');
 }catch(e){await shot('dialog-failure-'+lang);throw e}
 finally{await kit.close()}
}
async function run(browser){
 for(const english of [false,true])await visit(browser,english);
}
module.exports=run;
if(require.main===module)(async()=>{
 const b=process.env.GAMEPLAY_BROWSER==='webkit'?await webkit.launch():await chromium.launch({channel:'chrome'});
 try{await run(b)}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

