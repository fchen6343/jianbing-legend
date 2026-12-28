// Run from the project root with the same playwright-core as check-service.
// Default: Chrome with mouse input in landscape and CDP touch paths in portrait.
// GAMEPLAY_BROWSER=webkit node tools/check-gameplay.cjs after
// WebKit uses mouse paths and portrait touch taps. This checks pointer compatibility.
// The observers read canvas labels & final audio levels. No game state is injected.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {chromium,webkit} = require('playwright-core');
const offlinePage=path.resolve('play.html');
const tracks={
 scrape:[417,657],batter:[94,400],sweet:[218,414],chili:[312,410],egg:[273,527],crisp:[277,604],
 scallion:[92,506],cilantro:[91,571],sesame:[91,650],pork:[272,659],
 chicken:[1075,365],ham:[1080,435],sausage:[1080,511],lettuce:[1080,579],youtiao:[1080,645],
 flip:[526,657],fold:[639,654],bag:[751,659],discard:[861,655],guest:[445,209]
};
const menu=['batter','egg','sweet','chili','scallion','cilantro','sesame','crisp','ham','pork','sausage','chicken','lettuce','youtiao'];
const strip=['scrape','flip','fold','bag','discard'];
const points=([x1,y1],[x2,y2],count)=>Array.from({length:count+1},(_,i)=>[x1+(x2-x1)*i/count,y1+(y2-y1)*i/count]);
const ring=(w,h,n=22)=>Array.from({length:n+1},(_,i)=>[640+Math.cos(i/n*Math.PI*2)*w,502+Math.sin(i/n*Math.PI*2)*h]);
const brushLines=[[[517,455],[761,455]],[[812,486],[464,486]],[[469,518],[811,518]],[[765,549],[514,549]]];
const foldPath=points([640,573],[638,462],7);
// Fast strokes can finish well before cookTimes.ready (4s). Allow for frame
// scheduling only on prompts that cannot appear until the folded pancake cooks.
const cookedPromptMs=4000+1200;
async function setup(browser,phone=false,locale='zh-CN',tianjin=false){
 const isWebKit=browser.browserType().name()==='webkit';
 const output=path.resolve('output/playwright',isWebKit?'webkit':'');
 fs.mkdirSync(output,{recursive:true});
 const viewport=phone?{width:390,height:844}:{width:1280,height:720};
 const ctx=await browser.newContext({viewport,locale,hasTouch:phone,isMobile:phone});
 // WebKit rejects file: navigation in offline mode. Serve the same standalone
 // HTML from disk through Playwright so a fresh checkout needs no HTTP server.
 const gameURL=isWebKit?'http://localhost/play.html':pathToFileURL(offlinePage).href;
 if(isWebKit){
  await ctx.route('**/*',route=>route.request().url()===gameURL?
   route.fulfill({path:offlinePage,contentType:'text/html; charset=utf-8'}):route.abort());
 }else await ctx.setOffline(true);
 const page=await ctx.newPage(),errors=[];
 const label=phone?'portrait':'wide';
 page.setDefaultTimeout(6000);
 page.on('pageerror',e=>errors.push(e.message));
 await page.addInitScript(()=>{
  const C=CanvasRenderingContext2D.prototype,write=C.fillText;
  window.inscriptions={};
  C.fillText=function(text,x,y,...args){
   if(this.canvas.id==='game'||this.canvas.id==='portrait'){
    window.inscriptions[this.canvas.id+':'+x+'/'+y]={text:String(text),time:performance.now()};
   }
   return write.call(this,text,x,y,...args);
  };
  window.recentText=()=>Object.values(window.inscriptions).filter(v=>performance.now()-v.time<225).map(v=>v.text);
  const connect=AudioNode.prototype.connect;
  AudioNode.prototype.connect=function(out,...rest){
   if(out===this.context.destination){
    const analyser=window.analyser??=this.context.createAnalyser();
    connect.call(this,analyser);
   }
   return connect.call(this,out,...rest);
  };
  window.level=()=>{
   if(!window.analyser)return 0;
   const arr=new Float32Array(window.analyser.fftSize);
   window.analyser.getFloatTimeDomainData(arr);
   return Math.max(...arr.map(Math.abs));
  };
 });
 const load=async()=>{await page.goto(gameURL);await page.locator('#loading').waitFor({state:'hidden'});};
 await load();
 const shot=async name=>page.screenshot({path:path.join(output,label+'-'+name+'.png')});
 const rows=()=>page.evaluate(()=>window.recentText());
 async function expectLabel(re,timeout=1700){
  try{await page.waitForFunction(r=>window.recentText().some(t=>new RegExp(r).test(t)),re.source,{timeout});}
  catch{await shot('failure');throw new Error('Expected '+re+' in '+JSON.stringify(await rows())+' errors '+errors);}
 }
 const click=async id=>{const loc=page.locator('#'+id);if(phone)await loc.tap();else await loc.click();};
 let box;
 async function size(){box=await page.locator(phone?'#portrait':'#game').boundingBox();assert.ok(box);}
 function map(pos){
  const named=typeof pos==='string';
  let [x,y]=named?(tracks[pos]||[0,0]):pos;
  if(phone){
   if(named&&menu.includes(pos)){
    const short=['batter','egg','sweet','chili','scallion','cilantro','crisp','youtiao'];
    const i=(tianjin?short:menu).indexOf(pos);assert.ok(i>=0);
    const columns=tianjin?2:4;
    x=10+700/columns*(i%columns+(i<12?.5:1));y=912+Math.floor(i/columns)*123;
   }else if(named&&strip.includes(pos)){
    x=strip.indexOf(pos)*144+72;y=795;
   }else if(pos==='guest'){x=(445-280)*.72;y=156;}
   else if(pos==='ticketTitle'){x=119;y=307;}
   else if(pos==='ticketSweet'){x=191;y=284;}
   else if(pos==='ticketChili'||pos==='ticketCrisp2'){x=274;y=284;}
   else{x=(x-364)*720/552;y=416+(y-376)*328/251;}
  }else if(pos==='ticketTitle'){x=445;y=348;}
  else if(pos==='ticketSweet'){x=625;y=359;}
  else if(pos==='ticketChili'){x=680;y=359;}
  else if(pos==='ticketCrisp2'){x=706;y=359;}
  return {x:box.x+x*box.width/(phone?720:1280),y:box.y+y*box.height/(phone?1360:720)};
 }
 const session=phone&&!isWebKit?await ctx.newCDPSession(page):null;
 async function strokePoint(pt,i){
  if(session)return session.send('Input.dispatchTouchEvent',{type:i?'touchMove':'touchStart',touchPoints:[pt]});
  await page.mouse.move(pt.x,pt.y);
  if(!i)await page.mouse.down();
 }
 const endStroke=()=>session?session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]}):page.mouse.up();
 async function dragChecked(path,observe){
  for(const [i,pos] of path.entries()){
   await strokePoint(map(pos),i);
   if(observe)await observe(i);
  }
  await endStroke();
  await page.waitForTimeout(40);
 }
 const drag=(...path)=>dragChecked(path);
 async function pressWrap(){
  await expectLabel(/按住饼身/);
  await shot('quick-toast');
  await dragChecked([[640,507]],async()=>{
   await expectLabel(/滋啦！/,800);await shot('press');
   await expectLabel(/回铲接饼\+2/,2100);
  });
 }
 async function flipCatch(side=1){
  const edge=[640+side*226,505],middle=[640,505];
  await dragChecked([...points(edge,middle,7),...points(middle,edge,6).slice(1)],async i=>{
   if(i!==7)return;
   await expectLabel(/拉回锅边|Pull back/,650);await shot('catch-turn');
  });
  await expectLabel(/回铲接住|Nice catch/);await shot('caught');
 }
 async function tap(pos){
  const {x,y}=map(pos);
  if(phone)await page.touchscreen.tap(x,y);else await page.mouse.click(x,y);
  await page.waitForTimeout(40);
 }
 async function startFromTitle(segment,release=true){
  const rect=await page.locator('#first-pan').boundingBox();
  assert.ok(rect&&rect.width>0);
  for(const [i,[x,y]] of segment.entries()){
   const pt={x:rect.x+(x-340)*rect.width/600,y:rect.y+(y-360)*rect.height/284};
   await strokePoint(pt,i);
  }
  if(release)await endStroke();
  started=Date.now();await page.waitForTimeout(80);
 }
 const audio=async yes=>{
  await page.waitForFunction(on=>on?window.level()>.0001:window.level()<.000001,yes,{timeout:2300});
 };
 const store=key=>page.evaluate(k=>localStorage.getItem('jianbing-legend:'+k),key);
 let started;
 async function batter(){
  started=Date.now();
  await drag('batter',...ring(142,61,22));
 }
 async function circle(reverse=false){
  started=Date.now();
  const path=ring(144,63,26);
  await drag(...(reverse?path.reverse():path));
 }
 async function egg(double=false,join=true){
  if(double){
   await tap('egg');await drag([601,504],[628,502],[664,502]);
   await tap('egg');await drag([674,502],[704,502],[742,502]);
   await page.waitForTimeout(310);
   await drag([601,504],[674,502],...ring(145,63),...ring(72,33,14),[640,502]);
  }else{
   await tap('egg');
   const pull=points([640,502],[705,502],4);
   const paint=[[640,502],[693,502],...ring(145,63),...ring(72,33,14),[640,502]];
   if(join)await drag(...pull,...points([705,502],[640,502],5),...paint);
   else{await drag(...pull);await page.waitForTimeout(310);await drag(...paint);}
  }
  await expectLabel(locale.startsWith('zh')?/摊蛋 100%/:/Egg 100%/);
 }
 async function flip(method='rim'){
  if(method==='rim')await drag([414,505],[438,506],[498,506],[537,504]);
  else await tap('flip');
 }
 async function sauce(kind='sweet',mixed=false,check=false,swapFromBowl=false){
  const first=points(...brushLines[0],6);
  await drag(kind,...first);
  if(check){
   await expectLabel(/刷酱 [1-9][0-9]?%/);
   await drag([640,569],[670,566],[694,561]);  // Horizontal work on the folding handle
   await expectLabel(/刷酱 [1-9][0-9]?%/);
   await shot('brushing');
  }
  if(mixed){
   await tap('chili');await drag(...points(...brushLines[1],7));await tap(swapFromBowl?'sweet':'ticketSweet');
   await expectLabel(/换回甜酱刷/);
  }
  for(const stroke of brushLines.slice(mixed?2:1))await drag(...points(...stroke,7));
  await expectLabel(locale.startsWith('zh')?/刷酱 100%/:/Sauce 100%/);
 }
 async function sweep(early=false){
  if(!early)await page.waitForTimeout(Math.max(0,4350-(Date.now()-started)));
  await drag('bag',[708,592],[668,555],[650,522],[638,493],[616,463],[595,420],'guest');
  await expectLabel(/一笔出餐/,early?4700:1700);
 }
 async function deliver(fast=true,miss=false){
  await page.waitForTimeout(Math.max(0,4150-(Date.now()-started)));
  await drag(...foldPath);
  if(miss){
   await page.waitForTimeout(320);
   await drag('bag',[673,560],[575,484],[633,413]);
   await expectLabel(/再把袋子拖/);
   await shot('regrab');
   await drag([640,500],[557,435],'guest');
  }else if(fast)await drag('bag',[649,535],[501,450],'guest');
  else{await page.waitForTimeout(330);await tap('bag');await tap('guest');}
  await page.waitForTimeout(240);
 }
 const close=async()=>{assert.deepEqual(errors,[]);await ctx.close();};
 return {ctx,page,output,load,startFromTitle,label,click,tap,size,drag,pressWrap,shot,expectLabel,audio,rows,store,batter,circle,egg,flip,flipCatch,sauce,deliver,sweep,close};
}
async function rushRun(browser,phone=false,full=false){
 const kit=await setup(browser,phone);
 const {page,click,shot,store,rows,expectLabel,size,batter,egg,flip,sauce,drag,tap,deliver,audio}=kit;
 try{
  await shot('home');
  await click('settings-open');await shot('audio');
  for(const key of ['music','calls']){
   await click(key);assert.equal(await store(key),'false');
  }
  await click('settings-close');await kit.load();
  await click('settings-open');
  for(const key of ['music','calls']){
   assert.equal(await page.locator('#'+key).getAttribute('aria-pressed'),'false');
   await click(key);assert.equal(await store(key),'true');
  }
  await click('settings-close');await click('rush-start');await size();
  await audio(true);
  await page.waitForTimeout(550);await expectLabel(/倒糊开表/);
  await shot('start');
  await click('pause');await page.waitForTimeout(220);await audio(false);
  await click('resume-service');await audio(true);await expectLabel(/倒糊开表/);
  const list=[['sweet','crisp'],['egg','scallion'],['egg','sweet','crisp'],['both','youtiao'],
   ['egg','ham'],['double','sweet','scallion','crisp'],['chili','chicken'],['egg','both','scallion','youtiao'],
   ['egg','sesame','lettuce'],['double','both','crisp'],['sweet','pork','lettuce'],['double','cilantro','chili','youtiao'],['egg','sweet','sausage']];
  const runs=full?list:list.slice(0,4);
  for(const [i,cart] of runs.entries()){
   await batter();
   if(i===0)await expectLabel(/不用加蛋/);
   if(cart.includes('egg')||cart.includes('double')){
    await egg(cart.includes('double'),i!==2);
    if(i===1||i===5)await shot('egg'+i);
    for(const id of ['scallion','cilantro','sesame'])if(cart.includes(id))await tap(id);
   }
   await flip(i%2?'tap':'rim');
   if(cart.includes('sweet')||cart.includes('both')||cart.includes('chili')){
    await sauce(cart.includes('chili')?'chili':'sweet',cart.includes('both'),i===0,i>3);
    if(i===0||i===3)await shot('sauce'+i);
   }
   if(i===0){
    // Miss the crisp and use its ticket cell to unfold. Both the coating
    // and the real rush clock must survive the correction.
    await drag(...foldPath);await expectLabel(/点薄脆，展开补上/);await shot('ticket-rescue');
    await tap('ticketCrisp2');await expectLabel(/展开补上啦/);await expectLabel(/刷酱 100%/);
   }else{
    for(const id of ['crisp','youtiao','lettuce','pork','ham','chicken','sausage'])if(cart.includes(id))await tap(id);
   }
   if(i===0){
    await tap('crisp');await expectLabel(/夹走多放的料/);await shot('extra');
    await tap('ticketCrisp2');await expectLabel(/已夹走一份/);
   }
   if(i===3||i===6)await kit.sweep(i===3);
   else await deliver(i%3!==2,i===1);
   await expectLabel(new RegExp('^×'+(i+1)+'$'));
   await expectLabel(/涂满 \+50/);
   if(i===0)await shot('served');
   console.log(kit.label,'PASS ticket',i+1,cart.join('+'),(await rows()).find(t=>t.includes('涂满 +50')&&t.startsWith('+')));
  }
  if(!full){
   await click('pause');await page.locator('#pause-menu').waitFor();
   await click('end-day');
  }
  await page.locator('#day-receipt').waitFor({timeout:105000});
  await shot('results');
  const result=await page.locator('#day-receipt').innerText();
  assert.match(await page.locator('#pace-recap').innerText(),new RegExp('一笔出餐 '+(full?2:1)+' 次'));
  assert.match(result,new RegExp('满涂\\s*'+runs.length+'\\b'));
  assert.match(result,new RegExp('最高连单\\s*'+runs.length+'\\b'));
  for(const key of ['progress','last-day'])assert.equal(await store(key),null);
  const record=await store('rush:classic');
  const savedPace=await store('pace:classic');
  if(full){
   const splits=JSON.parse(savedPace);
   assert.equal(splits.mode,'classic');assert.equal(splits.splits.length,runs.length);
   assert.equal(splits.splits.at(-1)[1],Number(record));
  }else assert.equal(savedPace,null);
  if(full){
   assert.ok(Number(record)>=150*runs.length);
   assert.ok((await page.locator('#lobby-summary').innerText()).includes(record));
  }else assert.equal(record,null);
  const downloadPromise=page.waitForEvent('download');
  await click('save-beat');
  const download=await downloadPromise;
  assert.match(download.suggestedFilename(),/\.wav$/);
  const filename=path.join(kit.output,kit.label+'-beat.wav');
  await download.saveAs(filename);
  const wave=fs.readFileSync(filename);
  assert.equal(wave.subarray(0,4).toString(),'RIFF');
  assert.equal(wave.readUInt32LE(24),24000);
  assert.equal(wave.length,44+Math.round(32*30/108*24000)*2);
  assert.ok(wave.subarray(44).some(byte=>byte!==0));
  await click('replay');await audio(true);await page.locator('#beat-cue').waitFor();await shot('replay');
  if(full){
   await page.locator('#beat-cue').filter({hasText:'三开饭'}).waitFor({timeout:8600});
   await shot('hook');
   await page.waitForTimeout(2570);
   assert.equal(await page.locator('#replay').getAttribute('aria-pressed'),'false');
   await audio(false);
   await click('replay');await audio(true);
  }
  await click('replay');await page.waitForTimeout(240);await audio(false);
  await click('rush-start');await expectLabel(/倒糊开表/);
  await expectLabel(/^×0$/);
  if(full){
   await expectLabel(/首单目标/);await batter();await expectLabel(/追平还剩|同单慢/);await shot('chase');
   await flip();await sauce();await tap('crisp');await deliver();
   await expectLabel(/同单/);await shot('compare');
  }
  await click('pause');await click('end-day');
  assert.equal(await store('pace:classic'),savedPace);
  await click('home-open');await click('open-day');await expectLabel(/今日收入|第一笔生意/);
  assert.equal(await store('rush:classic'),record);
  console.log('PASS: '+kit.label+' offline rush, coverage, timing, settings, replay, retry and isolated score',record);
 }catch(e){await shot('failure');console.error(await rows());throw e;}
 finally{await kit.close();}
}

// Runs in throwaway contexts. Only the migration case is seeded, through
// public v1 local storage; every pan and ticket is operated via the UI.
async function checkTicketBounds(page,width,height){
 await page.setViewportSize({width,height});
 await page.waitForTimeout(140);
 const fail=await page.locator('#pans button').evaluateAll(buttons=>{
  const bad=[];
  for(const b of buttons){
   const r=b.getBoundingClientRect();
   if(!r.width||r.left<-.5||r.right>innerWidth+.5||r.top<-.5||r.bottom>innerHeight+.5)bad.push('off screen '+b.title);
   for(const el of b.querySelectorAll('b,canvas,.pan-head span,.pan-step span')){
    const u=el.getBoundingClientRect();
    if(!u.width)continue;
    if(u.left<r.left-1||u.right>r.right+1||u.top<r.top-1||u.bottom>r.bottom+1||el.scrollWidth>el.clientWidth+1&&el.clientWidth>0)
     bad.push(el.outerHTML.slice(0,110)+' in '+b.title);
   }
  }
  // Measure actual rendered glyphs on a throwaway copy. This includes
  // notices that cannot be provoked together in a single short visit.
  const real=buttons[0].parentElement,trial=real.cloneNode(true);
  trial.style.opacity='0';real.after(trial);
  try{
   for(const b of trial.children){
    const num=b.querySelector('b');
    num.textContent='↻'+num.textContent;
    b.dataset.hot='true';b.dataset.reroute='true';
    b.querySelector('.pan-head span').textContent='Student';
    for(const [full,short] of [['Sweet sauce','Sweet'],['Guobier ×2','2 pcs'],['Scorched','Scorch'],
     ['Sausage','Sausage'],['Cilantro','Cilantro'],['Chicken','Chicken'],['Youtiao','Youtiao'],['Scallions','Onion'],
     ['Double egg','2 eggs'],['Reassign','Swap'],['果篦儿 ×2','果篦儿 ×2']]){
     const [a,z]=b.querySelectorAll('.pan-step span');
     a.textContent=full;z.textContent=short;
     const r=b.getBoundingClientRect();
     for(const child of b.querySelectorAll('.pan-head,.pan-step')){
      const u=child.getBoundingClientRect();
      if(u.left<r.left-.55||u.right>r.right+.55||u.top<r.top-1||u.bottom>r.bottom+1)
       bad.push(child.innerText.replaceAll(String.fromCharCode(10),' ')+' '+Math.ceil(u.width)+'px / '+Math.floor(r.width)+'px');
     }
    }
   }
  }finally{trial.remove();}
  return [...new Set(bad)];
 });
 assert.deepEqual(fail,[],width+'x'+height+' '+fail);
}
async function basics(browser){
 const kit=await setup(browser,true,'en-US');
 const {page,click,load,shot,size,store,tap}=kit;
 try{
  await page.waitForFunction(()=>localStorage.getItem('jianbing-legend:first-trace-seen')==='1');
  assert.equal(await store('progress'),null);
  await shot('trail');
  await click('settings-open');await click('ghost-guide');
  assert.equal(await store('ghost-guide'),'false');await click('settings-close');
  await load();
  await click('settings-open');assert.equal(await page.locator('#ghost-guide').getAttribute('aria-pressed'),'false');
  await click('ghost-guide');await click('settings-close');
  await page.evaluate(()=>{
   localStorage.removeItem('jianbing-legend:first-trace-seen');
   localStorage.setItem('jianbing-legend:progress',JSON.stringify({version:1,days:3,panCount:3,wallet:50,shop:true,
    story:{step:3,served:0,signature:'crisp'}}));
  });
  await load();
  const lobby=JSON.parse(await store('progress'));
  assert.equal(await store('first-trace-seen'),null);
  await page.setViewportSize({width:320,height:568});
  await click('regular-open');
  await page.locator('#journal .daily-recipe').waitFor();
  const daily=await page.locator('#journal-body').innerText();
  assert.doesNotMatch(daily,/\p{Script=Han}/u);
  assert.match(daily,/Mei/);assert.match(daily,/egg.*2/i);
  assert.equal(await page.locator('.memory-lines li').count(),3);
  await shot('daily-en');await click('journal-close');
  assert.deepEqual(JSON.parse(await store('progress')),lobby);
  await click('open-day');await size();await tap('batter');
  await page.locator('#pans button[data-customer="3"]').waitFor({timeout:14200});
  const buttons=page.locator('#pans button');
  assert.equal(await buttons.count(),3);
  for(const id of [1,2]){
   await buttons.nth(id).tap();
   await tap('batter');
  }
  for(const id of [0,1,2,0]){
   await buttons.nth(id).tap();
   assert.equal(await buttons.nth(id).getAttribute('aria-pressed'),'true');
   const ids=await buttons.evaluateAll(bs=>bs.map(b=>b.dataset.customer));
   assert.deepEqual(ids,['1','2','3']);
  }
  for(const [width,height] of [[320,568],[568,320],[390,844],[844,390],[1280,720]]){
   await checkTicketBounds(page,width,height);
   await shot('three-'+width);
  }
  assert.equal(await store('first-trace-seen'),null);
  assert.equal(JSON.parse(await store('progress')).wallet,50);
  await click('pause');await click('end-day');await page.locator('#day-receipt').waitFor();
  await click('ledger-open');
  assert.equal(await page.locator('.star-breakdown .won').count(),0);
  assert.doesNotMatch(await page.locator('#journal-body').innerText(),/\p{Script=Han}/u);
  await page.locator('#journal summary').click();
  assert.match(await page.locator('.transactions').innerText(),/Unfinished/);
  await page.setViewportSize({width:320,height:568});await shot('ledger-en');
  await click('journal-close');await click('night-plan');await click('goal-pin');
  assert.equal(JSON.parse(await store('progress')).wallet,50);
  await load();
  assert.equal((await page.locator('#night-plan').count()),1);
  await page.locator('#night-plan').waitFor();
  assert.match(await page.locator('#night-plan').innerText(),/Saved/);
  await shot('goal-en');
  await click('night-plan');await click('goal-hide');
  assert.equal(JSON.parse(await store('progress')).tomorrow,undefined);
  console.log('PASS: first trail setting, v1 migration, bilingual daily recipe, three assigned pans and five English layouts');
 }catch(e){await shot('basics-failure');throw e;}
 finally{await kit.close();}
}

// The last handoff must commit the next morning before the closing animation
// finishes, even if the player refreshes before seeing the full receipt.
async function autoClose(kit,day,guests,wallet,income){
 const {page,store}=kit;
 const banner=page.locator('#shift-complete');
 await banner.waitFor();
 assert.match(await banner.innerText(),new RegExp('今天的 '+guests+' 位客人'));
 const bounds=await banner.boundingBox(),view=page.viewportSize();
 assert.ok(bounds&&bounds.x>=-1&&bounds.x+bounds.width<=view.width+1&&bounds.y>=-1&&bounds.y+bounds.height<=view.height+1);
 const saved=JSON.parse(await store('progress')),last=JSON.parse(await store('last-day'));
 assert.equal(saved.days,day+1);assert.equal(saved.wallet,wallet);
 assert.equal(saved.story.step,day);assert.equal(saved.story.served,day===1?3:0);
 assert.equal(saved.counter,undefined);assert.equal(saved.regulars.stamps,day);
 assert.equal(last.served,guests);assert.equal(last.perfect,guests);assert.equal(last.money,income);
 const bill=page.locator('#day-receipt');await bill.waitFor();
 assert.ok(await banner.isHidden());
 assert.match(await bill.innerText(),new RegExp('出餐\\s*'+guests));
 assert.deepEqual(JSON.parse(await store('progress')),saved);
 assert.deepEqual(JSON.parse(await store('last-day')),last);
 return bill;
}

async function checkClosingBook(kit,wallet){
 const {page,click,store,shot}=kit;
 const progress=async()=>JSON.parse(await store('progress'));
 if(await page.locator('#skip-night').isVisible())await page.locator('#skip-night').evaluate(b=>b.click());
 assert.equal(await page.locator('#ledger-open .lit').count(),3);
 await page.setViewportSize({width:320,height:568});await page.waitForTimeout(120);
 await shot('three-stars');await click('ledger-open');
 await page.locator('#journal[open] .star-breakdown').waitFor();
 assert.equal(await page.locator('.star-breakdown li.won').count(),3);
 const lines=page.locator('.profit-lines dd');
 assert.equal(await lines.first().innerText(),'¥'+wallet);
 const profit=Number((await lines.last().innerText()).replace('¥',''));
 assert.ok(profit>0&&profit<wallet);
 await shot('ledger');
 await page.locator('#journal summary').click();
 assert.equal(await page.locator('.transactions li').count(),2);
 await page.locator('#journal-nav [data-page="people"]').click();
 assert.equal(await page.locator('#journal .inked').count(),1);
 assert.equal((await progress()).regulars.stamps,1);
 await shot('regulars');
 await page.locator('#journal-nav [data-page="goal"]').click();
 await click('goal-pin');assert.ok((await progress()).tomorrow);
 await shot('plan');await click('journal-close');
 await click('night-plan');await click('goal-hide');
 assert.ok(await page.locator('#night-plan').isHidden());
 assert.equal((await progress()).tomorrow,undefined);
 assert.equal((await progress()).wallet,wallet);
 assert.equal((await progress()).regulars.stamps,1);
 await page.setViewportSize({width:1280,height:720});
 console.log('PASS: close, stars, wallet, detailed receipts, single stamp, pin and dismiss one goal');
}

async function opening(browser){
 const kit=await setup(browser);
 const {page,click,shot,store,rows,expectLabel,size,batter,egg,flip,sauce,tap,deliver}=kit;
 try{
  await click('open-day');await size();
  for(let i=0;i<2;i++){
   await batter();await egg();if(i===1){await tap('scallion');await tap('cilantro');}
   await flip();await sauce();await tap('crisp');await deliver();
   await expectLabel(/手艺\+1/);
   const progress=JSON.parse(await store('progress'));
   assert.equal(progress.story.served,(1<<(i+1))-1);
   if(!i){assert.equal(progress.days,1);assert.equal(await store('last-day'),null);}
  }
  await autoClose(kit,1,2,29,29);
  await shot('day');
  assert.match(await page.locator('#street-title').innerText(),/0\/3/);
  assert.ok(await page.locator('#stamps').isHidden());
  const wallet=JSON.parse(await store('progress')).wallet;
  await checkClosingBook(kit,wallet);
  const warmer=page.locator('[data-target="warmer"][data-confirm=buy]');
  assert.match(await page.locator('#equipment-open').innerText(),/保温台/);
  await click('equipment-open');await warmer.waitFor();
  assert.equal(JSON.parse(await store('progress')).wallet,wallet);
  await warmer.click();await click('equipment-close');
  const installed=JSON.parse(await store('progress'));
  assert.equal(installed.wallet,wallet-12);assert.ok(installed.warmerOwned&&installed.warmerOn);
  for(const [width,height] of [[568,320],[320,568],[390,844],[844,390],[1280,720]]){
   await page.setViewportSize({width,height});
   await page.waitForTimeout(100);
   await shot('day-'+width);
   const metrics=await page.evaluate(()=>[...document.querySelectorAll('#lobby button:not([hidden])')].filter(el=>el.offsetWidth).map(b=>{
    const r=b.getBoundingClientRect();return [b.id,r.x,r.y,r.right,r.bottom];
   }));
   for(const [id,x,y,right,bottom] of metrics)assert.ok(x>=-1&&right<=width+1&&y>=-1&&bottom<=height+1,'layout '+id+' '+width+' '+metrics);
  }
  await click('home-open');await click('rush-start');await click('pause');await click('end-day');
  await click('home-open');await click('hub-open');await click('mode-open');
  await page.locator('[data-mode="tianjin"]').click();await click('mode-close');
  assert.equal(JSON.parse(await store('progress')).mode,'tianjin');
  console.log('PASS: first two orders, automatic close, save, rush isolation and menu switch');
 }catch(e){await shot('opening-failure');console.error(await rows());throw e;}
 finally{await kit.close();}
}

async function tianjinRun(browser){
 const kit=await setup(browser,true,'en-US',true);
 const {page,click,tap,store,size,drag,batter,flip,deliver,expectLabel,shot,rows}=kit;
 try{
  await click('hub-open');await click('mode-open');await page.locator('[data-mode="tianjin"]').tap();
  await click('mode-close');await click('home-open');
  const before=await store('progress');assert.equal(JSON.parse(before).mode,'tianjin');
  await click('rush-start');await size();
  await expectLabel(/Pour to start/);
  for(let i=0;i<9;i++){
   await tap('batter');await tap('discard');await tap('discard');
  }
  await batter();await expectLabel(/No egg/);await flip();
  await drag('sweet',...points([510,498],[757,498],7));
  await expectLabel(/Sauce [1-9][0-9]%/);
  await tap('crisp');await shot('tianjin');await deliver();
  await expectLabel(/^×1$/);await expectLabel(/Sauce [1-9][0-9]%/);
  await page.waitForTimeout(290);
  const english=await rows();
  assert.doesNotMatch(english.join(' '),/\p{Script=Han}/u);
  await click('pause');await click('end-day');await page.locator('#day-receipt').waitFor();
  const fields=await page.locator('#day-receipt').innerText();
  assert.match(fields,/Correct\s*1/);assert.match(fields,/Full spread\s*0/);
  assert.match(fields,/Tianjin/);
  await shot('tianjin-result');assert.equal(await store('progress'),before);
  assert.equal(await store('rush:tianjin'),null);
  console.log('PASS: English Tianjin menu, nine retries, partial brush accepted, no invented full bonus, save unchanged');
 }catch(e){await shot('tianjin-failure');console.error(await rows());throw e;}
 finally{await kit.close();}
}

async function freshStart(browser,phone){
 const kit=await setup(browser,phone);
 const {page,click,startFromTitle,store,size,drag,tap,expectLabel,egg,flip,sauce,deliver,shot}=kit;
 try{
  await page.addInitScript(()=>{
   const voice={lang:'zh-CN',localService:true};
   window.heard=[];
   Object.defineProperty(window,'SpeechSynthesisUtterance',{value:class{constructor(s){this.text=s;}}});
   Object.defineProperty(window,'speechSynthesis',{value:{
    getVoices:()=>[voice],speak(line){window.heard.push(line.text);queueMicrotask(()=>line.onend?.());},cancel(){}
   }});
  });
  await kit.load();
  await page.locator('#first-serve').waitFor();
  for(const [width,height] of phone?[[320,568],[390,844]]:[[568,320],[1280,720]]){
   await page.setViewportSize({width,height});await page.waitForTimeout(125);
   const unobstructed=await page.evaluate(()=>['first-pan','rush-start','open-day','settings-open'].every(id=>{
    const el=document.getElementById(id),r=el.getBoundingClientRect();
    return r.width&&r.height&&r.top>=-1&&r.bottom<=innerHeight+1&&document.elementFromPoint(r.x+r.width*.5,r.y+r.height*.5)===el;
   }));
   assert.ok(unobstructed,'title controls at '+width);await shot('title-'+width);
  }
  const path=ring(143,62,36);
  if(phone){
   await startFromTitle(path.slice(0,17));
   assert.match(await page.locator('#first-tip').innerText(),/补齐饼边/);
   await shot('title-half');assert.equal(await store('progress'),null);
   await startFromTitle(path.slice(14));
  }else await startFromTitle(path);
  await page.locator('#toolbar').waitFor();await size();
  await expectLabel(/一摊！/);await shot('fresh-egg');
  assert.equal(await store('progress'),null);
  await egg();await flip();await expectLabel(/二翻！/);
  await sauce();await tap('crisp');await deliver();
  await expectLabel(/手艺\+1/);await shot('fresh-serve');
  const profile=JSON.parse(await store('progress'));
  assert.equal(profile.wallet,13);assert.equal(profile.story.served,1);
  assert.deepEqual(await page.evaluate(()=>window.heard),['一摊！','二翻！','三开饭！']);
  await tap('batter');await drag('scrape',...ring(144,63,26));
  await expectLabel(/按订单加蛋/);
  await click('pause');await page.locator('#end-day').waitFor();await click('end-day');
  await click('home-open');assert.equal(await page.locator('#first-pan').isVisible(),false);
  await kit.load();assert.equal(await page.locator('#first-pan').isVisible(),false);
  console.log('PASS: '+kit.label+' playable title, opening voice, earned ¥13, scraper drag and returning save');
 }catch(e){await shot('fresh-failure');console.error(await kit.rows());throw e;}
 finally{await kit.close();}
}

async function resumeSecond(browser){
 const kit=await setup(browser,true,'en-US',true);
 const {page,click,startFromTitle,store,size,drag,tap,expectLabel,egg,flip,sauce,deliver,shot,circle,rows}=kit;
 try{
  await page.setViewportSize({width:320,height:568});
  await click('hub-open');await click('mode-open');await page.locator('[data-mode="tianjin"]').tap();
  await click('mode-close');await click('home-open');
  await startFromTitle(ring(141,61,8));await page.locator('#toolbar').waitFor();await size();
  await egg();await flip();await sauce();await drag(...foldPath);
  await expectLabel(/Tap Guobier to unfold/);await shot('small-recover');
  await tap('crisp');await deliver();await expectLabel(/Next up to ¥17/);await shot('small-next');
  assert.equal(JSON.parse(await store('progress')).wallet,13);
  await kit.load();assert.equal(await page.locator('#first-pan').isVisible(),false);
  await click('open-day');await size();await expectLabel(/Herb swipe/);await circle(true);await egg();
  await shot('small-pair');
  assert.doesNotMatch((await rows()).join(' '),/[\u4e00-\u9fff]/);
  await drag('scallion','cilantro');await flip();await sauce();await tap('crisp');await deliver();
  await expectLabel(/\+1 Herb swipe/);await shot('small-two-paid');
  const progress=JSON.parse(await store('progress'));
  assert.equal(progress.mode,'tianjin');assert.equal(progress.story.served,3);
  // The saved streak survives reload, including the second order's ¥1 tip.
  assert.equal(progress.wallet,30);assert.equal(progress.days,2);
  console.log('PASS: English Tianjin at 320×568, 8-sample first circle, recovery, reload, two-column herb swipe and ¥30');
 }catch(e){await shot('small-failure');console.error(await rows());throw e;}
 finally{await kit.close();}
}

async function edgeGuide(browser,phone){
 const kit=await setup(browser,phone);
 const {page,click,startFromTitle,store,size,drag,tap,expectLabel,shot}=kit;
 const arc=Array.from({length:33},(_,i)=>{
  const a=(1+i)*Math.PI/16*(phone?-1:1);
  return [640+144*Math.cos(a),505+62*Math.sin(a)];
 });
 try{
  await page.emulateMedia({reducedMotion:'reduce'});
  await click('settings-open');await click('ring-guide');await click('settings-close');
  await kit.load();
  assert.equal(await store('ring-guide'),'false');
  await click('settings-open');assert.equal(await page.locator('#ring-guide').getAttribute('aria-pressed'),'false');
  await shot('ring-settings');await click('settings-close');
  await startFromTitle(arc.slice(0,29));
  assert.match(await page.locator('#first-tip').innerText(),/93%/);
  await shot('last-gap');
  await click('open-day');await size();await expectLabel(/补齐饼边/);
  await tap(arc[30]);await expectLabel(/面糊 93%/);assert.equal(await store('progress'),null);
  await shot('gap-service');
  await drag(...arc.slice(27));await expectLabel(/按订单加蛋/);
  await shot('gap-filled');
  console.log('PASS: '+kit.label+' title and griddle, final 1/16 requires motion, persisted ring setting and reduced motion');
 }catch(e){await shot('guide-failure');console.error(await kit.rows());throw e;}
 finally{await kit.close();}
}
async function secondOrder(browser,phone,continueShift=false,swap=false){
 const kit=await setup(browser,phone);
 const {page,click,startFromTitle,store,size,drag,tap,expectLabel,egg,flip,sauce,deliver,shot,circle}=kit;
 const progress=async()=>JSON.parse(await store('progress'));
 const check=async(i,wallet)=>{
  const saved=await progress();
  assert.equal(saved.story.served,(1<<i)-1);
  assert.equal(saved.wallet,wallet);
  assert.equal(saved.days,i<2?1:2);
  assert.equal(saved.carryStreak,i);
  if(i!==2)assert.ok(await page.locator('#shift-complete').isHidden());
 };
 try{
  await startFromTitle(ring(143,62,36));
  await page.locator('#toolbar').waitFor();await size();
  await egg();await flip();await sauce();
  // Fold without a crisp, then recover on the real pan without losing either coating.
  await drag(...foldPath);await expectLabel(/点薄脆，展开补上/);await shot('recover');
  await tap('crisp');await deliver();
  await expectLabel(/下一张最高 ¥17/);await expectLabel(/双料连撒 \+¥1/);await check(1,13);
  await shot('next');
  // The first receipt is still up. A tap and a straight sweep cannot use a portion.
  await tap([640,505]);await drag(...points([506,525],[770,525],14));
  await expectLabel(/绕圈再摊一张/);await circle(phone);await expectLabel(/按订单加蛋/);
  // Carry, pull, return and spread without lifting. Skip the centre sample on purpose.
  await drag('egg',[548,502],[709,502],[640,502],...ring(146,63),...ring(72,32,16),[640,502]);
  await expectLabel(/摊蛋 100%/);await expectLabel(/双料连撒/);await shot('pair');
  const slide=phone?['cilantro','scallion']:['scallion','cilantro'];
  await drag(...slide);
  await expectLabel(/双料连撒！/);await shot('pair-success');
  await flip();await sauce();await tap('crisp');await deliver();
  await expectLabel(/双料连撒\+1/);await expectLabel(/再对一张拿贴纸/);await check(2,30);await shot('two-paid');
  const firstBill=await autoClose(kit,1,2,30,30);
  assert.match(await firstBill.innerText(),/新招奖励\s*\+¥1/);
  assert.match(await page.locator('#street-title').innerText(),/0\/3/);
  await click('open-day');await size();
  await circle(!phone);await egg();
  // The next guest explicitly refuses cilantro. A memorised slide adds just scallions.
  await drag(...slide);await flip();await sauce();await tap('crisp');
  await expectLabel(/一笔出餐/);await shot('edge');
  // Aiming too low must never serve a ticket to the projected guest.
  await drag([640,573],[630,501],[610,460],'ticketTitle');
  await page.waitForTimeout(450);await check(2,30);await expectLabel(/装进纸袋/,cookedPromptMs);
  await tap('fold');await expectLabel(/一笔出餐/);
  // Fast release crossing the crease and the portrait ticket strip.
  await drag([640,573],...(phone?[[608,532],[535,342]]:[]),'guest');
  await expectLabel(/一笔出餐\+1/,5000);await expectLabel(/初露锋芒/);await check(3,47);await shot('three-paid');
  await circle();await egg(true);await tap('scallion');await flip();await sauce();await tap('crisp');await deliver(false);
  await expectLabel(/双蛋同摊\+1/);await check(4,66);await shot('four-paid');
  await expectLabel(/再连对 1 张/);await expectLabel(/绕圈摊白饼/);await shot('fifth');
  await circle(phone);await expectLabel(/拉回接住/);
  assert.ok(await page.locator('#shift-complete').isHidden());
  if(continueShift){
   await page.waitForTimeout(220);await shot('catch-ready');
   await kit.flipCatch(phone?1:-1);
   // Immediately fold to the guest. A fast flip can leave several seconds of raw batter.
   await drag([640,573],...(phone?[[608,532],[535,342]]:[]),'guest');
   await kit.pressWrap();
   await expectLabel(/回铲接饼\+2/,5100);await expectLabel(/街坊好评/);
   await shot('five-paid');
   const fifth=await progress();
   assert.equal(fifth.wallet,81);assert.equal(fifth.recordStreak,5);
   assert.equal(fifth.events.spring,5);
   const bill=await autoClose(kit,2,3,81,51);
   assert.match(await bill.innerText(),/新招奖励\s*\+¥4/);
   assert.match(await bill.innerText(),/其中回铲\s*\+¥2/);
   const special=phone!==swap?'egg':'crisp';
   assert.equal((await progress()).story.step,2);
   assert.match(await page.locator('#stamps').innerText(),/初露锋芒.*街坊好评/);
   assert.match(await page.locator('#street-title').innerText(),/0\/4/);
   await click('special-'+(special==='egg'?'crisp':'egg'));await click('special-'+special);
   assert.equal((await progress()).story.signature,special);
   assert.equal(await page.locator('#special-'+special).getAttribute('aria-pressed'),'true');
   await shot('five-day');
   assert.match(await page.locator('#night-plan').innerText(),/连做对 4 张/);
   await click('night-plan');await click('goal-pin');await click('journal-close');
   assert.match(await page.locator('#night-plan').innerText(),/已记下\s*连做对 4 张/);
   assert.equal((await progress()).tomorrow.count,3);
   await click('night-plan');assert.ok(await page.locator('#goal-pin').isDisabled());
   await click('journal-close');await click('regular-open');
   assert.equal(await page.locator('#journal .inked').count(),2);
   await shot('day-two-book');await click('journal-close');
   await click('night-plan');await click('goal-go');
   assert.equal((await progress()).tomorrow.code,'streak');
   await expectLabel(/得福字/);
   await click('pause');assert.match(await page.locator('#pause-report').innerText(),/还剩 4 位.*0\/4/);
   await click('resume-service');await size();await circle();
   await egg();await tap('scallion');await flip();await sauce();
   // Forgot the crisp on Mr Li's regular order. Recover without losing the coat.
   await drag(...foldPath);await expectLabel(/点薄脆，展开补上/);await shot('li-missing');
   await tap('crisp');await drag(...foldPath);await expectLabel(/直接把饼拖给客人/,cookedPromptMs);
   await drag([640,498],[590,416],'ticketTitle');
   await page.waitForTimeout(280);assert.equal((await progress()).wallet,81);
   await drag([646,515],[577,451],[540,378],'guest');
   await expectLabel(/同事来了/);
   const li=await progress();
   assert.equal(li.wallet,100);assert.equal(li.story.served,1);
   assert.ok(li.owned.includes('spring-reward'));await shot('li-paid');
   // No wait for a scheduled arrival. The next circle must be accepted now.
   await circle();assert.ok(await page.locator('#shift-complete').isHidden());
   await expectLabel(special==='egg'?/双蛋同摊/:/按订单加蛋/);await shot('li-next');
   await egg(special==='egg');await flip();await sauce();
   if(special==='egg')await tap('crisp');
   else{
    await expectLabel(/双脆咔嚓/);await shot('snap-hint');
    await drag('crisp',[639,508],[684,506],[743,505]);
    await expectLabel(/咔嚓！招牌/);await shot('snap');
   }
   await deliver();
   await expectLabel(special==='egg'?/双蛋同摊\+1/:/双脆咔嚓\+1/,3000);
   const friend=await progress();
   assert.equal(friend.story.served,1);assert.equal(friend.wallet,120);
   assert.equal(friend.days,3);assert.equal(friend.counter.extra,2);
   await shot('friend-paid');await shot('friend-'+special);
   await click('pause');assert.match(await page.locator('#pause-report').innerText(),/还剩 2 位.*2\/4/);
   await click('resume-service');
   // Two deterministic walk-ins complete the four-guest morning. The
   // signature changes the final order by changing the deck's recent dishes.
   await circle();await egg();await tap('cilantro');await flip();
   await sauce('sweet',true,false,true);await tap('crisp');await deliver();
   assert.equal((await progress()).wallet,140);assert.equal((await progress()).counter.extra,6);
   await circle();await egg();await tap('scallion');
   if(special==='egg')await tap('cilantro');
   await flip();
   if(special==='crisp'){await sauce('sweet',true,false,true);await tap('youtiao');}
   await deliver();
   const finalWallet=special==='egg'?158:160;
   await autoClose(kit,3,4,finalWallet,finalWallet-81);
   assert.equal((await progress()).tomorrow,undefined);
   await click('ledger-open');assert.match(await page.locator('#journal .latest-badge').innerText(),/已达成.*连做对 4 张/);
   await shot('day-three-book');
   console.log('PASS: '+kit.label+' nine handoffs, 2/3/4 auto-close, fifth flip catch, ¥81, day three rescue, gift, '+special+' special, goal and ¥'+finalWallet);
   return;
  }
  await flip();await deliver();
  const receipt=await autoClose(kit,2,3,79,49);
  assert.match(await receipt.innerText(),/新招奖励\s*\+¥2/);await shot('move-day');
  assert.equal((await progress()).story.step,2);
  console.log('PASS: '+kit.label+' five real handoffs, ¥13 → 30 → 47 → 66 → 79, optional moves, exceptions and two day receipts');
 }catch(e){await shot('second-failure');console.error(await kit.rows());throw e;}
 finally{await kit.close();}
}

module.exports=async (browser,test='all')=>{
 if(!['all','basics','wide','full','phone','opening','tianjin','first','second','guide','resume','after','swap'].includes(test))throw new Error('Unknown gameplay check '+test);
 if(test==='basics'||test==='all')await basics(browser);
 if(test==='first'||test==='all')for(const phone of [false,true])await freshStart(browser,phone);
 if(test==='resume'||test==='all')await resumeSecond(browser);
 if(test==='guide'||test==='all')for(const phone of [false,true])await edgeGuide(browser,phone);
 if(test==='second'||test==='all')for(const phone of [false,true])await secondOrder(browser,phone);
 if(test==='swap')for(const phone of [true,false])await secondOrder(browser,phone,true,true);
 if(test==='after'||test==='all')for(const phone of [false,true])await secondOrder(browser,phone,true);
 if(test==='wide'||test==='full'||test==='all')await rushRun(browser,false,test!=='wide');
 if(test==='phone'||test==='all')await rushRun(browser,true);
 if(test==='opening'||test==='all')await opening(browser);
 if(test==='tianjin'||test==='all')await tianjinRun(browser);
};
if(require.main===module)(async()=>{
 const engine=process.env.GAMEPLAY_BROWSER||'chrome';
 if(!['chrome','webkit'].includes(engine))throw new Error('GAMEPLAY_BROWSER must be chrome or webkit');
 if(engine==='webkit')console.log('WebKit pointer check (mouse drags, touch taps in emulated portrait)');
 const browser=engine==='webkit'?await webkit.launch({headless:true}):await chromium.launch({channel:'chrome',headless:true});
 try{await module.exports(browser,process.argv[2]);}finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
