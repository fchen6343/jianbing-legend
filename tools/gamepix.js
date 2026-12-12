// Used only by the GamePix export. The public and offline games have no SDK dependency.
(function connectGamePix(sdk){
 if(!sdk?.events?.on||!sdk.lifecycle)return;
 let paused=false,advertising=false,lastProgress=-1,started=false,loaded=false;
 const bridge={
  blocked:false,
  progress(value){
   if(loaded||value<=lastProgress)return;
   lastProgress=value;
   try{sdk.lifecycle.loading(value);}catch{console.warn('Progress reporting unavailable.');}
  },
  async ready(){
   try{await sdk.lifecycle.loaded();loaded=true;}
   catch{console.warn('The portal did not acknowledge loading.');}
  },
  start(){
   if(loaded&&!started){
    started=true;
    try{sdk.lifecycle.gameStart();}catch{console.warn('Start reporting unavailable.');}
   }
  },
  async betweenDays(){
   if(!loaded||!started||paused||advertising)return;
   advertising=true;update();
   try{await sdk.ads.interstitial();}
   catch{console.warn('No interstitial available.');}
   finally{advertising=false;update();}
  }
 };
 function update(){
  const blocked=paused||advertising;
  if(bridge.blocked===blocked)return;
  bridge.blocked=blocked;bridge.onBlock?.(blocked);
 }
 sdk.events.on('pause',()=>{paused=true;update();});
 sdk.events.on('resume',()=>{paused=false;update();});
 window.stallPortal=bridge;
 bridge.progress(0);
})(window.GamePix);
