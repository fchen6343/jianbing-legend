const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true,args:['--no-sandbox']});
 try{
  const page=await browser.newPage({locale:'zh-CN',viewport:{width:960,height:540}});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(8000);
  await page.goto('http://127.0.0.1:8123/docs/');
  await page.locator('#loading').waitFor({state:'hidden'});
  await page.locator('#settings-open').click();await page.locator('#language').click();
  assert.equal(await page.locator('#settings-title').textContent(),'Settings');
  await page.locator('#language').click();await page.locator('#sound').click();await page.locator('#settings-close').click();
  await page.evaluate(()=>localStorage.setItem('jianbing-legend:progress',JSON.stringify({version:1,wallet:500,days:2,tutorial:true})));
  await page.reload();await page.locator('#loading').waitFor({state:'hidden'});
  await page.locator('#hub-open').click();
  for(const id of ['learn','settings-open'])assert.equal(await page.locator('#'+id).isVisible(),false);
  await page.getByRole('button',{name:'返回主菜单'}).click();assert.ok(await page.locator('#learn').isVisible());
  await page.locator('#hub-open').click();await page.locator('#mode-open').click();
  await page.locator('#mode-options [data-mode=tianjin]').click();await page.locator('#mode-close').click();
  await page.locator('#shop-open').click();await page.locator('#shop-close').click();
  await page.locator('#equipment-open').click();
  for(const id of ['pan2','rotor','flipper','heavyPlate','supplyCart','meteredBrush']){
   await page.locator('[data-slot="'+id+'"]').click();
   const purchase=page.locator('[data-confirm=buy][data-target="'+id+'"]');
   assert.equal(await purchase.isEnabled(),true);
   await purchase.click();
   assert.equal(await page.locator('[data-slot="'+id+'"]').getAttribute('data-state'),'active');
  }
  await page.locator('#brush-dose').selectOption('3');await page.locator('#equipment-close').click();
  const profile=await page.evaluate(()=>JSON.parse(localStorage.getItem('jianbing-legend:progress')));
  assert.equal(profile.wallet,52);assert.equal(profile.brushSetting,3);assert.equal(profile.kitchenEnabled.length,3);assert.equal(profile.panCount,2);assert.ok(profile.rotorOn&&profile.flipperOn);
  await page.locator('#open-day').click();await page.locator('#pans button').first().waitFor();
  assert.ok(!await page.locator('#mode-open').isVisible());assert.ok(!await page.locator('#shop-open').isVisible());
  await page.locator('[data-pan="1"]').click();assert.equal(await page.locator('[data-pan="1"]').getAttribute('aria-pressed'),'true');
  await page.locator('#pause').click();await page.locator('#pause-settings').click();await page.locator('#settings-close').click();await page.locator('#end-day').click();
  await page.locator('#lobby-title').filter({hasText:'今日收摊'}).waitFor();
  await page.goto('http://127.0.0.1:8123/dist/');await page.locator('#loading').waitFor({state:'hidden'});await page.locator('#open-day').click();
  await page.evaluate(async()=>{
   const [{Scene},{Game,foods,stockCapacity},{stationRect}]=await Promise.all([import('/dist/js/render/scene.js'),import('/dist/js/systems/game.js'),import('/dist/js/ui.js')]);
   const c=document.createElement('canvas');c.width=1280;c.height=720;
   const view=new Scene(c);await Promise.all([view.market,view.trayFood,view.background,view.neighbors,view.foodAtlas,view.kitchen,view.hands].map(a=>a.decode()));
   const game=new Game();game.started=true;game.newCustomer();view.draw(game,0);
   const portions=foods.map(([id],i)=>{
    const r=stationRect(i),cx=r.x+r.w/2,cy=r.y+r.h/2;
    const hit=view.hits.filter(h=>cx>=h.x&&cx<h.x+h.w&&cy>=h.y&&cy<h.y+h.h).pop();
    if(hit?.id!=='food:'+id)throw Error('Blocked ingredient '+id);
    return {id,r};
   });
   // Compare the actual tray pixels. Guests, the street and guidance arrows
   // also move behind and above the trays, even in a zero-length frame.
   function samples(){
    return portions.map(({id})=>{
     const {tile}=view.counter.tiles.get(id);
     return tile.getContext('2d').getImageData(0,0,tile.width,tile.height).data;
    });
   }
   // Repeated reads of a static canvas can differ by one unit per channel.
   const changed=(a,b)=>a.some((v,k)=>Math.abs(v-b[k])>2);
   const full=samples();
   for(const {id} of portions)game.inventory.stock[id]=stockCapacity(id)/2;
   view.draw(game,0);const before=samples();
   view.draw(game,.26);const moving=samples();
   view.draw(game,.5);const half=samples();
   for(const {id} of portions)game.inventory.stock[id]=0;
   view.draw(game,0);view.draw(game,.7);const empty=samples();
   for(let i=0;i<portions.length;i++){
    const id=portions[i].id;
    if(changed(before[i],full[i])||!changed(moving[i],full[i])||!changed(moving[i],half[i])||!changed(half[i],empty[i]))throw Error('Stock animation: '+id);
   }
  });
  await page.evaluate(async()=>{
   const [{Scene},{Cooking,Inventory,eggAreas}]=await Promise.all([import('/dist/js/render/scene.js'),import('/dist/js/systems/game.js')]);
   const ca=document.createElement('canvas');ca.width=1280;ca.height=720;const view=new Scene(ca),ctx=ca.getContext('2d');
   for(const enabled of [false,true]){
    const p=new Cooking(enabled,false,.62),stock=new Inventory();
    p.stage='flipped';p.add('sweet',stock);
    const stroke=(a,b,y)=>{p.endStroke();p.beginBrush(a,y);p.drag(b,y,Math.abs(b-a));};
    const paint=()=>{ctx.clearRect(0,0,1280,720);view.drawSauce(p);};
    const pixel=(x,y)=>Array.from(ctx.getImageData(x,y,1,1).data);
    stroke(522,608,467);paint();
    const first=pixel(570,467)[3];
    stroke(530,740,536);const partial=p.sauce;
    for(let i=0;i<8;i++)stroke(530,740,536);
    paint();const dry=pixel(570,467);
    if(!first||!dry[3]||(!enabled&&Math.abs(first-dry[3])>2)||(enabled&&(dry[3]>=first||p.brushLimit!==.62)))throw Error('Brush deposit or metered return');
    if(!(partial>0&&partial<1)||p.sauce!==partial||p.ingredients.sweet!==1)throw Error('Same spot should not fill the pancake or add sauce');
    p.add('chili',stock);paint();
    if(pixel(570,467).some((v,i)=>Math.abs(v-dry[i])>3))throw Error('Picking another brush recolored a previous stroke');
    stroke(522,608,467);paint();
    const red=pixel(570,467);
    if(red[0]<=dry[0])throw Error('Fresh chili stroke did not change color');
    if(!p.selectSauce('sweet')||stock.stock.sweet!==7)throw Error('Reloading a brush spent stock');
    stroke(500,798,502);stroke(482,798,458);stroke(785,495,548);paint();
    if(p.sauce!==1||eggAreas.some(({x,y})=>!pixel(Math.round(x),Math.round(y))[3]))throw Error('Full coating must also cover the rim on the canvas');
   }
  });
  await page.evaluate(async()=>{const {Game}=await import('/dist/js/systems/game.js');const tick=Game.prototype.tick;Game.prototype.tick=function(dt){Game.prototype.tick=tick;this.time=.01;return tick.call(this,dt);};});
  await page.locator('#lobby-title').filter({hasText:'今日收摊'}).waitFor();await page.locator('#equipment-open').click();await page.locator('#equipment-close').click();
  await page.locator('#open-day').click();assert.ok(!await page.locator('#lobby').isVisible());
  assert.deepEqual(errors,[]);console.log('PASS: released shell, settings, mode, purchases, pan switching, pause, settlement and next day');
  await page.close();
  await require(process.cwd()+'/tools/check-service.cjs')(browser);
  await require(process.cwd()+'/tools/check-gameplay.cjs')(browser,'phone');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
