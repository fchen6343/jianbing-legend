// Run with playwright-core and Chrome against a localhost server at the repo root.
// Only the portal mock is used. No network ad requests or production data.
const assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process');
const origin='http://127.0.0.1:8123';
const line=([x,y],[a,b],n)=>Array.from({length:n+1},(_,i)=>[x+(a-x)*i/n,y+(b-y)*i/n]);
const ring=(w,h,n)=>Array.from({length:n+1},(_,i)=>[640+w*Math.cos(i/n*Math.PI*2),502+h*Math.sin(i/n*Math.PI*2)]);
async function cook(browser,phone,auto=false){
 const viewport=phone?{width:390,height:844}:{width:960,height:540};
 const page=await browser.newPage({locale:'zh-CN',viewport,hasTouch:phone,isMobile:phone});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(8000);
 try{
  let scripts=0,atlases=0;
  if(phone)await page.route('**/docs/*',route=>{
   const url=route.request().url();
   if(url.endsWith('.js')&&++scripts<3)return route.abort('connectionreset');
   if(url.endsWith('.bin'))atlases++;
   return route.continue();
  });
  await page.goto(origin+'/docs/');await page.locator('#loading').waitFor({state:'hidden'});
  if(phone){
   assert.deepEqual([scripts,atlases],[3,1]);
   console.log('PASS: two network failures recovered with a single art transfer');
   await page.unroute('**/docs/*');
  }
  if(auto){
   await page.evaluate(()=>localStorage.setItem('jianbing-legend:progress',JSON.stringify({version:1,days:1,wallet:120})));
   await page.reload();await page.locator('#loading').waitFor({state:'hidden'});
   await page.locator('#hub-open').click();await page.locator('#equipment-open').click();
   await page.locator('#buy-rotor').click();
   await page.locator('#rotor-switch').click();await page.locator('#rotor-switch').click();
   await page.locator('#equipment-close').click();await page.locator('#open-day').click();
  }else await page.locator('#learn').click();
  const surface=page.locator(phone?'#portrait':'#game');
  await surface.waitFor();const box=await surface.boundingBox();
  function point([x,y]){
   if(phone){
    if(y<327){x=(x-280)*.72;y=82+(y-102)*.72;}
    else if(y>=630){x=72+144*Math.floor((x-369)/111);y=794;}
    else if(x<364){
     [x,y]=x<174?[97,911]:y>578?[622,1035]:y>465?[272,911]:[447,911];
    }else{x=(x-364)*720/552;y=416+(y-376)*328/251;}
   }
   return {x:box.x+x*box.width/(phone?720:1280),y:box.y+y*box.height/(phone?1360:720)};
  }
  const pointer=phone?page.touchscreen:page.mouse;
  async function tap(pos){
   const {x,y}=point(pos);
   if(phone)await pointer.tap(x,y);else await pointer.click(x,y);
   await page.waitForTimeout(65);
  }
  const session=phone?await page.context().newCDPSession(page):null;
  const touch=(type,touchPoints)=>session.send('Input.dispatchTouchEvent',{type,touchPoints});
  async function drag(path){
   for(const [i,pos] of path.entries()){
    const p=point(pos);
    if(phone)await touch(i?'touchMove':'touchStart',[p]);
    else{await pointer.move(p.x,p.y);if(!i)await pointer.down();}
   }
   if(phone)await touch('touchEnd',[]);else await pointer.up();
   await page.waitForTimeout(65);
  }
  if(phone){
   await page.touchscreen.tap(box.x+box.width*630/720,box.y+box.height*365/1360);
   await page.locator('#pause').click();await page.locator('#end-day').waitFor();
   assert.ok((await page.locator('#end-day').boundingBox()).height>=44);
   await page.locator('#resume-service').click();
  }
  // The order is cooked exclusively via player controls, including the final handoff.
  await tap([94,393]);const poured=Date.now();
  if(auto){
   await page.waitForTimeout(1350);await page.locator('#pause').click();
   await page.waitForTimeout(350);await page.locator('#resume-service').click();
   await page.waitForTimeout(3600);
  }else await drag(ring(138,61,36));
  await tap([280,518]);
  await drag(line([640,502],[701,502],6));await page.waitForTimeout(520);
  await drag([...line([640,502],[785,502],12),...ring(145,63,40),
              ...line([785,502],[713,502],6),...ring(73,32,24),...line([713,502],[640,502],6)]);
  await tap([529,655]);await tap([222,411]);
  if(phone){
   for(let i=0;i<7;i++)await drag(line([500,500],[780,500],12));
  }else await drag(line([535,476],[615,476],7));
  await tap([280,606]);await page.waitForTimeout(Math.max(100,5100-(Date.now()-poured)));
  await drag(line([640,574],[640,461],10));await page.waitForTimeout(430);
  await tap([751,655]);await tap([445,208]);
  const save=await page.evaluate(()=>JSON.parse(localStorage.getItem('jianbing-legend:progress')));
  assert.ok(save,'No order was served. Errors: '+JSON.stringify(errors));
  if(auto){
   assert.ok(save.rotorOwned&&save.rotorOn);
   assert.equal(save.wallet,42,'120 minus 90 plus a 12-yuan order');
   await page.evaluate(()=>localStorage.setItem('jianbing-legend:progress','corrupt'));
   await page.reload();await page.locator('#loading').waitFor({state:'hidden'});
   assert.match(await page.locator('#save-status').innerText(),/备份/);
   assert.match(await page.locator('#lobby-day').innerText(),/¥42/);
   await page.locator('#open-day').click();await page.locator('#pause').click();
   await page.locator('#end-day').click();await page.locator('#day-receipt').waitFor();
   const fixed=await page.evaluate(()=>JSON.parse(localStorage.getItem('jianbing-legend:progress')));
   assert.equal(fixed.wallet,42);assert.equal(fixed.days,2);
  }else if(phone){
   assert.equal(save.wallet,11,'Salty first order should be discounted');
   await page.locator('#pause').click();await page.locator('#end-day').click();
   await page.locator('#day-receipt').waitFor();
   assert.match(await page.locator('#lobby-summary').innerText(),/¥11/);
   await page.reload();await page.locator('#loading').waitFor({state:'hidden'});
   assert.match(await page.locator('#lobby-day').innerText(),/第 2 天.*¥11/);
  }else{
   assert.equal(save.tutorial,true);assert.equal(save.wallet,0);
   await page.locator('#lobby-title').filter({hasText:'练习完成'}).waitFor();
  }
  assert.deepEqual(errors,[]);
  console.log('PASS: '+(auto?'rotor purchase, off/on, paused automated spread, manual finish, correct payout and backup recovery':phone?'portrait touch order, salty payment, early close and recovery':'desktop mouse practice order including crack, spread, brush, fold and handoff'));
 }finally{await page.close();}
}

async function portalFrame(browser){
 execFileSync(process.execPath,['tools/package-gamepix.mjs']);
 const page=await browser.newPage({locale:'fr-FR',viewport:{width:800,height:600}});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(8000);
 try{
  await page.route('**/qa-frame.html',r=>r.fulfill({contentType:'text/html',body:'<iframe width="640" height="480" src="/output/gamepix/"></iframe>'}));
  await page.route('https://integration.gamepix.com/**',r=>r.fulfill({contentType:'text/javascript',body:`
   window.calls=[];window.callbacks={};
   window.GamePix={
    events:{on:(k,f)=>callbacks[k]=f},lifecycle:{loading:p=>calls.push(p),
     loaded:async()=>calls.push("ready"),gameStart:()=>calls.push("play")},
    ads:{interstitial:async()=>calls.push("ad")}
   };
  `}));
  await page.goto(origin+'/qa-frame.html');
  const frame=page.frames().find(f=>f.url().endsWith('/output/gamepix/'));
  await frame.locator('#loading').waitFor({state:'hidden'});
  assert.equal(await frame.locator('html').getAttribute('lang'),'en');
  assert.equal(await frame.locator('#open-day').innerText(),'Open the stall');
  await frame.locator('#open-day').click();
  assert.deepEqual(await frame.evaluate(()=>[calls[0],...calls.slice(-3)]),[0,100,'ready','play']);
  await frame.locator('#pause').click();
  assert.equal(await frame.evaluate(()=>{callbacks.pause();return document.body.inert;}),true);
  await frame.evaluate(()=>callbacks.resume());
  await frame.locator('#end-day').click();await frame.locator('#day-receipt').waitFor();
  await frame.locator('#open-day').click();
  assert.equal(await frame.evaluate(()=>calls.includes('ad')),false);
  assert.deepEqual(errors,[]);
  console.log('PASS: GamePix package, 640x480 iframe, SDK mock, localization fallback, pause and early close without ads');
 }finally{await page.close();}
}

module.exports=async browser=>{
 await cook(browser,false);
 await cook(browser,true);
 await cook(browser,false,true);
 await portalFrame(browser);
};
if(require.main===module)(async()=>{
 const browser=await require('playwright-core').chromium.launch({channel:'chrome',headless:true});
 try{await module.exports(browser);}finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
