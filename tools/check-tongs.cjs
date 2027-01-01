const {chromium}=require('playwright-core'),fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path');
fs.mkdirSync('output/playwright',{recursive:true});
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
 for(const [w,h,locale,mode,n,auto,pick=.92,reduce=false] of [[1280,720,'zh-CN','classic',5,false],[390,844,'zh-CN','classic',5,false],[320,568,'en-US','tianjin',5,false],[568,320,'en-US','classic',5,false],[390,844,'en-US','classic',3,true],[844,390,'en-US','tianjin',2,true],
  [1280,720,'en-US','classic',5,true,.1],[1280,720,'zh-CN','classic',5,false,.1],[1024,768,'zh-CN','classic',3,false,.45],
  [320,568,'zh-CN','classic',5,false,.1],[360,640,'zh-CN','tianjin',3,false,.45],[375,667,'zh-CN','classic',5,false,.1,true],
  [640,360,'en-US','classic',5,false,.45,true],[480,300,'en-US','classic',5,false,.45]]){
  const tall=w<h,tag='output/playwright/'+w+'-'+(auto?'auto':'hand')+(pick===.92?'':'-'+pick);
  const ctx=await browser.newContext({viewport:{width:w,height:h},hasTouch:tall,isMobile:tall,locale,reducedMotion:reduce?'reduce':'no-preference'});
  const page=await ctx.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(6000);
  await page.route('**/*',route=>{
   const url=new URL(route.request().url());
   if(url.host!=='localhost'||!url.pathname.startsWith('/dist/'))return route.abort();
   const file=path.join(process.cwd(),url.pathname);
   return route.fulfill({path:file});
  });
  await page.goto('http://localhost/dist/index.html');await page.locator('#loading').waitFor({state:'hidden'});
  await page.evaluate(({auto,n,mode})=>{
   const swatter=auto?['swatter']:[];
   localStorage.setItem('jianbing-legend:progress',JSON.stringify({version:1,days:9,story:{step:6,served:0,signature:'crisp'},mode,wallet:200,shop:n>3,panCount:3,owned:['sign','awning'],equipped:['sign','awning'],kitchenEnabled:swatter,kitchenOwned:swatter}));
  },{auto,n,mode});
  await page.reload();await page.locator('#loading').waitFor({state:'hidden'});
  await page.evaluate(async ({n,pick})=>{
   const {Game}=await import('./js/systems/game.hot.js');const tick=Game.prototype.tick;
   window.clawGeometry=(await import('./js/ui.hot.js')).clawGeometry;
   Game.prototype.tick=function(){
    if(window.g)return;
    window.g=this;this.random=()=>pick;
    for(let i=0;i<n&&this.customers.length<n;i++)this.newCustomer();
    if(this.customers.length!==n)throw new Error('Fixture needs '+n+' customers');
    this.theftIn=.8;
    window.advance=s=>{while(s>1e-7){let d=Math.min(s,.025);tick.call(this,d);s-=d;}};
   };
  },{n,pick});
  await page.locator('#open-day').click();await page.waitForFunction(()=>window.g);await page.waitForTimeout(230);
  async function move(sec,suffix){
   const status=await page.evaluate(({sec})=>{window.advance(sec);const {theft,clawTell,snack,next,inventory}=window.g;return {theft,clawTell,snack,next,stock:inventory.stock};},{sec});
   await page.waitForTimeout(80);await page.screenshot({path:tag+'-'+suffix+'.png'});return status;
  }
  const before=await move(.44,'peek');assert.ok(before.clawTell);
  const arm=await move(.535,'arm');assert.equal(arm.theft.customer,before.clawTell.customer);
  const r=await page.locator(tall?'#portrait':'#game').boundingBox();
  async function click(x,y){
   const px=r.x+r.width*x/(tall?720:1280),py=r.y+r.height*y/(tall?1360:720);
   if(tall)await page.touchscreen.tap(px,py);else await page.mouse.click(px,py);
  }
  if(!auto){
   for(let i=0;i<n;i++){
    const x=n>3?373+i*137:445+i*190;
    await click(tall?(x-280)*.72:x,tall?188:248);
    assert.equal(await page.evaluate(()=>g.target.id),i+1);
    assert.ok(!await page.evaluate(()=>g.theft.slapped));
   }
   const grip=await move(1.66,'grip');assert.equal(grip.theft.carried,2);
   const {x,y}=await page.evaluate(({mode,tall,reduce})=>{
    const target=g.theft.food;
    const phone=(mode==='classic'?{ham:[15,1106,165],crisp:[540,983,165],scallion:[15,983,165]}:{youtiao:[403,1229,264],crisp:[53,1229,264],scallion:[53,1106,264]})[target];
    const box=tall?{x:phone[0],y:phone[1],w:phone[2],h:80}:undefined;
    const loc=clawGeometry(g,box,reduce);
    g.cooking.stage='flipped';return {x:loc.tx,y:loc.ty};
   },{mode,tall,reduce});
   await click(x,y);
   assert.equal(await page.evaluate(()=>g.cooking.ingredients[g.theft.food]),1);
   assert.equal(await page.evaluate(()=>g.theft.slapped),false);
   before.stock[arm.theft.food]--;
   const up=await move(.34,'up');assert.equal(up.theft.carried,2);
   await click(tall?588:442,tall?362:49);
  }else await move(.28,'swat');
  const slap=await move(.115,'slap');assert.ok(slap.theft.slapped);
  const done=await move(.7,'done');assert.equal(done.theft,null);assert.deepEqual(done.stock,before.stock);
  if(!auto){
   await page.evaluate(()=>{g.theftIn=.3;g.random=()=>.1;});
   const next=await move(.6,'other');assert.notEqual(next.theft.customer,arm.theft.customer);
   const stolen=await move(2.94,'snack');assert.equal(stolen.snack.customer,next.theft.customer);
   assert.equal(stolen.stock[next.theft.food],before.stock[next.theft.food]-2);
  }
  assert.deepEqual(errors,[]);console.log('PASS',w,h,mode,n,auto?'auto':'manual','actor',before.clawTell.customer,'food',arm.theft.food);
  await ctx.close();
 }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
