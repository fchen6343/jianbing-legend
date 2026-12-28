// Run with playwright-core and Chrome against a localhost server at the repo root.
// Only the portal mock is used. No network ad requests or production data.
const assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process');
const origin='http://127.0.0.1:8123';
const line=([x,y],[a,b],n)=>Array.from({length:n+1},(_,i)=>[x+(a-x)*i/n,y+(b-y)*i/n]);
const ring=(w,h,n)=>Array.from({length:n+1},(_,i)=>[640+w*Math.cos(i/n*Math.PI*2),502+h*Math.sin(i/n*Math.PI*2)]);
async function cook(browser,scenario){
 const phone=scenario==='phone',auto=scenario==='auto',scorched=scenario==='scorched';
 const viewport=phone?{width:390,height:844}:{width:960,height:540};
 const page=await browser.newPage({locale:'zh-CN',viewport,hasTouch:phone,isMobile:phone});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(8000);
 try{
  // Read the labels that actually reach the player's canvas. No game state or
  // clocks are overridden. The speech sink substitutes for a local OS voice.
  await page.addInitScript(({phone,voice})=>{
   const seen=window.orderCheck={lines:new Set(),coverage:0,spoken:[]};
   const draw=CanvasRenderingContext2D.prototype.fillText;
   CanvasRenderingContext2D.prototype.fillText=function(text,...args){
    if(this.canvas.id===(phone?'portrait':'game')){
     const value=/刷酱 (\d+)%/.exec(text);
     if(value)seen.coverage=Number(value[1]);
     if(/^(火候 · |原价 ¥|实收 ¥)/.test(text))seen.lines.add(text);
    }
    return draw.call(this,text,...args);
   };
   if(voice){
    const local={lang:'zh-CN',localService:true};
    Object.defineProperty(window,'SpeechSynthesisUtterance',{value:class{
     constructor(text){this.text=text;}
    }});
    Object.defineProperty(window,'speechSynthesis',{value:{
     getVoices:()=>[local],
     speak:line=>{
      seen.spoken.push({text:line.text,lang:line.lang,local:line.voice===local});
      queueMicrotask(()=>line.onend?.());
     },
     cancel(){}
    }});
   }
  },{phone,voice:scorched||scenario==='full'});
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
   await page.evaluate(()=>localStorage.setItem('jianbing-legend:progress',JSON.stringify({version:1,days:1,wallet:323})));
   await page.reload();await page.locator('#loading').waitFor({state:'hidden'});
   await page.locator('#hub-open').click();await page.locator('#equipment-open').click();
   await page.locator('[data-slot=rotor]').click();
   await page.locator('[data-trial]').click();
   await page.locator('#bench-manual').click();
   await page.locator('#bench-auto').click();
   await page.locator('#bench-pause').click();
   assert.equal(await page.evaluate(()=>document.activeElement.id),'bench-pause');
   await page.keyboard.press('Escape');
   assert.ok(await page.locator('[data-trial]').evaluate(el=>el===document.activeElement));
   assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('jianbing-legend:progress')).wallet),323);
   await page.locator('#buy-rotor').click();
   await page.locator('#rotor-switch').click();
   assert.equal(await page.locator('[data-slot=rotor]').getAttribute('data-state'),'off');
   await page.locator('#rotor-switch').click();
   assert.equal(await page.locator('[data-slot=rotor]').getAttribute('data-state'),'active');
   for(const id of ['swatter','flipper']){
    const slot=page.locator('[data-slot='+id+']');
    await slot.click();await page.locator('[data-confirm]').click();
    assert.equal(await slot.getAttribute('data-state'),'active');
   }
   await page.locator('#equipment-close').click();await page.locator('#open-day').click();
  }else await page.locator(phone||scenario==='practice'?'#learn':'#open-day').click();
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
  const crack=line([640,502],[701,502],6);
  const coat=[...line([640,502],[785,502],12),...ring(145,63,40),
              ...line([785,502],[713,502],6),...ring(73,32,24),...line([713,502],[640,502],6)];
  if(auto){await drag(crack);await page.waitForTimeout(520);await drag(coat);}
  else await drag([...crack,...line([701,502],[640,502],6),...coat]);

  if(!auto)await tap([529,655]);
  await tap([222,411]);
  if(phone){
   for(let i=0;i<7;i++)await drag(line([500,500],[780,500],12));
  }else if(auto)await drag(line([550,570],[550,470],10));
  else{
   // The tutorial advances only once the entire pancake has been brushed.
   for(const [y,from,to] of [[458,510,770],[488,813,467],[518,469,811],[548,766,514]]){
    await drag(line([from,y],[to,y],18));
   }
  }
  await page.waitForFunction(partial=>partial?orderCheck.coverage>0:orderCheck.coverage===100,phone||auto);
  const coverage=await page.evaluate(()=>orderCheck.coverage);
  if(phone||auto)assert.ok(coverage>0&&coverage<100,'Repeated or partial strokes must leave visible gaps');
  else assert.equal(coverage,100);
  await tap([280,606]);await page.waitForTimeout(Math.max(100,5100-(Date.now()-poured)));
  await drag(line([640,574],[640,461],10));await page.waitForTimeout(430);
  if(scorched){
   // Keep the real first order on the iron until the actual heat warning
   // becomes a scorched edge. Bagging must stop the heat at this point.
   await page.waitForFunction(()=>orderCheck.lines.has('火候 · 焦边'),null,{polling:100,timeout:90000});
  }
  await tap([751,655]);await tap([445,208]);
  const save=await page.evaluate(()=>JSON.parse(localStorage.getItem('jianbing-legend:progress')));
  assert.ok(save,'No order was served. Errors: '+JSON.stringify(errors));
  if(auto){
   assert.ok(save.rotorOwned&&save.rotorOn&&save.flipperOwned&&save.flipperOn&&save.kitchenEnabled.includes('swatter'));
   assert.equal(save.wallet,42,'323 minus 90, 58 and 145 plus a 12-yuan order');
   await page.evaluate(()=>localStorage.setItem('jianbing-legend:progress','corrupt'));
   await page.reload();await page.locator('#loading').waitFor({state:'hidden'});
   assert.match(await page.locator('#save-status').innerText(),/备份/);
   assert.match(await page.locator('#lobby-day').innerText(),/¥42/);
   await page.locator('#open-day').click();await page.locator('#pause').click();
   await page.locator('#end-day').click();await page.locator('#day-receipt').waitFor();
   const fixed=await page.evaluate(()=>JSON.parse(localStorage.getItem('jianbing-legend:progress')));
   assert.equal(fixed.wallet,42);assert.equal(fixed.days,2);
  }else if(phone){
   assert.equal(save.wallet,12,'Seven passes on the same strip keep the base price without a full-coating bonus');
   assert.equal(save.recordStreak,1);
   assert.ok(await page.evaluate(()=>orderCheck.lines.has('实收 ¥12')));
   await page.locator('#pause').click();await page.locator('#end-day').click();
   await page.locator('#day-receipt').waitFor();
   assert.match(await page.locator('#lobby-summary').innerText(),/¥12$/);
   await page.reload();await page.locator('#loading').waitFor({state:'hidden'});
   assert.match(await page.locator('#lobby-day').innerText(),/第 2 天.*¥12$/);
  }else if(scorched||scenario==='full'){
   const {lines,spoken}=await page.evaluate(()=>({lines:[...orderCheck.lines],spoken:orderCheck.spoken}));
   assert.ok(lines.includes('火候 · 已熟'));
   assert.equal(save.story.served,1);
   assert.equal(save.wallet,scorched?8:13);
   assert.equal(save.recordStreak,scorched?0:1);
   if(scorched)assert.ok(lines.some(s=>s.startsWith('火候 · 快焦了 ')));
   const receipt=scorched?'原价 ¥12 焦边−4 = ¥8':'原价 ¥12 手艺+1 = ¥13';
   assert.ok(lines.includes(receipt),'Missing receipt '+receipt+' in '+JSON.stringify(lines));
   const last=scorched?'边烤糊了点，给我便宜些吧。':'三开饭！';
   assert.deepEqual(spoken,['一摊！','二翻！',last].map(text=>({text,lang:'zh-CN',local:true})));
  }else{
   assert.equal(save.tutorial,true);assert.equal(save.wallet,0);
   await page.locator('#lobby-title').filter({hasText:'练习完成'}).waitFor();
  }
  assert.deepEqual(errors,[]);
  console.log('PASS: '+({
   auto:'rotor, swatter and flipper purchases, paused spread, auto flip, manual filling, partial brush and backup recovery',
   phone:'portrait touch order, seven repeated strokes, full base price, early close and recovery',
   full:'full coating, one craft coin, first streak and local callout request',
   scorched:'real heat warning and scorched edge, discounted receipt and local review request',
   practice:'desktop practice, continuous crack and spread, full brush, fold and unpaid handoff'
  })[scenario]);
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

// Decode the exact, self-contained SVGs used on the in-service canvas in real Chrome.
async function checkFixtures(page){
 await page.evaluate(async()=>{
  const {drawFixture}=await import('/dist/js/render/workshop.js');
  const ids=['awning','sign','plant','spring','dragon','autumn','spring-reward','dragon-reward','autumn-reward','supplyCart','swatter','shop'];
  const canvas=document.createElement('canvas');canvas.width=ids.length*128;canvas.height=100;
  const c=canvas.getContext('2d',{willReadFrequently:true});
  for(let frame=0;frame<90;frame++){
   c.clearRect(0,0,canvas.width,canvas.height);
   ids.forEach((id,i)=>drawFixture(c,id,128*i,0,128,100));
   const blank=ids.filter((id,i)=>{
    const rgba=c.getImageData(128*i,0,128,100).data;
    let painted=0;
    for(let j=3;j<rgba.length;j+=4)if(rgba[j]>80)painted++;
    return painted<100;
   });
   if(!blank.length)return;
   if(frame===89)throw Error('Fixture failed to paint: '+blank.join(', '));
   await new Promise(resolve=>requestAnimationFrame(resolve));
  }
 });
}
async function checkReview(browser){
 const page=await browser.newPage({viewport:{width:320,height:568}});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(7000);
 const entries=page.locator('#cards article:visible');
 try{
  await page.goto(origin+'/docs/review.html');await entries.first().waitFor();
  assert.equal(await entries.count(),68);
  assert.equal(await page.locator('article.shipped').count(),25);
  for(const id of ['A01','C02','E04','E06','E07','F01'])assert.equal(await page.locator('#'+id+'.shipped').count(),1);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await page.locator('#status').selectOption('待评审');
  assert.equal(await entries.count(),43);
  await page.locator('#query').fill('b01');
  assert.equal(await entries.count(),1);
  await page.getByRole('button',{name:'B01 想做'}).click();
  await page.reload();await entries.first().waitFor();
  await page.locator('#status').selectOption('想做');
  assert.equal(await entries.count(),1);
  assert.equal(await entries.first().getAttribute('id'),'B01');
  const download=page.waitForEvent('download');
  await page.locator('#save').click();
  const file=await download;
  const contents=require('node:fs').readFileSync(await file.path(),'utf8');
  assert.ok(contents.includes('B01 ')&&!contents.includes('B05 '));
  assert.equal(await page.evaluate(()=>localStorage.getItem('jianbing-legend:progress')),null);
  assert.deepEqual(errors,[]);
  console.log('PASS: all 68 review entries, mobile width, search, local choice and isolated export');
 }finally{await page.close();}
}
async function checkStory(browser){
 const page=await browser.newPage({locale:'en-US',viewport:{width:320,height:568}});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(8000);
 const get=id=>page.locator('#'+id);
 const read=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('jianbing-legend:progress')));
 const ready=()=>get('loading').waitFor({state:'hidden'});
 async function checkControls(){
  for(const [width,height] of [[320,568],[568,320],[390,844],[844,390],[1280,720]]){
   await page.setViewportSize({width,height});
   const obstructed=await page.evaluate(()=>{
    const ids=['street-card','special-egg','special-crisp','open-day'];
    return ids.filter(id=>{
     const el=document.getElementById(id),r=el.getBoundingClientRect();
     return !r.height||r.left<-.5||r.right>innerWidth+.5||r.top<-.5||r.bottom>innerHeight+.5||
      !el.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2));
    });
   });
   assert.deepEqual(obstructed,[],'obstructed story controls at '+width+'px: '+obstructed.join(', '));
  }
 }
 try{
  await page.goto(origin+'/docs/');await ready();
  await page.evaluate(()=>localStorage.setItem('jianbing-legend:progress',JSON.stringify({
   version:1,days:9,wallet:81,story:{step:4,served:0,signature:'crisp'}
  })));
  await page.reload();await ready();await checkControls();
  await get('special-egg').click();assert.equal((await read()).story.signature,'egg');
  await page.reload();await ready();assert.equal(await get('special-egg').getAttribute('aria-pressed'),'true');
  await get('open-day').click();assert.equal(await get('street-card').isVisible(),false);
  await get('pause').click();await get('end-day').click();await get('day-receipt').waitFor();
  await checkControls();
  const saved=await read();
  assert.deepEqual(saved.story,{step:4,served:0,signature:'egg'});
  assert.equal(saved.days,10);assert.equal(saved.wallet,81);
  await get('special-crisp').click();
  assert.equal((await read()).story.signature,'crisp');
  assert.deepEqual(errors,[]);
  console.log('PASS: neighborhood choice, reload, early close and controls at five viewport sizes');
 }finally{await page.close();}
}
async function verifySwatter(browser){
 const page=await browser.newPage();
 try{
  await page.goto(origin+'/dist/');await page.locator('#loading').waitFor({state:'hidden'});
  await checkFixtures(page);
  const results=await page.evaluate(async()=>{
   const [{Scene},{Game},{drawPortrait}]=await Promise.all([
    import('/dist/js/render/scene.js'),import('/dist/js/systems/game.js'),import('/dist/js/render/portrait.js')
   ]);
   const canvas=document.createElement('canvas'),phone=document.createElement('canvas');
   canvas.width=1280;canvas.height=720;phone.width=720;phone.height=1360;
   const scene=new Scene(canvas);
   await Promise.all([scene.market,scene.trayFood,scene.background,scene.neighbors,scene.foodAtlas,scene.kitchen,scene.hands].map(a=>a.decode()));
   // The phone now paints the arm directly over its own trays.
   const surfaces=[scene.ctx,phone.getContext('2d')],swings=[0,0];
   surfaces.forEach((ctx,i)=>{
    const draw=ctx.drawImage.bind(ctx);
    ctx.drawImage=(image,...args)=>{
     if(image.src?.startsWith('data:image/svg+xml')&&args[0]===-75)swings[i]++;
     draw(image,...args);
    };
   });
   const results=[];
   for(const portrait of [false,true]){
    const game=new Game(()=>.8);game.started=true;game.newCustomer();
    game.profile.kitchenOwned.push('swatter');game.profile.kitchenEnabled.push('swatter');
    const stock=JSON.stringify(game.inventory.stock);
    game.theftIn=0;swings.fill(0);
    const render=()=>{scene.draw(game,.1,portrait);if(portrait)drawPortrait(phone,scene,game);};
    const hasTap=()=>scene.hits.some(h=>h.id==='slap');
    for(let i=0;i<5;i++){game.tick(.1);render();}
    results.push(game.theft?.slapped===true&&!hasTap()&&swings[Number(portrait)]>0);
    for(let i=0;i<8;i++)game.tick(.1);
    results.push(!game.theft&&stock===JSON.stringify(game.inventory.stock));
    game.profile.kitchenEnabled=[];game.theftIn=0;swings.fill(0);game.tick(.1);render();
    results.push(hasTap()&&swings.every(n=>n===0));
   }
   return results;
  });
  assert.deepEqual(results,Array(6).fill(true));
  console.log('PASS: visible swat in both layouts, no conflicting tap, no loss, disabled restores manual play');
 }finally{await page.close();}
}
async function workshop(browser){
 const page=await browser.newPage({locale:'zh-CN',viewport:{width:390,height:844},hasTouch:true,isMobile:true});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(6000);
 const get=s=>page.locator(s),slot=id=>get('dialog[open] [data-slot="'+id+'"]');
 const tab=room=>get('dialog[open] [data-room="'+room+'"]');
 const read=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('jianbing-legend:progress')));
 const tint=id=>slot(id).locator('.ws-art').evaluate(node=>getComputedStyle(node).filter);
 const ready=()=>get('#loading').waitFor({state:'hidden'});
 try{
  await page.goto(origin+'/docs/');await ready();
  await page.evaluate(()=>localStorage.setItem('jianbing-legend:progress',JSON.stringify({version:1,wallet:500,days:3})));
  await page.reload();await ready();await get('#hub-open').tap();await get('#equipment-open').tap();
  assert.equal(await get('[data-slot]').count(),9);
  await slot('pan3').tap();assert.ok(await get('[data-confirm]').isDisabled());
  assert.match(await tint('pan2'),/grayscale/);
  await slot('pan2').tap();assert.equal((await read()).wallet,500);
  await get('#buy-pan').tap();assert.equal((await read()).wallet,435);
  assert.equal(await slot('pan2').getAttribute('data-state'),'active');
  await slot('heavyPlate').tap();
  const purchase=await get('[data-confirm]').boundingBox();
  for(let i=0;i<2;i++)await page.touchscreen.tap(purchase.x+purchase.width/2,purchase.y+purchase.height/2);
  assert.deepEqual((await read()).kitchenEnabled,['heavyPlate']);
  assert.equal((await read()).wallet,367);
  await tab('shop').tap();await slot('spring').tap();
  await get('[data-preview]').tap();assert.equal((await read()).wallet,367);
  assert.equal(await slot('spring').getAttribute('data-state'),'locked');
  assert.ok(await slot('spring').evaluate(el=>el.classList.contains('ws-preview')));
  assert.deepEqual((await read()).owned,[]);
  await get('[data-preview]').tap();await get('[data-confirm]').tap();
  assert.equal((await read()).wallet,322);
  await get('[data-confirm=disable]').tap();assert.deepEqual((await read()).equipped,[]);
  await get('[data-confirm=enable]').tap();assert.deepEqual((await read()).equipped,['spring']);
  await get('[data-festival=dragon]').tap();await slot('dragon-reward').tap();
  assert.ok(await get('[data-confirm]').isDisabled());
  await get('[data-festival=autumn]').tap();await slot('autumn').tap();
  await get('[data-festival=spring]').tap();await slot('shop').tap();await get('[data-confirm]').tap();
  assert.equal((await read()).wallet,142);
  await tab('equipment').tap();
  assert.doesNotMatch(await tint('pan2'),/grayscale/);
  for(const [width,height] of [[390,844],[640,480],[844,390],[1280,720]]){
   await page.setViewportSize({width,height});
   for(const room of ['equipment','shop']){
    await tab(room).click();
    const misses=await get('dialog[open] [data-slot]').evaluateAll(nodes=>nodes.filter(node=>{
     const r=node.getBoundingClientRect();
     return r.width<38||r.height<38||!node.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
    }).map(node=>node.dataset.slot));
    assert.deepEqual(misses,[],room+' at '+width);
    const r=await get('dialog[open] [data-confirm]').boundingBox();
    assert.ok(r.y+r.height<=height&&r.x+r.width<=width,room+' confirmation clipped at '+width);
   }
  }
  await page.reload();await ready();await get('#hub-open').click();await get('#equipment-open').click();
  await slot('pan2').click();assert.equal(await slot('pan2').getAttribute('data-state'),'active');
  await get('#equipment-close').click();await get('#open-day').click();await get('#pans button').first().waitFor();
  assert.equal(await get('#pans button').count(),2);
  await get('#pause').click();await get('#end-day').click();
  await get('#equipment-open').click();
  // A second tab wins a save race. The warning must be visible inside the modal.
  await page.evaluate(()=>{
   const key='jianbing-legend:progress';
   localStorage.setItem(key,JSON.stringify({...JSON.parse(localStorage.getItem(key)),wallet:222}));
  });
  await slot('warmer').click();await get('[data-confirm]').click();
  assert.equal((await read()).wallet,222);
  assert.match(await get('dialog[open] .ws-hint').innerText(),/其他窗口/);
  assert.deepEqual(errors,[]);
  await checkFixtures(page);
  console.log('PASS: in-service SVGs, rapid taps and stale save feedback');
  console.log('PASS: clickable kitchen and decor, color, previews, purchases, wallet, griddles, reload and four viewport sizes');
 }finally{await page.close();}
}
async function compactWorkshop(browser){
 const page=await browser.newPage({locale:'en-US',viewport:{width:320,height:568},isMobile:true,hasTouch:true});
 const get=s=>page.locator(s),errors=[];
 page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(6000);
 try{
  await page.goto(origin+'/docs/');await get('#loading').waitFor({state:'hidden'});
  await page.evaluate(()=>localStorage.setItem('jianbing-legend:progress',JSON.stringify({
   version:1,days:5,wallet:300,panCount:3,festival:'autumn'
  })));
  await page.reload();await get('#loading').waitFor({state:'hidden'});
  await get('#hub-open').tap();await get('#shop-open').tap();
  for(const [width,height] of [[320,568],[568,320]]){
   await page.setViewportSize({width,height});
   for(const room of ['shop','equipment']){
    await get('dialog[open] [data-room="'+room+'"]').tap();
    const clips=await get('dialog[open] .ws-tag').evaluateAll(tags=>tags.filter(tag=>{
     const r=tag.getBoundingClientRect();
     return [r.left+5,r.left+r.width/2,r.right-5].some(x=>!tag.contains(document.elementFromPoint(x,r.top+r.height/2)));
    }).map(el=>el.innerText));
    assert.deepEqual(clips,[],room+' hidden nameplates at '+width+'px: '+clips);
    const items=await get('dialog[open] [data-slot]').all();
    for(const item of items){
     await item.tap();
     const name=await item.getAttribute('data-slot');
     const confirm=get('dialog[open] [data-confirm]');
     assert.equal(await confirm.getAttribute('data-target'),name);
     const r=await confirm.boundingBox();
     assert.ok(r.y>=0&&r.y+r.height<=height&&r.x+r.width<=width,name+' offscreen at '+width+'px '+JSON.stringify(r));
    }
   }
  }
  await get('[data-slot=rotor]').tap();await get('[data-trial]').tap();await get('#bench-manual').tap();
  const box=await get('#equipment-preview').boundingBox();
  const session=await page.context().newCDPSession(page);
  for(let i=0;i<=36;i++){
   const a=i*Math.PI/18;
   const x=box.x+box.width*(.48+.21*Math.cos(a)),y=box.y+box.height*(.51+.16*Math.sin(a));
   await session.send('Input.dispatchTouchEvent',{type:i?'touchMove':'touchStart',touchPoints:[{x,y}]});
  }
  await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  await get('#bench-status').filter({hasText:'Batter spread!'}).waitFor();
  await get('[data-return]').tap();
  assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('jianbing-legend:progress')).wallet),300);
  await get('dialog[open] [data-room=shop]').tap();await get('[data-slot=shop]').tap();
  await get('[data-confirm=buy]').tap();await get('#shop-close').tap();await get('#open-day').tap();
  await get('#pans button').first().waitFor();
  for(const [width,height] of [[568,320],[640,480],[844,390],[960,540],[1280,720]]){
   await page.setViewportSize({width,height});
   const stage=await get('#game').boundingBox(),last=await get('[data-pan="2"]').boundingBox();
   assert.ok(last.x+last.width < stage.x+stage.width*307/1280,'pan control blocked the first guest at '+width);
   assert.ok(last.y+last.height < stage.y+stage.height*327/720,'pan control blocked food at '+width);
  }
  assert.deepEqual(errors,[]);
  console.log('PASS: English 320px/568px nameplates and purchase controls, real trial drag, 3 pan buttons clear of the 5-seat queue');
 }finally{await page.close();}
}
module.exports=async browser=>{
 await workshop(browser);
 await compactWorkshop(browser);
 await checkReview(browser);
 await checkStory(browser);
 await verifySwatter(browser);
 for(const scenario of ['practice','phone','auto','full','scorched'])await cook(browser,scenario);
 await portalFrame(browser);
};
if(require.main===module)(async()=>{
 const browser=await require('playwright-core').chromium.launch({channel:'chrome',headless:true});
 try{await module.exports(browser);}finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
