// After npm run build, run with the same Chrome and playwright-core as check-service.
// Compare the delivered build with a synthetic atlas containing the optional plate.
// This measures the cost of transferring those bytes before play, not decoding the
// plate or downloading it on a separate connection. Timings are diagnostic only.
const assert=require('node:assert/strict'),fs=require('node:fs'),http=require('node:http'),zlib=require('node:zlib');
const {chromium}=require('playwright-core');
const html=fs.readFileSync('docs/index.html','utf8');
const spec=JSON.parse(html.match(/loadGame\((\{[^;]+\})\);<\/script>/)[1]);
const first=fs.readFileSync('docs/'+spec.art),script=fs.readFileSync('docs/'+spec.code);
const extra=fs.readFileSync('docs/'+spec.extras[0]);
const gzip=zlib.gzipSync(script);
const spec2={...spec,images:[...spec.images,extra.length]};
assert.equal(spec.extras.length,1);
let requested=[];
const server=http.createServer((request,response)=>{
 const route=request.url,path=route.split('/').pop();
 const both=route.startsWith('/both/');
 requested.push(route);
 function send(body,type='application/octet-stream',compressed=false){
  if(!Buffer.isBuffer(body))body=Buffer.from(body);
  response.writeHead(200,{'Cache-Control':'no-store','Content-Type':type,'Content-Length':body.length,...(compressed?{'Content-Encoding':'gzip'}:{})});
  response.end(body);
 }
 if(path==='')return send(zlib.gzipSync(both?html.replace(JSON.stringify(spec),JSON.stringify(spec2)):html),'text/html;charset=utf-8',true);
 if('./'+path===spec.art)return send(both?Buffer.concat([first,extra]):first);
 if('./'+path===spec.code)return send(gzip,'text/javascript',true);
 if('./'+path===spec.extras[0]){
  if(route.startsWith('/missing/')){response.writeHead(404);return response.end();}
  return send(extra,'image/webp');
 }
 response.writeHead(204);response.end();
});
(async()=>{
 await new Promise(done=>server.listen(0,'127.0.0.1',done));
 const browser=await chromium.launch({channel:'chrome',headless:true});
 const base='http://127.0.0.1:'+server.address().port+'/';
 const data={both:[],lazy:[]};
 async function run(mode,rate){
  const ctx=await browser.newContext({locale:'zh-CN',viewport:{width:390,height:844},hasTouch:true,isMobile:true});
  const page=await ctx.newPage(),cdp=await ctx.newCDPSession(page),errors=[];
  page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(10000);
  await cdp.send('Network.enable');await cdp.send('Network.setCacheDisabled',{cacheDisabled:true});
  if(rate)await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:70,downloadThroughput:rate*125000,uploadThroughput:rate*125000});
  await page.addInitScript(()=>{
   new MutationObserver((records,obs)=>{
    if(document.querySelector('#loading')?.hidden){
     window.readyStamp=performance.now();obs.disconnect();
    }
   }).observe(document,{attributes:true,attributeFilter:['hidden'],subtree:true});
  });
  requested=[];
  await page.goto(base+mode+'/');await page.waitForFunction(()=>window.readyStamp>0);
  const result=Math.round(await page.evaluate(()=>window.readyStamp));
  assert.ok(await page.locator('#first-pan').isVisible());
  assert.ok(requested.some(r=>r.endsWith('.bin')));
  assert.ok(!requested.some(r=>r.endsWith('.webp')),'No optional request before first input');
  if(mode==='missing'){
   const failed=page.waitForResponse(r=>r.url().endsWith('.webp')&&r.status()===404);
   await page.locator('#open-day').tap();await failed;
   await page.locator('#pause').tap();await page.locator('#end-day').tap();
   await page.locator('#day-receipt').waitFor();
   assert.ok(await page.locator('#open-day').isVisible());
  }
  assert.deepEqual(errors,[]);await ctx.close();return result;
 }
 try{
  console.log('First artwork, uncompressed script, gzip script, plate',first.length,script.length,gzip.length,extra.length);
  await run('missing',0);console.log('PASS: plate deferred until input. A missing plate allows opening and settling.');
  // Alternate the two conditions to distribute warm-up and scheduling effects.
  for(const mode of ['lazy','both','both','lazy','both','lazy','lazy','both','lazy','both']){
   const ms=await run(mode,5);
   console.log(mode,ms);data[mode].push(ms);
  }
  const median=a=>a.slice().sort((a,b)=>a-b)[Math.floor(a.length/2)];
  console.log('5 Mb/s, 70 ms, cold medians:',median(data.both),median(data.lazy),'delta',median(data.both)-median(data.lazy));
  fs.mkdirSync('output',{recursive:true});
  fs.writeFileSync('output/load-audit.json',JSON.stringify({data,first:first.length,script:script.length,gzip:gzip.length,extra:extra.length},null,2));
 }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1})
