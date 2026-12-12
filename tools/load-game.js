// Transfer art and code concurrently. The art URL stays valid across code-only updates.
async function loadGame({code,art,codeSize,images}) {
 const progress=document.querySelector('#loading-progress');
 const percent=document.querySelector('#loading-percent');
 const status=document.querySelector('#loading-status');
 let chinese=true;
 if(globalThis.navigator){
  const system=navigator.language;
  let saved=null;
  try{saved=localStorage.getItem('jianbing-legend:language');}catch{}
  chinese=saved==='zh'||(saved!=='en'&&/^zh(-|$)/i.test(system));
 }
 if(!chinese){status.textContent='Loading the stall…';progress.setAttribute('aria-label','Loading progress');}
 const artSize=images.reduce((sum,n)=>sum+n,0);
 let received=0;
 function advance(n){
  received+=n;
  const step=Math.min(90,Math.floor(90*received/(codeSize+artSize)));
  if(progress.value!==step){progress.value=step;percent.textContent=step+'%';globalThis.stallPortal?.progress(step);}
 }
 async function read(url,size){
  const response=await fetch(url);
  if(!response.ok)throw new Error('Download failed');
  const bytes=new Uint8Array(size);
  if(!response.body){
   const data=new Uint8Array(await response.arrayBuffer());
   if(data.length!==size)throw new Error('Unexpected file size');
   advance(size);return data;
  }
  const reader=response.body.getReader();
  let offset=0;
  for(;;){
   const {value,done}=await reader.read();
   if(done)break;
   bytes.set(value,offset);offset+=value.length;advance(value.length);
  }
  if(offset!==size)throw new Error('Incomplete download');
  return bytes;
 }
 try{
  const [source,atlas]=await Promise.all([read(code,codeSize),read(art,artSize)]);
  let offset=0;
  const script=document.createElement('script');
  script.stallArt=images.map(size=>{
   const slice=atlas.subarray(offset,offset+size);offset+=size;
   return URL.createObjectURL(new Blob([slice],{type:'image/webp'}));
  });
  script.textContent=new TextDecoder().decode(source);
  document.head.append(script);
 }catch{
  status.textContent=chinese?'游戏加载失败，点击重试。':'Could not load the game. Try again.';
  const retry=document.querySelector('#retry');
  if(retry){retry.hidden=false;retry.textContent=chinese?'重新加载':'Retry';retry.onclick=()=>location.reload();}
 }
}
