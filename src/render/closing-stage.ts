import type {Game} from '../systems/game.hot.js';
import {regularCard,regularName,RegularId} from '../systems/regulars.js';
import {servicePlan} from '../systems/neighborhood.js';
import {photoPairs,pickedShot,printFee,shotName} from '../systems/route.js';
import {closingReport} from '../systems/closing.js';
import {moveTip} from '../systems/receipt.js';
import {paintBust,Pose} from './clay.hot.js';

const guestLooks:Record<RegularId,number>={li:2,mei:0,wang:1};

export function inkGuest(canvas:HTMLCanvasElement,portraits:HTMLImageElement,id:RegularId,pose:Pose){
 const c=canvas.getContext('2d');
 if(!c)return;
 const {width,height}=canvas;
 c.clearRect(0,0,width,height);
 paintBust(c,portraits,guestLooks[id],pose,width/2,0,width,height);
}

export function guestSpeech(box:HTMLElement,portraits:HTMLImageElement,id:RegularId,zh:boolean,words:string,pose:Pose='order'){
 let canvas=box.querySelector('canvas');
 if(!canvas){
  const line=box.querySelector('p')??document.createElement('p');
  box.innerHTML='<canvas width="232" height="221" aria-hidden="true"></canvas><div><b></b></div>';
  box.querySelector('div')!.append(line);
  canvas=box.querySelector('canvas')!;
 }
 inkGuest(canvas,portraits,id,pose);
 box.querySelector('b')!.textContent=regularName(id,zh);
 box.querySelector('p')!.textContent=words;
}

export function settingChoice(button:HTMLElement,label:string,value:string,on?:boolean){
 button.innerHTML='<span>'+label+'</span><b>'+value+'</b>';
 if(on!==undefined)button.setAttribute('aria-pressed',String(on));
}

export function closingGuest(g:Game,zh:boolean,record=false):{id:RegularId;line:string;pose:Pose}{
 const say=(cn:string,en:string)=>zh?cn:en;
 if(g.tutorial)return {id:'li',line:say('头一张，归我啦！','First one’s mine!'),pose:'happy'};
 if(g.rush){
  const best=g.rush.bestChain;
  const line=g.closedEarly?say('我把表停啦。','Clock’s stopped.'):
   record?say('这回可真快！','A new best!'):
   best>=2?say('连着 '+best+' 张没出错！',best+' right in a row!'):
   g.rush.correct?say('趁热，我先走啦！','Still hot! Gotta run!'):say('再陪你来一局。','One more run?');
  return {id:'wang',line,pose:g.closedEarly?'order':g.rush.correct?'happy':'watch'};
 }
 const {profile:p}=g;
 const {id}=regularCard(p,zh,g.regularDay);
 const {starCount}=closingReport(g,zh);
 const cheer:Record<RegularId,string>={
  li:say('我那桌全吃光了！','Clean plates all round!'),
  mei:say('这张得拍下来！','That’s a keeper!'),
  wang:say('还赶上了早班车！','Made the bus, too!')
 };
 const line=!g.served?say('明早我再来。','See you tomorrow.'):
  g.closedEarly?say('剩下的，明儿接着来。','Back for more tomorrow.'):
  g.newPhoto?say('拍到了！快看看。','We got the shot!'):
  starCount===3?cheer[id]:
  g.cleanServed<g.served?say('下回我帮你对单。','Let’s check the order.'):
  g.lost?say('明天我早些来。','I’ll come earlier.') :say('明早还在这儿吧？','Same time tomorrow?');
 const pose:Pose=!g.served?'order':starCount===3?'happy':g.cleanServed<g.served?'watch':'smell';
 return {id,line,pose};
}

export function nextShiftLine(g:Game,zh:boolean){
 const p=g.profile,plan=servicePlan(p),pick=pickedShot(p,plan);
 const say=(cn:string,en:string)=>zh?cn:en;
 if(!g.soldOut)return say('还剩 '+(plan.total-plan.done)+' 位，明天接着做。',(plan.total-plan.done)+' more to serve tomorrow.');
 if(pick)return say('说好啦，明早拍「'+shotName(pick,true)+'」！','Tomorrow’s shot is '+shotName(pick,false)+'.');
 if(plan.phase===3)return say('明早带同事来。哪款是咱们的招牌？','I’ll bring the crew. What’s your special?');
 if(plan.phase===5)return say('街坊都想尝尝，明天主打哪一款？','Which special should we try tomorrow?');
 if(plan.phase===7)return say('老李不赶车了。明天也给他留个座吧。','Save Mr Li a seat. No rush now.');
 const shots=photoPairs[plan.phase/2-1];
 if(shots){
  const reward=shots.every(s=>p.album?.shots.includes(s))?'':say(' 首拍 +¥',' First print +¥')+printFee;
  if(regularCard(p,zh,g.regularDay).id==='li')return say('明早给我拍哪招？','Which shot for me?')+reward;
  return say(plan.phase===2?'给老李拍哪招？':plan.phase===4?'哪招能让老李回头？':'老李最后一班，拍哪张？',
   plan.phase===2?'A shot for Mr Li?':plan.phase===4?'Make Mr Li look!':'One last photo?')+reward;
 }
 return say('明早见，老地方！','Same spot tomorrow!');
}

export function closingFigures(g:Game,zh:boolean){
 const say=(cn:string,en:string)=>zh?cn:en;
 const more=closingReport(g,zh);
 const rows:[string,string|number,'detail'?][]=[
  [say('出餐','Served'),g.served],
  [say('满意度','Rating'),g.ratings.length?g.satisfaction+'%':'—']
 ];
 const catches=g.catches*moveTip('catch');
 if(catches&&catches===g.movesEarned)rows.push([say('回铲接饼','Flip catch'),'+¥'+catches]);
 else if(g.movesEarned){
  rows.push([say('新招奖励','Move bonus'),'+¥'+g.movesEarned]);
  if(catches)rows.push([say('其中回铲','Incl. catches'),'+¥'+catches,'detail']);
 }
 if(g.newPhoto)rows.push([say('抓拍 · ','Photo · ')+shotName(g.newPhoto,zh),'+¥'+printFee]);
 rows.push([say('试算净利','Est. profit'),(more.profit<0?'−':'')+'¥'+Math.abs(more.profit)]);
 return rows;
}
