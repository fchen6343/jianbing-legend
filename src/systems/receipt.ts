import type {Special} from './neighborhood.js';
import type {Taste} from './game.js';

export const stampLevels=[3,5,10] as const;
export type StampLevel=0|typeof stampLevels[number];

// A saved record owns all stamps up to that level. Only a new crossing
// earns the animation, without another wallet credit or a new save field.
export function streakStamp(streak:number,record:number):StampLevel{
 return streak>record?stampLevels.find(level=>level===streak)??0:0;
}
export function stampName(level:number,zh:boolean){
 switch(level){
  case 3:return zh?'初露锋芒':'Rising Star';
  case 5:return zh?'街坊好评':'Local Favorite';
  case 10:return zh?'金牌摊主':'Golden Chef';
  default:return '';
 }
}

const deductionLabels={
 wrong:['错单','wrong order'],cold:['放凉','cold'],
 scorched:['焦边','scorched'],raw:['生饼','raw'],charred:['糊透','burnt']
} as const;
type Deduction={reason:keyof typeof deductionLabels;amount:number};
export type OpeningMove='herbs'|'sweep'|'eggs';
export type ServiceMove=OpeningMove|'catch';
export function moveTip(move:ServiceMove){return move==='catch'?2:1;}
export function moveLabel(move:ServiceMove,zh:boolean){
 const names={herbs:['双料连撒','Herb swipe'],sweep:['一笔出餐','Fold & serve'],eggs:['双蛋同摊','Twin eggs'],catch:['回铲接饼','Flip catch']};
 return names[move][zh?0:1];
}
export interface OrderReceipt{
 special?:Special;
 move?:ServiceMove;
 base:number;
 deductions:Deduction[];
 tip:number;
 craft:number;
 earned:number;
 practice:boolean;
}
interface Sale{
 special?:Special;
 move?:ServiceMove;
 base:number;
 correct:boolean;
 taste:Taste;
 warmth:number;
 charring:number;
 streak:number;
 full?:boolean;
 practice:boolean;
}

// Deductions change the base first. A full spread is a bonus, never a repair bill.
export function priceOrder({base,correct,taste,warmth,charring,streak,full=false,practice,move,special}:Sale):OrderReceipt{
 if(practice)return {base:0,deductions:[],tip:0,craft:0,earned:0,practice:true};
 const deductions:Deduction[]=[];
 let price=base;
 const reduceTo=(reason:Deduction['reason'],next:number)=>{
  if(next<price)deductions.push({reason,amount:price-next});
  price=next;
 };
 if(taste.doneness==='raw'||taste.doneness==='charred'){
  reduceTo(taste.doneness,0);
 }else{
  if(!correct)reduceTo('wrong',3);
  else reduceTo('cold',Math.round(base*(.8+.2*warmth/100)));
  const normalPrice=price;
  if(taste.doneness==='scorched')reduceTo('scorched',Math.max(1,Math.round(normalPrice*(.78-.35*charring))));
 }
 const clean=correct&&taste.doneness==='ready';
 const craft=clean&&full?1:0;
 const tip=clean?Math.min(5,Math.max(0,streak-1)):0;
 // A trick is credited only when the matching ticket is served cleanly.
 const bill:OrderReceipt={base,deductions,tip,craft,earned:price+tip+craft,practice:false};
 if(clean&&special){bill.special=special;bill.earned++;}
 if(clean&&move){bill.move=move;bill.earned+=moveTip(move);}
 return bill;
}

export function receiptParts(bill:OrderReceipt,zh:boolean){
 const {base,deductions,tip,craft,earned,practice,move,special}=bill;
 const paid=(zh?'实收 ¥':'Paid ¥')+earned;
 if(practice)return {paid:zh?'练习 · 不计收入':'Practice · No earnings',parts:[],tricks:[]};
 if(!deductions.length&&!tip&&!craft&&!move&&!special)return {paid,parts:[],tricks:[]};
 const parts=[(zh?'原价 ¥':'¥')+base];
 for(const {reason,amount} of deductions){
  const label=deductionLabels[reason][zh?0:1];
  parts.push(zh?label+'−'+amount:'−'+amount+' '+label);
 }
 if(craft)parts.push(zh?'手艺+1':'+1 skill');
 if(tip)parts.push(zh?'小费+'+tip:'+'+tip+' tip');
 const tricks:string[]=[];
 if(special)tricks.push(zh?(special==='egg'?'双蛋同摊+1':'双脆咔嚓+1'):'+1 special');
 if(move)tricks.push(zh?moveLabel(move,true)+'+'+moveTip(move):'+'+moveTip(move)+' '+moveLabel(move,false));
 return {paid,parts,tricks};
}
export function receiptLine(reaction:{receipt:OrderReceipt},zh:boolean){
 const {paid,parts,tricks}=receiptParts(reaction.receipt,zh);
 return parts.length?[...parts,...tricks].join(' ')+' = ¥'+reaction.receipt.earned:paid;
}
