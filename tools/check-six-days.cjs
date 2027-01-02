const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {chromium,webkit}=require('playwright-core');
const {setup}=require('./check-gameplay.cjs');
const {inspectResults}=require('./check-results.cjs');

async function complete(browser,phone){
 const {Game}=await import('../dist/js/systems/game.hot.js');
 const {restoreProfile}=await import('../dist/js/systems/progress.js');
 const kit=await setup(browser,phone);
 const {page,size,circle,egg,flip,sauce,tap,deliver,drag,store,shot,click,sweep,flipCatch}=kit;
 const choices=phone?['catch','herbs','sunrise']:['eggs','snap','usual'];
 const read=async()=>restoreProfile(await store('progress'));
 const select=async selector=>phone?page.locator(selector).tap():page.locator(selector).click();
 const stage=async(day,i)=>{
  const before=await read(),preview=Game.openStall(before,()=>.25);
  preview.started=true;preview.newCustomer();
  const ticket=preview.target,r=ticket.recipe,tag='run-'+day+'-'+i;
  assert.equal(ticket.place,i-1);
  if(i===3&&day>=5){
   if(phone){
    const b=await page.locator('#portrait').boundingBox();
    await page.touchscreen.tap(b.x+632*b.width/720,b.y+161*b.height/1360);
   }else await tap([1150,207]);
   await page.waitForTimeout(145);await shot(tag+'-restock');
  }
  if(ticket.shot)await shot(tag+'-order');
  await circle((i+day)%2===0);
  if(r.egg)await egg(r.egg===2);
  if(r.scallion&&r.cilantro)await drag('scallion','cilantro');
  else for(const id of ['scallion','cilantro'])if(r[id])await tap(id);
  if(r.sesame)await tap('sesame');
  if(ticket.shot==='catch')await flipCatch(phone?1:-1);
  else await flip();
  if(r.sweet||r.chili)await sauce(r.sweet?'sweet':'chili',!!(r.sweet&&r.chili),false,true);
  if(r.crisp===2)await drag('crisp',[639,508],[684,506],[743,505]);
  else if(r.crisp)await tap('crisp');
  for(const id of ['youtiao','lettuce','pork','ham','chicken','sausage']){
   for(let n=0;n<(r[id]||0);n++)await tap(id);
  }
  if(ticket.shot)await shot(tag+'-before');
  if(ticket.shot==='usual')await sweep();
  else if(day===2&&i===1){await sweep();await kit.expectLabel(/一笔出餐/);}
  else await deliver();
  await page.waitForFunction(wallet=>JSON.parse(localStorage.getItem('jianbing-legend:progress')||'{}').wallet>wallet,before.wallet,{timeout:4800});
  const after=await read();
  assert.equal(after.recordStreak,(day-1)*(day+2)/2+i,tag+' streak');
  if(ticket.shot){
   assert.ok(after.album.shots.includes(ticket.shot));await shot(tag+'-paid');
  }
 };
 try{
  assert.equal(await store('progress'),null);
  for(let day=1;day<=6;day++){
   if(day%2===0){
    const choice=choices[day/2-1];
    await select('#route-choices [data-shot="'+choice+'"]');
    assert.equal((await read()).album.picks[day/2-1],choice);
   }else if(day>1)await click('special-'+(phone?'egg':'crisp'));
   await click('open-day');await size();
   for(let i=1;i<=day+1;i++)await stage(day,i);
   await page.locator('#day-receipt').waitFor();
   const p=await read(),last=JSON.parse(await store('last-day'));
   assert.equal(p.days,day+1);assert.equal(last.served,day+1);assert.equal(last.perfect,day+1);
   assert.deepEqual(p.album?.shots??[],choices.slice(0,Math.floor(day/2)));
   assert.equal(p.regulars.stamps,day);
   if(day===6&&!phone){
    assert.equal(p.album.firstPrints.filter(id=>id==='usual').length,1);
    assert.match(await page.locator('#day-receipt').innerText(),/抓拍.*老样子\s*\+¥3/);
   }
   await page.locator('#skip-night').waitFor({state:'hidden'});
   await inspectResults(page);
   await shot('run-'+day+'-summary');
   await click('route-open');await page.waitForTimeout(620);
   assert.equal(await page.locator('#route-counter').innerText(),'第 '+day+' 站 / 6');
   const count=(p.album?.shots.length??0)+'/6';
   assert.ok(await page.locator('#route-count').innerText().then(text=>text.includes(count)));
   await shot('run-'+day+'-story');
   if(!(day%2)){
    await click('route-show-print');
    assert.equal(await page.locator('#route-counter').innerText(),'抓拍成功');
    await page.waitForTimeout(650);await shot('run-'+day+'-print');
    await click('route-back');
   }
   if(day===6){
    assert.match(await page.locator('#route-note').innerText(),/睡醒了来/);
    await click('route-shutter');
    const download=page.waitForEvent('download');await click('route-save');
    const file=path.join(kit.output,kit.label+'-run-group.png');
    await (await download).saveAs(file);
    assert.equal(fs.readFileSync(file).readUInt32BE(16),1024);
   }
   await click('route-close');
   console.log('PASS',kit.label,'day',day,'¥'+p.wallet,p.recordStreak+' correct',p.album?.shots??[]);
  }
  await kit.load();await click('route-pocket');
  assert.equal((await read()).recordStreak,27);
  assert.match(await page.locator('#route-count').innerText(),/3\/6/);
  const pick=phone?'usual':'sunrise';
  const frame='#route-roll [data-frame="'+pick+'"]';
  await select(frame);await click('route-pick');await click('route-close');await kit.load();
  assert.equal((await read()).album.encore.shot,pick);
  await click('route-pocket');await select(frame);await shot('run-retake');
  await click('route-pick');assert.equal((await read()).album.encore,undefined);
  console.log('PASS',kit.label,'group photo, album reload, retake and cancel');
 }catch(e){
  await shot('run-failure');console.error((await kit.rows()).join(' '));throw e;
 }finally{await kit.close();}
}
module.exports=complete;
if(require.main===module)(async()=>{
 const browser=process.env.GAMEPLAY_BROWSER==='webkit'?await webkit.launch({headless:true}):await chromium.launch({channel:'chrome',headless:true});
 try{
  for(const phone of [true,false])if(!process.argv[2]||process.argv[2]===(phone?'phone':'wide'))await complete(browser,phone);
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
