const assert=require('node:assert/strict');

async function checkControls(page,selectors){
 const bad=await page.evaluate(items=>{
  const {width,height,offsetLeft:x,offsetTop:y}=visualViewport;
  return items.filter(selector=>{
   const el=document.querySelector(selector);
   if(!el)return true;
   const r=el.getBoundingClientRect();
   return r.width<1||r.height<1||r.left<x-.5||r.top<y-.5||r.right>x+width+.5||r.bottom>y+height+.5||
    !el.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2));
  });
 },selectors);
 assert.deepEqual(bad,[],JSON.stringify(page.viewportSize())+' blocked controls '+bad.join(' '));
}

module.exports=checkControls;
