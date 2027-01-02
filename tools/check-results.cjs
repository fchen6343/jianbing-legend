const assert=require('node:assert/strict');
const checkControls=require('./check-controls.cjs');

async function inspectResults(page,round='shift'){
 const report=page.locator('#lobby');
 const location=round+' '+JSON.stringify(page.viewportSize());
 assert.equal(await page.locator('#game-shell').getAttribute('data-round'),round);
 const active=await report.locator('button:visible').evaluateAll(nodes=>nodes.map(n=>n.id?'#'+n.id:'[data-shot="'+n.dataset.shot+'"]'));
 await checkControls(page,['#home-open',...active]);
 const overflow=await report.evaluate(el=>[el,...el.querySelectorAll('#score-sheet,#lobby-title,button,p')].filter(n=>
  n.offsetWidth&&(n.scrollWidth>n.clientWidth+2||getComputedStyle(n).overflowY!=='visible'&&n.scrollHeight>n.clientHeight+2)).map(n=>n.id||n.tagName));
 assert.deepEqual(overflow,[],location+' clipped results');
 assert.equal(await report.locator('#ledger-open .stall-icon:visible').count(),round==='shift'?3:0);
 assert.equal(await report.locator('#day-receipt').isVisible(),round!=='lesson');
 assert.equal(await report.locator('#rush-start').isVisible(),round==='rush');
 const host=report.locator('#shift-face');
 assert.ok(await host.isVisible(),location+' missing guest');
 assert.ok(await host.evaluate(el=>el.getContext('2d').getImageData(125,124,1,1).data[3]>0));
}

async function inspectSizes(page,round,shot){
 const previous=page.viewportSize();
 await page.locator('#lobby').evaluate(async el=>{
  await Promise.allSettled(el.getAnimations({subtree:true}).filter(a=>a.effect.getTiming().iterations!==Infinity).map(a=>a.finished));
 });
 for(const [width,height] of [[320,568],[390,844],[568,320],[844,390],[1280,720]]){
  await page.setViewportSize({width,height});
  await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
  if(shot)await shot(round+'-'+width);
  await inspectResults(page,round);
 }
 await page.setViewportSize(previous);
}
module.exports={inspectResults,inspectSizes};

