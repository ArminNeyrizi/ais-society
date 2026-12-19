// All money is in million toman, except USD and fx (thousand toman per USD).
export type Model = {name:string; type:string; usd:number; domestic:number; uplift:number; yieldPct:number; variableLocal:number; price:number; volume:number; feePct:number; fixed:number; setup:number; wcMonths:number; attach:number; subPrice:number; subCost:number; churn:number; fx:number; reserveTax:number; impactPct:number; impactCost:number};
const shared={fx:290,reserveTax:20,impactPct:10,impactCost:30,churn:1,subCost:.28,subPrice:.9} as const;
export const models={
 refurb:{...shared,name:'بازسازی پرچم‌دار',type:'کسب‌وکار بازسازی، نه تولید نو',usd:0,domestic:81,uplift:0,yieldPct:92,variableLocal:3.5,price:105,volume:65,feePct:2.5,fixed:300,setup:2000,wcMonths:1.5,attach:0},
 odm:{...shared,name:'ODM سازمانی آماده',type:'واردات دستگاه آماده + نرم‌افزار و خدمات محلی',usd:195,domestic:0,uplift:25,yieldPct:98,variableLocal:6,price:101,volume:80,feePct:2,fixed:600,setup:3800,wcMonths:2,attach:70},
 partner:{...shared,name:'SKD سازمانی، مونتاژ قراردادی',type:'پلتفرم خارجی + تولید و QA با شریک دارای مجوز',usd:155,domestic:5,uplift:24,yieldPct:97,variableLocal:4.5,price:92,volume:80,feePct:2,fixed:650,setup:4500,wcMonths:2,attach:70},
 consumer:{...shared,name:'SKD اقتصادی مصرفی',type:'گوشی نو اقتصادی با رقابت شدید قیمت',usd:78,domestic:1.7,uplift:24,yieldPct:97,variableLocal:2.4,price:36.5,volume:300,feePct:4,fixed:900,setup:8000,wcMonths:2,attach:0},
 owned:{...shared,name:'خط اختصاصی SKD سازمانی',type:'مونتاژ، تست و بسته‌بندی در کارگاه خود AIS',usd:150,domestic:3.8,uplift:24,yieldPct:97,variableLocal:4.5,price:92,volume:300,feePct:2,fixed:2200,setup:28000,wcMonths:2,attach:70},
 ckd:{...shared,name:'CKD و SMT برد',type:'مونتاژ قطعات PCB؛ نه ساخت تراشه یا نمایشگر',usd:135,domestic:6,uplift:24,yieldPct:95,variableLocal:5,price:92,volume:600,feePct:2,fixed:5200,setup:105000,wcMonths:2.5,attach:70},
} satisfies Record<string,Model>;
export type ModelKey=keyof typeof models;
export const baseline:Model=models.partner;
export const ramp=[.1,.2,.35,.5,.65,.8,...Array(18).fill(1)] as number[];
export function calculate(x:Model){
 const kit=x.usd*x.fx/1000; const unit=(kit*(1+x.uplift/100)+x.domestic)/(x.yieldPct/100)+x.variableLocal;
 const contribution=x.price*(1-x.feePct/100)-unit;
 const capital=x.setup+x.fixed*3+x.wcMonths*x.volume*unit; // permanent working capital + 3-month fixed cost reserve, no deposit assumed
 const fixedDep=x.setup/36; let seats=0,net=-capital,payback:number|null=null,impact=0;
 const months=ramp.map((rate,i)=>{const month=i+1,n=Math.max(0,Math.floor(x.volume*rate));seats=seats*(1-x.churn/100)+n*x.attach/100;
  const hardware=n*x.price,software=seats*x.subPrice,revenue=hardware+software;
  const operating=n*contribution+seats*(x.subPrice-x.subCost)-x.fixed;
  const profit=operating-fixedDep;const tax=Math.max(0,profit)*x.reserveTax/100;const afterTax=operating-tax;
  // Allocate impact only after full cash recovery and only from positive after-tax cash.
  const grant=net>=0?Math.max(0,afterTax)*x.impactPct/100:0;
  impact+=grant;const cash=afterTax-grant;net+=cash;if(net>=0&&payback===null)payback=month;
  return {month,n,seats,hardware,software,revenue,operating,profit,tax,cash,grant,impact,net};});
 const totals=(m:number)=>{const rows=months.slice(0,m);const sum=(f:(r:typeof rows[number])=>number)=>rows.reduce((s,r)=>s+f(r),0);let last=rows[rows.length-1];return {revenue:sum(r=>r.revenue),units:sum(r=>r.n),operating:sum(r=>r.operating),cash:sum(r=>r.cash),roi:last.net/capital*100,impact:sum(r=>r.grant),net:last.net};};
 return {kit,unit,contribution,marginPct:contribution/x.price*100,capital,working:x.wcMonths*x.volume*unit,reserve:3*x.fixed,breakEven:contribution>0?Math.ceil(x.fixed/contribution):null,hardwareProfit:x.volume*contribution-x.fixed,months,payback,y1:totals(12),y2:totals(24),impact,impactDevices:Math.floor(impact/x.impactCost)};
}
export const stress=(x:Model,kind:'down'|'up'):Model=>kind==='down'?{...x,fx:x.fx*1.2,domestic:x.domestic*1.15,price:x.price*.95,volume:Math.floor(x.volume*.65),yieldPct:Math.max(80,x.yieldPct-3),attach:x.attach*.6}:{...x,fx:x.fx*.95,price:x.price*1.04,volume:Math.floor(x.volume*1.25),yieldPct:Math.min(99,x.yieldPct+1),attach:x.attach>0?Math.min(90,x.attach+10):0};
export const fa=(v:number,d=1)=>new Intl.NumberFormat('fa-IR',{maximumFractionDigits:d}).format(v);
export const money=(v:number)=>Math.abs(v)>=1000?`${fa(v/1000,2)} میلیارد تومان`:`${fa(v,2)} میلیون تومان`;
