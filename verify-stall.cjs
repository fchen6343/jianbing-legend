const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true,args:['--no-sandbox']});
 try{
  const page=await browser.newPage({viewport:{width:960,height:540}});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(8000);
  await page.goto('http://127.0.0.1:8123/docs/');
  await page.locator('#loading').waitFor({state:'hidden'});
  await page.locator('#settings-open').click();await page.locator('#language').click();
  assert.equal(await page.locator('#settings-title').textContent(),'Settings');
  await page.locator('#language').click();await page.locator('#sound').click();await page.locator('#settings-close').click();
  await page.evaluate(()=>localStorage.setItem('jianbing-legend:progress',JSON.stringify({version:1,wallet:500,days:2,tutorial:true})));
  await page.reload();await page.locator('#loading').waitFor({state:'hidden'});
  await page.locator('#hub-open').click();await page.locator('#mode-open').click();
  await page.locator('#mode-options [data-mode=tianjin]').click();await page.locator('#mode-close').click();
  await page.locator('#shop-open').click();await page.locator('#shop-close').click();
  await page.locator('#equipment-open').click();await page.locator('#buy-pan').click();await page.locator('#buy-rotor').click();await page.locator('#flipper').click();await page.locator('#equipment-close').click();
  const profile=await page.evaluate(()=>JSON.parse(localStorage.getItem('jianbing-legend:progress')));
  assert.equal(profile.wallet,200);assert.equal(profile.panCount,2);assert.ok(profile.rotorOn&&profile.flipperOn);
  await page.locator('#open-day').click();await page.locator('#pans button').first().waitFor();
  assert.ok(!await page.locator('#mode-open').isVisible());assert.ok(!await page.locator('#shop-open').isVisible());
  await page.locator('[data-pan="1"]').click();assert.equal(await page.locator('[data-pan="1"]').getAttribute('aria-pressed'),'true');
  await page.locator('#pause').click();await page.locator('#pause-settings').click();await page.locator('#settings-close').click();await page.locator('#pause').click();
  await page.goto('http://127.0.0.1:8123/dist/');await page.locator('#loading').waitFor({state:'hidden'});await page.locator('#open-day').click();
  await page.evaluate(async()=>{const {Game}=await import('/dist/js/systems/game.js');const tick=Game.prototype.tick;Game.prototype.tick=function(dt){Game.prototype.tick=tick;this.time=.01;return tick.call(this,dt);};});
  await page.locator('#lobby-title').filter({hasText:'今日收摊'}).waitFor();await page.locator('#equipment-open').click();await page.locator('#equipment-close').click();
  await page.locator('#open-day').click();assert.ok(!await page.locator('#lobby').isVisible());
  assert.deepEqual(errors,[]);console.log('PASS: released shell, settings, mode, purchases, pan switching, pause, settlement and next day');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
