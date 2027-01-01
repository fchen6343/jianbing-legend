import type {Cooking,Food,Game} from '../systems/game.hot.js';
import type {Rect} from '../ui.hot.js';
import {stockContact} from './counter.hot.js';

export type Solid=Exclude<Food,'scallion'|'cilantro'|'sesame'|'sweet'|'chili'|'batter'|'egg'>;
type Pinch='scallion'|'cilantro'|'sesame';
type Dry=Solid|Pinch;
type Spot={x:number;y:number};
type Spread={x:number;y:number;reverse:boolean;row?:{source:Segment[];output:Segment[]}};
type Tap=Spot&{phone:boolean};
type Carry={
 dish:Cooking;id:Dry;slot:number;stock:number;under:boolean;times:number[];
 at:number;travel:number;touch?:Tap;finger?:Tap;from?:Tap;hover?:Tap;still?:boolean;
};
const placed=new WeakMap<Cooking,Map<Food,Spread[]>>();
const insideIron=(p?:Spot)=>!!p&&((p.x-640)/208)**2+((p.y-502)/96)**2<=1;
const pinch=(id:Dry):id is Pinch=>id==='scallion'||id==='cilantro'||id==='sesame';
const boundPlate=(x:number,max:number)=>Math.max(-max,Math.min(max,x));
const platingEase=(v:number)=>{const t=Math.min(1,Math.max(0,v));return t*t*(3-2*t);};

export function placeOnIron(dish:Cooking,id:Solid,slot:number,point?:Spot,reverse=false){
 let marks=placed.get(dish);
 if(!marks&&!point)return;
 if(!marks){marks=new Map();placed.set(dish,marks);}
 const portions=marks.get(id)??[];
 if(!point){delete portions[slot];return;}
 portions[slot]={x:boundPlate((point.x-640)*.42,54),y:boundPlate((point.y-502)*.58,35),reverse};
 marks.set(id,portions);
}

type Segment=Spot&{w:number;h:number;angle:number};
export function positioned<T extends Segment>(dish:Cooking,id:Solid,slot:number,pieces:T[]):T[]{
 const spread=placed.get(dish)?.get(id)?.[slot];
 if(!spread)return pieces;
 if(spread.row?.source===pieces)return spread.row.output as T[];
 const boxes=pieces.map(({angle,w,h})=>{
  const cs=Math.abs(Math.cos(angle)),sn=Math.abs(Math.sin(angle));
  return {hw:(cs*w+sn*h)/2,hh:(cs*h+sn*w)/2};
 });
 const fits=(x:number,y:number,i:number)=>{
  const {hw,hh}=boxes[i];
  return ((Math.abs(x)+hw)/201)**2+((Math.abs(y)+hh)/87)**2<=1;
 };
 let lo=0,hi=1;
 const fitsRow=(s:number)=>pieces.every(({x,y},i)=>fits((x-640)*.8+spread.x*s,(y-502)*.48+spread.y*s,i));
 if(fitsRow(1))lo=1;
 else for(let i=0;i<9;i++){const mid=(lo+hi)/2;if(fitsRow(mid))lo=mid;else hi=mid;}
 const result=pieces.map(piece=>({...piece,x:640+(piece.x-640)*.8+spread.x*lo,y:502+(piece.y-502)*.48+spread.y*lo}));
 if(spread.reverse)result.reverse();
 spread.row={source:pieces,output:result};
 return result;
}

export function trayRequest(g:Game,id:Food){
 const p=g.cooking,c=g.target;
 if(!c||!g.started||g.ended||g.paused||p.stage==='bagged'||(id==='cilantro'&&c.noCilantro))return 0;
 const want=(c.recipe[id]||0)-(p.ingredients[id]||0)-(id==='egg'&&p.heldEgg?1:0);
 if(want<1||p.heldEgg)return 0;
 if(id==='batter')return p.stage==='empty'?1:0;
 if(p.stage==='egg')return ['egg','scallion','cilantro','sesame'].includes(id)?want:0;
 if(p.stage==='flipped')return id==='egg'?0:want;
 return p.stage==='folded'&&g.foldOmissions.includes(id)?want:0;
}

export function paintTrayPin(ctx:CanvasRenderingContext2D,g:Game,id:Food,r:Rect,phone:boolean){
 const count=trayRequest(g,id);
 if(!count)return;
 const r0=phone?16:12,x=r.x+r0*.95,y=r.y+r0*.87,low=g.inventory.stock[id]<count;
 ctx.save();ctx.translate(x,y);
 ctx.beginPath();ctx.arc(0,2,r0,0,Math.PI*2);ctx.fillStyle='#41221087';ctx.fill();
 ctx.beginPath();ctx.arc(0,0,r0,0,Math.PI*2);ctx.lineWidth=phone?2.8:2;
 ctx.fillStyle=low?'#ab341d':'#175c49';ctx.fill();ctx.strokeStyle='#fff2bb';ctx.stroke();
 ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.fillStyle='#fff8d3';ctx.font='bold '+(phone?22:16)+'px system-ui,sans-serif';
 ctx.fillText(low?'!':String(count),0,.6);
 ctx.restore();
}

export function servingArc(start:Spot,end:Spot,time:number,hand=false){
 const u=Math.max(0,Math.min(1,time)),t=platingEase(u),air=4*t*(1-t);
 const range=Math.hypot(start.x-end.x,start.y-end.y);
 const lift=air*(hand?13:Math.min(96,range*.23+8));
 return {x:start.x+(end.x-start.x)*t,y:start.y+(end.y-start.y)*t-lift,lift,t};
}

type Landing={x:number;y:number;w:number;h:number;angle:number;variant:number;mirror:boolean;bend:number};
export type TrayLayout={tray:(id:Food)=>Rect|undefined;toScreen:(p:Spot)=>Spot;sx:number;sy:number};
type Prepare=(id:Solid,slot:number)=>{delay:number;pieces:Landing[]};
type Paint=(id:Dry,w:number,h:number,variant:number,bend:number)=>void;

export class TrayPass {
 private active:Carry[]=[];
 private inHand?:Carry;
 take(g:Game,id:Food,clock:number,times:number[],touch?:Tap,still=false){
  if(id==='batter'||id==='egg'||id==='sweet'||id==='chili')return;
  const dish=g.cooking,slot=(dish.ingredients[id]??0)-1;
  if(slot<0)return;
  const replaced=(p:Carry)=>p.dish===dish&&p.id===id&&p.slot===slot;
  if(this.inHand&&replaced(this.inHand))this.inHand=undefined;
  if(this.active.length)this.active=this.active.filter(p=>!replaced(p));
  const dry=!pinch(id);
  if(dry)placeOnIron(dish,id,slot);
  const pass:Carry={dish,id,slot,times,at:clock,travel:dry?.194:.144,
   under:dish.stage==='egg',stock:g.inventory.stock[id]+1,touch:dry?touch:undefined};
  if(still){
   times[slot]=clock-1;
   if(pass.touch){pass.still=true;this.inHand=pass;}
   return !!pass.touch;
  }
  times[slot]=pass.touch?Infinity:clock+pass.travel;
  if(pass.touch)this.inHand=pass;
  this.active.push(pass);
  return !!pass.touch;
 }
 move(dish:Cooking,touch:Tap,point?:Spot){
  const pass=this.inHand;
  if(!pass?.touch||pass.dish!==dish||pass.touch.phone!==touch.phone)return;
  if(!pass.finger&&Math.hypot(touch.x-pass.touch.x,touch.y-pass.touch.y)<(touch.phone?17:10))return;
  pass.finger=touch;
  if(pass.still&&!pinch(pass.id)&&insideIron(point))placeOnIron(dish,pass.id,pass.slot,point,pass.touch.x>touch.x);
 }
 release(dish:Cooking,clock:number,point?:Spot){
  const pass=this.inHand;
  this.inHand=undefined;
  if(!pass||pinch(pass.id))return;
  if(pass.still){
   if(pass.finger&&pass.dish===dish)placeOnIron(dish,pass.id,pass.slot,insideIron(point)?point:undefined,pass.touch!.x>pass.finger.x);
   return;
  }
  if(pass.times[pass.slot]!==Infinity)return;
  if(!pass.finger){
   pass.from=pass.hover;
   pass.at=clock;
   pass.times[pass.slot]=clock+pass.travel;
   return;
  }
  if(dish===pass.dish&&insideIron(point)){
   placeOnIron(dish,pass.id,pass.slot,point,pass.touch!.x>pass.finger.x);
  }
  pass.at=clock;
  pass.travel=insideIron(point)?.078:.145;
  pass.hover=undefined;
  pass.from={...pass.finger,y:pass.finger.y-(pass.finger.phone?45:26)};
  pass.finger=undefined;
  pass.times[pass.slot]=clock+pass.travel;
 }
 get moving(){return !!this.active.length||!!this.inHand;}
 draw(ctx:CanvasRenderingContext2D,dish:Cooking,clock:number,layout:TrayLayout,prepare:Prepare,paint:Paint,reduced:boolean){
  if(!this.active.length)return;
  const {sx,sy,toScreen}=layout,phone=sx!==1;
  this.active=this.active.filter(pass=>{
   const {id,under,slot,stock,times}=pass;
   if(times[slot]===Infinity&&this.inHand!==pass||
      times[slot]!==Infinity&&Math.abs(times[slot]-pass.at-pass.travel)>1e-6)return false;
   if(pass.dish!==dish||!(slot<(dish.ingredients[id]??0))||dish.stage!==(under?'egg':'flipped')||
      reduced||pass.touch&&pass.touch.phone!==phone){
    if(times[slot]===Infinity||times[slot]>clock)times[slot]=clock-1;
    if(this.inHand===pass)this.inHand=undefined;
    return false;
   }
   const elapsed=clock-pass.at;
   const ready=times[slot]-clock;
   if(ready<=0&&pinch(id))return false;
   const rect=layout.tray(id);
   if(!rect){
    times[slot]=clock-1;
    if(this.inHand===pass)this.inHand=undefined;
    return false;
   }
   const top=pass.from??stockContact(id,stock,rect);
   const waiting=this.inHand===pass&&!pass.finger;
   const hold=pass.finger??(waiting?{x:top.x,y:top.y+(phone?45:26)-(phone?21:14)*platingEase(elapsed/.12)}:undefined);
   if(waiting&&hold)pass.hover={x:hold.x,y:hold.y-(phone?45:26),phone};
   const fly=(target:Landing,delay:number,index:number)=>{
    const age=elapsed-delay;
    if(!hold&&age>=pass.travel)return;
    const q=hold?{x:hold.x,y:hold.y-(phone?45:26)}:toScreen(target);
    const pose=servingArc(top,q,hold?1:age/pass.travel,!!pass.from&&!pass.hover);
    const t=hold?0:pose.t,off=1-t;
    const height=phone?1.42:1;
    const w0=Math.min(98,target.w*(pinch(id)?1.03:.81)),h0=pinch(id)?target.h:Math.max(target.h*.95,id==='crisp'?28:19);
    const gap=pinch(id)?9:5;
    const x=pose.x+Math.cos(index*2.4)*gap*off*height,y=pose.y+Math.sin(index*2.4)*gap*off*height;
    const w=w0*off*height+target.w*sx*t,h=h0*off*height+target.h*sy*t;
    ctx.save();
    if(waiting||!pass.from&&!pass.touch)ctx.globalAlpha*=platingEase(elapsed/.048);
    ctx.translate(x,y);
    ctx.rotate(target.angle*t+(.18*index-.24)*off+(pass.from?0:.005*pose.lift));
    if(target.mirror)ctx.scale(-1,1);
    paint(id,w,h,target.variant,target.bend*t);
    ctx.restore();
   };
   if(pinch(id)){
    const turn=id==='cilantro';
    for(let i=0;i<6;i++)fly({x:489,y:444,w:turn?22:id==='sesame'?9:15,h:turn?14:id==='sesame'?5:10,
     angle:i*.93,mirror:false,bend:0,variant:i%2},0,i);
    return true;
   }
   const {delay,pieces}=prepare(id,slot);
   if(!hold&&ready<=-delay*(pieces.length-1))return false;
   pieces.forEach((p,i)=>fly(p,delay*i,i));
   return true;
  });
 }
}
