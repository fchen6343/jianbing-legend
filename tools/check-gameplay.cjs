// Run from the project root with Chrome and the same playwright-core as check-service.
// Uses the offline game, genuine mouse/touch events, and an isolated browser profile.
// The observers read canvas labels & final audio levels. No game state is injected.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {chromium} = require('playwright-core');
const output=path.resolve('output/playwright');
fs.mkdirSync(output,{recursive:true});
const gameURL=pathToFileURL(path.resolve('play.html')).href;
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
async function setup(browser,phone=false,locale='zh-CN',tianjin=false){
 const viewport=phone?{width:390,height:844}:{width:1280,height:720};
 const ctx=await browser.newContext({viewport,locale,hasTouch:phone,isMobile:phone});
 await ctx.setOffline(true);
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
 const session=phone?await ctx.newCDPSession(page):null;
 const touch=(type,touchPoints)=>session.send('Input.dispatchTouchEvent',{type,touchPoints});
 async function dragChecked(path,observe){
  for(const [i,pos] of path.entries()){
   const pt=map(pos);
   if(phone)await touch(i?'touchMove':'touchStart',[pt]);
   else{await page.mouse.move(pt.x,pt.y);if(!i)await page.mouse.down();}
   if(observe)await observe(i);
  }
  if(phone)await touch('touchEnd',[]);else await page.mouse.up();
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
   if(phone)await touch(i?'touchMove':'touchStart',[pt]);
   else{await page.mouse.move(pt.x,pt.y);if(!i)await page.mouse.down();}
  }
  if(release){
   if(phone)await touch('touchEnd',[]);else await page.mouse.up();
  }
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
 return {ctx,page,load,startFromTitle,label,click,tap,size,drag,pressWrap,shot,expectLabel,audio,rows,store,batter,circle,egg,flip,flipCatch,sauce,deliver,sweep,close};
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
  const filename=path.join(output,kit.label+'-beat.wav');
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

async function opening(browser){
 const kit=await setup(browser);
 const {page,click,shot,store,rows,expectLabel,size,batter,egg,flip,sauce,tap,deliver}=kit;
 try{
  await click('open-day');await size();
  for(let i=0;i<4;i++){
   await batter();await egg(i===3);if(i>0)await tap('scallion');if(i===1)await tap('cilantro');
   await flip();await sauce();await tap('crisp');await deliver();
   await expectLabel(/手艺\+1/);
   const progress=JSON.parse(await store('progress'));
   assert.equal(progress.story.served,(1<<(i+1))-1);
   assert.equal(await page.locator('#finish-intro').isVisible(),i===3);
  }
  await shot('four');
  await click('finish-intro');await page.locator('#day-receipt').waitFor();
  await shot('day');
  assert.equal(JSON.parse(await store('progress')).story.step,2);
  assert.equal(JSON.parse(await store('progress')).days,2);
  assert.match(await page.locator('#stamps').innerText(),/初露锋芒/);
  const wallet=JSON.parse(await store('progress')).wallet;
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
  console.log('PASS: daily four-order close, success, save, rush isolation and menu switch');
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
  // The order is restored, while a fresh shift has no carry-over streak tip.
  assert.equal(progress.wallet,29);
  console.log('PASS: English Tianjin at 320×568, 8-sample first circle, recovery, reload, two-column herb swipe and ¥29');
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
  assert.equal(await page.locator('#finish-intro').isVisible(),i===4);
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
  await circle(!phone);await egg();
  // The next guest explicitly refuses cilantro. A memorised slide adds just scallions.
  await drag(...slide);await flip();await sauce();await tap('crisp');
  await expectLabel(/一笔出餐/);await shot('edge');
  // Aiming too low must never serve a ticket to the projected guest.
  await drag([640,573],[630,501],[610,460],'ticketTitle');
  await page.waitForTimeout(450);await check(2,30);await expectLabel(/装进纸袋/);
  await tap('fold');await expectLabel(/一笔出餐/);
  // Fast release crossing the crease and the portrait ticket strip.
  await drag([640,573],...(phone?[[608,532],[535,342]]:[]),'guest');
  await expectLabel(/一笔出餐\+1/,5000);await expectLabel(/初露锋芒/);await check(3,47);await shot('three-paid');
  await circle();await egg(true);await tap('scallion');await flip();await sauce();await tap('crisp');await deliver(false);
  await expectLabel(/双蛋同摊\+1/);await check(4,66);await shot('four-paid');
  const frame=await page.locator(phone?'#portrait':'#game').boundingBox();
  const close=await page.locator('#finish-intro').boundingBox();
  if(phone)assert.ok(close.y>=frame.y+frame.height*328/1360&&close.y+close.height<frame.y+frame.height*416/1360);
  else assert.ok(close.x+close.width<frame.x+frame.width*360/1280);
  if(continueShift){
   await expectLabel(/再连对 1 张/);await expectLabel(/绕圈摊白饼/);await shot('fifth');
   await circle(phone);await expectLabel(/拉回接住/);await page.waitForTimeout(220);await shot('catch-ready');
   assert.equal(await page.locator('#finish-intro').isVisible(),false);
   await kit.flipCatch(phone?1:-1);
   // Immediately fold to the guest. A fast flip can leave several seconds of raw batter.
   await drag([640,573],...(phone?[[608,532],[535,342]]:[]),'guest');
   await kit.pressWrap();
   await expectLabel(/回铲接饼\+2/,5100);await expectLabel(/街坊好评/);await expectLabel(/得福字/);
   await shot('five-paid');
   const fifth=await progress();
   assert.equal(fifth.wallet,81);assert.equal(fifth.recordStreak,5);
   assert.equal(fifth.events.spring,5);assert.equal(fifth.story.served,15);
   await click('finish-intro');const bill=page.locator('#day-receipt');await bill.waitFor();
   assert.match(await bill.innerText(),/新招奖励\s*\+¥5/);
   assert.match(await bill.innerText(),/其中回铲\s*\+¥2/);
   const special=phone!==swap?'egg':'crisp';
   assert.equal((await progress()).story.step,2);
   await click('special-'+(phone?'crisp':'egg'));await click('special-'+special);
   assert.equal((await progress()).story.signature,special);
   assert.equal(await page.locator('#special-'+special).getAttribute('aria-pressed'),'true');
   await shot('five-day');
   await click('open-day');await size();await circle();
   await egg();await tap('scallion');await flip();await sauce();
   // Forgot the crisp on Mr Li's regular order. Recover without losing the coat.
   await drag(...foldPath);await expectLabel(/点薄脆，展开补上/);await shot('li-missing');
   await tap('crisp');await drag(...foldPath);await expectLabel(/直接把饼拖给客人/);
   await drag([640,498],[590,416],'ticketTitle');
   await page.waitForTimeout(280);assert.equal((await progress()).wallet,81);
   await drag([646,515],[577,451],[540,378],'guest');
   await page.locator('#finish-intro').waitFor();
   const li=await progress();
   assert.equal(li.wallet,95);assert.equal(li.story.served,1);
   assert.ok(li.owned.includes('spring-reward'));await shot('li-paid');
   // No wait for a scheduled arrival. The next circle must be accepted now.
   await circle();assert.equal(await page.locator('#finish-intro').isVisible(),false);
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
   assert.equal(friend.story.served,1);assert.equal(friend.wallet,111);
   await shot('friend-paid');await shot('friend-'+special);
   console.log('PASS: '+kit.label+' fifth flip catch, ¥81, stamp, close, day two rescue, decoration, '+special+' special, ¥111');
   return;
  }
  await click('finish-intro');const receipt=page.locator('#day-receipt');await receipt.waitFor();
  assert.match(await receipt.innerText(),/新招奖励\s*\+¥3/);await shot('move-day');
  assert.equal((await progress()).story.step,2);
  console.log('PASS: '+kit.label+' four real handoffs, ¥13 → 30 → 47 → 66, optional moves, exceptions and day receipt');
 }catch(e){await shot('second-failure');console.error(await kit.rows());throw e;}
 finally{await kit.close();}
}

module.exports=async (browser,test='all')=>{
 if(!['all','wide','full','phone','opening','tianjin','first','second','guide','resume','after','swap'].includes(test))throw new Error('Unknown gameplay check '+test);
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
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{await module.exports(browser,process.argv[2]);}finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
