const assert=require('node:assert/strict');
const {chromium,webkit}=require('playwright-core');
const {setup}=require('./check-gameplay.cjs');
const fs=require('node:fs');
const path=require('node:path');
const proof=require('./check-controls.cjs');
const {inspectResults}=require('./check-results.cjs');
const roll=['eggs','catch','snap','herbs','usual','sunrise'];
const phases={eggs:2,catch:2,snap:4,herbs:4,usual:6,sunrise:6};
async function save(kit,file){
 await kit.page.evaluate(file=>{localStorage.clear();localStorage.setItem('jianbing-legend:progress',JSON.stringify(file));},file);
 await kit.load();
}
async function play(kit,shot,phone,english){
 const {click,drag,dragChecked,shot:pic,page,store,tap,size,egg,flip,flipCatch,circle,sauce,deliver}=kit;
 const p=phases[shot],seed={version:1,days:p,wallet:65,firstTraceSeen:true,story:{step:p-1,served:p===2?3:0,signature:'egg'}};
 const progress=async()=>JSON.parse(await store('progress'));
 await save(kit,seed);
 const pick=page.locator('[data-shot="'+shot+'"]');
 await pick.click();assert.equal(await pick.getAttribute('aria-pressed'),'true');
 const selected=await progress();assert.equal(selected.album.picks[p/2-1],shot);
 await kit.load();assert.equal(await pick.getAttribute('aria-pressed'),'true');
 const done=shot==='eggs'?1:p;
 selected.story.served=p===2?done===1?7:15:7;
 if(p!==2)selected.counter={day:p,origin:p,phase:p,extra:((1<<p)-1)&~7};
 await save(kit,selected);
 assert.ok(await pick.isHidden());
 await click('open-day');await size();await pic('route-'+shot+'-start');
 await circle();
 if(shot==='catch')await flipCatch(phone?1:-1);
 else{
  await egg(shot==='eggs'||shot==='sunrise');
  if(shot==='herbs')await drag('scallion','cilantro');
  else await tap('scallion');
  await flip();await sauce();
  if(shot==='snap')await drag('crisp',[636,503],[741,502]);
  else await dragChecked(['crisp',[602,550],[713,508],[767,493]],async i=>{
   if(i===0)await page.waitForTimeout(255);
   if(i===2)await pic('route-'+shot+'-carry');
  });
  await page.waitForTimeout(646);await pic('route-'+shot+'-laid');
 }
 if(shot==='usual'){
  await page.waitForTimeout(1700);await drag([640,573],...(phone?[[608,532],[535,342]]:[]),'guest');
 }else await deliver();
 await page.waitForFunction(s=>JSON.parse(localStorage.getItem('jianbing-legend:progress')).album.shots.includes(s),shot,{timeout:4500});
 const result=await progress();
 assert.deepEqual(result.album.shots,[shot]);assert.ok(result.wallet>seed.wallet+3);
 if(shot==='eggs'){await circle();await flip();await deliver();}
 await page.locator('#day-receipt').waitFor();
 await page.waitForTimeout(720);const balance=(await progress()).wallet;
 assert.match(await page.locator('#day-receipt').innerText(),english?/Photo.*\s*\+¥3/:/抓拍.*\s*\+¥3/);
 await inspectResults(page);
 await pic('route-'+shot+'-receipt');
 await proof(page,['#open-day','#route-open','#regular-open','#night-plan']);
 await click('route-open');await page.waitForTimeout(610);
 assert.match(await page.locator('#route-counter').innerText(),new RegExp('(?:Stop |第 )'+p+'(?: 站)? / 6'));
 assert.ok(await page.locator('#route-show-print').isVisible());
 if(p===6){
  await pic('route-group');
  const canvas=page.locator('#route-photo');
  const before=await canvas.evaluate(el=>el.toDataURL().slice(-3000));
  await click('route-shutter');await page.waitForTimeout(365);
  assert.notEqual(await canvas.evaluate(el=>el.toDataURL().slice(-3000)),before);
  await pic('route-another');
  const downloaded=page.waitForEvent('download');
  await click('route-save');
  const file=await downloaded;assert.match(file.suggestedFilename(),/^jianbing-06-group-1\.png$/);
  const filename=path.join(kit.output,kit.label+'-group-print.png');
  await file.saveAs(filename);
  const data=fs.readFileSync(filename);
  assert.equal(data.readUInt32BE(16),1024);assert.equal(data.readUInt32BE(20),598);
 }
 await click('route-show-print');await page.waitForTimeout(660);
 assert.ok(await page.locator('#route-photo').isVisible());await pic('route-print-'+shot);
 if(english)assert.doesNotMatch(await page.locator('#route-book').innerText(),/[\u4e00-\u9fff]/);
 await click('route-back');await click('route-close');
 assert.equal((await progress()).wallet,balance);
 console.log('PASS '+kit.label+' route '+shot+' saved + served + paid + printed');
}
async function inspectAlbum(page){
 const book=page.locator('#route-book');
 const ids=await book.locator('button:visible').evaluateAll(nodes=>nodes.map(n=>n.id?'#'+n.id:'[data-frame="'+n.dataset.frame+'"]'));
 await proof(page,ids);
 const roll=book.locator('#route-roll'),filed=await roll.locator('[data-printed=true] canvas:visible').count();
 assert.equal(await roll.locator('button').count(),6);
 assert.equal(await book.locator('#route-total').innerText(),filed+'/6');
 assert.ok(await book.getByRole('group',{name:new RegExp(filed+'/6')}).isVisible());
 assert.equal(await book.evaluate(el=>el.scrollWidth<=el.clientWidth+1&&el.scrollHeight<=el.clientHeight+1),true,JSON.stringify(page.viewportSize())+' album overflow');
}
async function layouts(kit,phone,english){
 const {page,shot,click,size,circle,egg,drag,tap,flip,sauce,deliver,store}=kit;
 const pins=page.locator('#tray-pins');
 await click('settings-open');
 await proof(page,['#tray-pins','#settings-close']);
 assert.match(await pins.innerText(),english?/Tray counts/:/料盘缺料标记/);
 assert.equal(await pins.getAttribute('aria-pressed'),'true');
 await click('tray-pins');await click('settings-close');
 assert.equal(await store('tray-pins'),'false');
 await kit.load();await click('settings-open');
 assert.equal(await pins.getAttribute('aria-pressed'),'false');
 await click('tray-pins');await click('settings-close');
 assert.equal(await store('tray-pins'),'true');
 await save(kit,{version:1,days:1,wallet:13,firstTraceSeen:true,recordStreak:1,carryStreak:1,story:{step:1,served:1,signature:'egg'}});
 await click('open-day');await size();
 await circle();await egg();await drag('scallion','cilantro');await flip();await sauce();await tap('crisp');await deliver();
 await page.locator('#day-receipt').waitFor();await page.locator('#skip-night').waitFor({state:'hidden'});
 const previous=await store('progress');
 const width=phone?390:1280,height=phone?844:720;
 const suffix=english?'en':'cn';
 const measures=[];
 for(const [w,h] of [[320,568],[390,844],[568,320],[844,390],[1280,720]]){
  await page.setViewportSize({width:w,height:h});await page.waitForTimeout(120);
  await shot('route-first-'+suffix+'-'+w);
  await proof(page,['#route-open','#open-day','#regular-open','[data-shot=catch]','[data-shot=eggs]','#night-plan','#ledger-open']);
  await inspectResults(page);
  const bounds=await page.evaluate(()=>[...document.querySelectorAll('#lobby button:not([hidden])')].filter(b=>b.offsetHeight).map(b=>[b.id||b.dataset.shot,Math.floor(b.getBoundingClientRect().bottom)]).filter(([id,y])=>y>visualViewport.offsetTop+visualViewport.height+1));
  if(bounds.length)measures.push([w,bounds]);
  await click('route-open');await page.waitForTimeout(650);
  await shot('route-story-'+suffix+'-'+w);
  await inspectAlbum(page);
  assert.ok(await page.locator('#route-next').isDisabled());
  assert.ok(await page.locator('#route-back').isDisabled());
  assert.ok(await page.locator('#route-book').evaluate(el=>el.scrollWidth<=el.clientWidth+1));
  if(english)assert.doesNotMatch(await page.locator('#route-book').innerText(),/[\u4e00-\u9fff]/);
  await page.locator('button[data-frame="eggs"]').click();
  assert.ok(await page.locator('#route-photo').isHidden());assert.ok(await page.locator('#route-pick').isVisible());
  await inspectAlbum(page);
  await click('route-close');
 }
 await page.setViewportSize({width,height});
 assert.equal(await store('progress'),previous);
 console.log('PASS '+suffix+' 5 viewports, chapter locks, no forced overlay, no side effects. Below fold '+JSON.stringify(measures));
}
async function run(browser,group='all'){
 for(const phone of [true,false]){
  const english=phone,kit=await setup(browser,phone,english?'en-US':'zh-CN');
  try{
   if(group==='all'||group==='ui')await layouts(kit,phone,english);
   if(group!=='ui')for(const s of roll.filter((s,i)=>i%2===Number(phone)))if(['all','photos',s].includes(group))await play(kit,s,phone,english);
  }catch(e){await kit.shot('route-failure');console.error((await kit.rows()).join(' '));throw e;}
  finally{await kit.close();}
 }
}
module.exports=run;
if(require.main===module)(async()=>{
 const browser=process.env.GAMEPLAY_BROWSER==='webkit'?await webkit.launch({headless:true}):await chromium.launch({channel:'chrome',headless:true});
 try{await run(browser,process.argv[2]);}finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
