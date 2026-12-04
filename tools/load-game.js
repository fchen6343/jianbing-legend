// The builder supplies the URL and its uncompressed UTF-8 size.
async function loadGame(url, totalBytes) {
 const progress=document.querySelector('#loading-progress');
 const percent=document.querySelector('#loading-percent');
 try {
  const response=await fetch(url);
  if(!response.ok)throw new Error('Game download failed');
  let code;
  if(response.body){
   const reader=response.body.getReader();
   const decoder=new TextDecoder();
   const chunks=[];
   let received=0;
   for(;;){
    const {done,value}=await reader.read();
    if(done)break;
    received+=value.byteLength;
    chunks.push(decoder.decode(value,{stream:true}));
    const step=Math.min(90,Math.floor(90*received/totalBytes));
    progress.value=step;
    percent.textContent=step+'%';
   }
   chunks.push(decoder.decode());
   if(received!==totalBytes)throw new Error('Incomplete game download');
   code=chunks.join('');
  }else{
   code=await response.text();
   if(new TextEncoder().encode(code).byteLength!==totalBytes)throw new Error('Incomplete game download');
  }
  const script=document.createElement('script');
  script.textContent=code;
  document.head.append(script);
 }catch{
  document.querySelector('#loading-status').textContent='游戏加载失败，请刷新页面重试。';
 }
}
