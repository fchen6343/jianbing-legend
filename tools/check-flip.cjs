// npm run build first, then node tools/check-flip.cjs with playwright-core + Chrome.
// Exercise the compiled renderer and real game transitions at fixed 60 Hz steps.
// RAF gaps reflect this browser and machine. Timing is diagnostic, not a CI gate.
const assert=require('node:assert/strict');
const path=require('node:path');
const {chromium}=require('playwright-core');
const root=path.resolve(__dirname,'..');

async function benchmark(portrait){
 const [{Scene},{drawPortrait},{Game},{freshProfile},{FlipReturn},helpers]=await Promise.all([
  import('./js/render/scene.js'),import('./js/render/portrait.js'),import('./js/systems/game.js'),
  import('./js/systems/progress.js'),import('./js/ui.js'),import('../tests/helpers.mjs')
 ]);
 const canvas=document.createElement('canvas'),phone=document.createElement('canvas');
 canvas.width=1280;canvas.height=720;phone.width=720;phone.height=1360;
 document.body.append(portrait?phone:canvas);
 const view=new Scene(canvas);
 await Promise.all([view.background,view.neighbors,view.kitchen,view.foodAtlas,view.hands,view.market,view.trayFood].map(i=>i.decode()));
 const raf=()=>new Promise(resolve=>requestAnimationFrame(resolve));
 const dt=1/60,rows=[];
 let blade=0;
 const lift=view.drawBladeLift;
 view.drawBladeLift=function(...args){
  const t=performance.now();lift.apply(this,args);blade+=performance.now()-t;
 };
 function draw(g){
  view.draw(g,dt,portrait);
  if(portrait)drawPortrait(phone,view,g);
 }
 for(const mode of ['tap','catch','hold','auto']){
  const profile=freshProfile();
  profile.flipperOn=profile.flipperOwned=mode==='auto';
  const g=new Game(()=>.3,profile);
  g.started=true;g.newCustomer();
  const catchable=mode==='catch'||mode==='hold',side=mode==='catch'?-1:1;
  g.target.recipe=catchable?{batter:1}:{batter:1,egg:2,scallion:1,cilantro:1};
  const p=g.cooking;
  g.addFood('batter');helpers.spreadBatter(p);
  if(!catchable){
   for(let i=0;i<2;i++)helpers.crackEgg(p,g.inventory);
   helpers.spreadEgg(p);
   g.addFood('scallion');g.addFood('cilantro');
  }
  if(!p.canFlip(g.requiredEggs,true))throw new Error('Failed to prepare '+mode);
  // Warm up the rest of the scene with the spreader still in hand.
  view.dragging=true;
  for(let i=0;i<6;i++){await raf();draw(g);}
  view.dragging=false;
  const point=x=>({x:640+side*x,y:505});
  let gesture=null,previous=await raf();
  for(let i=mode==='auto'?0:-20;i<34;i++){
   if(i===-4&&catchable){view.setBlade(p,point(226).x);view.lifting=true;}
   if(view.lifting)view.pointer=point(226-(i+4)*18);
   if(i===0){
    view.lifting=false;
    if(catchable)gesture=FlipReturn.start(g,point(226),point(0));
    if(mode==='auto')g.tick(dt);
    else p.flip(g.requiredEggs);
   }else g.tick(dt);
   if(gesture?.live(g)){
    view.pointer=point(mode==='catch'?Math.min(170,i*56):0);
    if(gesture.advance(g,view.pointer))view.catchLanded(p,side);
   }
   view.returning=gesture?.live(g)?gesture:null;
   blade=0;
   const start=performance.now();draw(g);
   const cpu=performance.now()-start,now=await raf();
   rows.push({mode,i,blade,cpu,gap:now-previous});
   previous=now;
  }
  if(p.stage!=='flipped'||(g.achievedMove==='catch')!==(mode==='catch')||
    (mode==='hold'&&!view.returning))throw new Error('Unexpected outcome for '+mode);
 }
 return rows;
}

(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 try{
  console.log('Chrome',browser.version(),'· 6x CPU throttle · milliseconds per frame · fixed 60 Hz game time');
  for(const portrait of [false,true]){
   const page=await browser.newPage({viewport:portrait?{width:390,height:844}:{width:1280,height:720}});
   const errors=[]; const session=await page.context().newCDPSession(page);await session.send('Emulation.setCPUThrottlingRate',{rate:6});
   page.on('pageerror',e=>errors.push(e.message));
   // Serve only local build artifacts and test helpers. No network or player save.
   await page.route('**/*',route=>{
    const url=new URL(route.request().url());
    if(url.origin!=='http://localhost')return route.abort();
    if(url.pathname==='/dist/bench')return route.fulfill({contentType:'text/html',
     headers:{'Cross-Origin-Opener-Policy':'same-origin','Cross-Origin-Embedder-Policy':'require-corp'},
     body:'<!doctype html><style>body{margin:0}canvas{width:100%}</style>'});
    if(!/^\/(dist\/(assets|js)\/|tests\/helpers\.mjs$)/.test(url.pathname))return route.abort();
    return route.fulfill({path:path.join(root,url.pathname)});
   });
   await page.goto('http://localhost/dist/bench');
   const rows=await page.evaluate(benchmark,portrait);
   assert.deepEqual(errors,[]);
   console.log(portrait?'Portrait canvas':'Landscape canvas');
   const results=[];
   for(const [name,match] of Object.entries({
    ready:f=>f.i<0,launch:f=>f.i===0,flight:f=>f.i>0&&f.i<23,settle:f=>f.i>=23
   })){
    const frames=rows.filter(match);
    const quantile=(key,q)=>+frames.map(r=>r[key]).sort((a,b)=>a-b)[Math.ceil(q*frames.length)-1].toFixed(3);
    results.push({name,frames:frames.length,blade50:quantile('blade',.5),blade95:quantile('blade',.95),
     scene95:quantile('cpu',.95),gap95:quantile('gap',.95),gapMax:quantile('gap',1),over25:frames.filter(r=>r.gap>25).length});
   }
   console.table(results);
   await page.close();
  }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
