const assert=require('node:assert/strict');
const path=require('node:path');
const {chromium}=require('playwright-core');
const root=path.resolve(__dirname,'..');

async function benchmark(portrait){
 const [{Scene},{flipSeconds},{drawPortrait,portraitPoint},{Game},{freshProfile},{FlipReturn,rimSweep},helpers]=await Promise.all([
  import('./js/render/scene.hot.js'),import('./js/render/flex.hot.js'),import('./js/render/portrait.hot.js'),import('./js/systems/game.hot.js'),
  import('./js/systems/progress.js'),import('./js/ui.hot.js'),import('../tests/helpers.mjs')
 ]);
 const canvas=document.createElement('canvas'),phone=document.createElement('canvas');
 canvas.width=1280;canvas.height=720;phone.width=720;phone.height=1360;
 document.body.append(portrait?phone:canvas);
 const view=new Scene(canvas);
 await Promise.all([view.background,view.neighbors,view.kitchen,view.foodAtlas,view.hands,view.market,view.trayFood].map(i=>i.decode()));
 const raf=()=>new Promise(resolve=>requestAnimationFrame(resolve));
 const dt=1/60,rows=[];
 let blade=0,pose=null;
 const showBlade=view.drawBlade;
 view.drawBlade=function(side,sample){
  if(pose)throw new Error('Duplicate blade');
  pose={side,...sample};showBlade.call(this,side,sample);
 };
 const lift=view.drawBladeLift;
 view.drawBladeLift=function(...args){
  const t=performance.now();lift.apply(this,args);blade+=performance.now()-t;
 };
 function draw(g){
  view.draw(g,dt,portrait);
  if(portrait)drawPortrait(phone,view,g);
 }
 const screenWidth=phone.getBoundingClientRect().width;
 for(const mode of ['tap','catch','hold','auto','slow-left','slow-right','release']){
  view.returning=null;
  const profile=freshProfile();
  profile.flipperOn=profile.flipperOwned=mode==='auto';
  const g=new Game(()=>.3,profile);
  g.started=true;g.newCustomer();
  const slow=mode.startsWith('slow-')||mode==='release';
  const catchable=slow||mode==='catch'||mode==='hold',side=mode==='catch'||mode==='slow-left'?-1:1;
  g.target.recipe=catchable?{batter:1}:{batter:1,egg:2,scallion:1,cilantro:1};
  const p=g.cooking;
  g.addFood('batter');helpers.spreadBatter(p);
  if(!catchable){
   for(let i=0;i<2;i++)helpers.crackEgg(p,g.inventory);
   helpers.spreadEgg(p);
   g.addFood('scallion');g.addFood('cilantro');
  }
  if(!p.canFlip(g.requiredEggs,true))throw new Error('Failed to prepare '+mode);
  view.dragging=true;
  for(let i=0;i<6;i++){await raf();draw(g);}
  view.dragging=false;
  const point=x=>portrait?portraitPoint(g,
   Math.round(screenWidth*(.5+side*x/552))*720/screenWidth,585):{x:640+side*x,y:505};
  const first=point(226),start=slow?-18:-4;
  let gesture=null,previous=await raf(),prior=null;
  for(let i=mode==='auto'?0:slow?-32:-20;i<34;i++){
   if(i===start&&catchable){view.setBlade(p,first.x);view.lifting=true;}
   if(view.lifting)view.pointer=point(226-(i-start)*(slow?4:18));
   if(i===0){
    view.lifting=false;
    if(catchable){
     view.pointer=point(slow?149:0);
     gesture=FlipReturn.start(g,first,view.pointer);
     if(!gesture)throw new Error('Gesture missed the rim: '+mode);
    }
    if(mode!=='auto'&&!p.flip(g.requiredEggs))throw new Error('Flip rejected: '+mode);
   }else if(view.lifting&&rimSweep(first,view.pointer))throw new Error('Test crossed the rim early');
   if(mode==='release'&&i===6)gesture=null;
   if(gesture?.live(g)){
    const depth=slow?(i<=8?149:i<=19?149-(i-8)*10:Math.min(170,39+(i-19)*16)):
     mode==='catch'?Math.min(170,i*56):0;
    view.pointer=point(depth);
    if(gesture.advance(g,view.pointer))view.catchLanded(p,side);
   }
   g.tick(dt);
   view.returning=gesture?.live(g)?gesture:null;
   blade=0;pose=null;
   const startTime=performance.now();draw(g);
   const cpu=performance.now()-startTime,now=await raf();
   let reverse;
   if(slow&&gesture&&i>=0&&i<=19){
    if(!pose||!prior||pose.side!==side||pose.alpha<.99)throw new Error('Lost the blade: '+mode+' frame '+i);
    reverse=pose.depth-prior.depth;
    if(reverse>.001)throw new Error('Blade moved backwards by '+reverse+' in '+mode+' frame '+i);
    if(i>8&&reverse>=0)throw new Error('Blade stalled: '+mode+' frame '+i);
   }
   rows.push({mode,i,blade,cpu,gap:now-previous,reverse,flight:p.flippedFor<flipSeconds});
   prior=pose;previous=now;
  }
  const caught=mode==='catch'||mode.startsWith('slow-');
  if(p.stage!=='flipped'||(g.achievedMove==='catch')!==caught||
    (mode==='hold'&&!view.returning)||(mode==='release'&&pose))throw new Error('Unexpected outcome for '+mode);
 }
 return rows;
}

(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 try{
  console.log('Chrome',browser.version(),'· 6x CPU throttle · milliseconds per frame · fixed 60 Hz game time');
  for(const viewport of [{width:1280,height:720},{width:390,height:844},{width:320,height:640}]){
   const portrait=viewport.height>viewport.width,page=await browser.newPage({viewport});
   const errors=[]; const session=await page.context().newCDPSession(page);await session.send('Emulation.setCPUThrottlingRate',{rate:6});
   page.on('pageerror',e=>errors.push(e.message));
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
   const reverse=rows.filter(f=>f.reverse!==undefined).map(f=>f.reverse);
   assert.equal(reverse.length,46);
   assert.ok(Math.max(...reverse)<.5,'spatula jumped outward during an inward sweep');
   console.log(viewport.width+'×'+viewport.height,'· maximum unintended outward travel (px)',Math.max(0,...reverse).toFixed(3));
   const results=[];
   for(const [name,match] of Object.entries({
    ready:f=>f.i<0,launch:f=>f.i===0,flight:f=>f.i>0&&f.flight,settle:f=>f.i>0&&!f.flight
   })){
    const frames=rows.filter(match);
    const quantile=(key,q)=>+frames.map(r=>r[key]).sort((a,b)=>a-b)[Math.ceil(q*frames.length)-1].toFixed(3);
    results.push({name,frames:frames.length,blade50:quantile('blade',.5),blade95:quantile('blade',.95),
     scene95:quantile('cpu',.95),gap95:quantile('gap',.95),gapMax:quantile('gap',1),over25:frames.filter(r=>r.gap>25).length});
   }
   console.table(results);
   for(const f of rows.filter(f=>f.gap>25)){
    console.log('Long interval',f.mode,'frame',f.i,'gap',f.gap.toFixed(2),'scene',f.cpu.toFixed(2),'blade',f.blade.toFixed(2));
   }
   await page.close();
  }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
