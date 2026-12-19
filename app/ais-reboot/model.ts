/** All money values are millions of toman. These are planning assumptions, not quotes. */
export const setup = {
  equipment: 668.21,
  contingency: 100.2315,
  launch: 80,
  deposit: 200,
  pilot: 100,
};
export const fixedInvestment = setup.equipment + setup.contingency + setup.launch;
export type Inputs = {
  purchase: number; parts: number; yieldPct: number; volume: number;
  price: number; impactPct: number; monthlyFixed: number; salesFeePct: number;
};
export const baseline: Inputs = {purchase:2.2,parts:0.65,yieldPct:85,volume:200,price:6,impactPct:5,monthlyFixed:160,salesFeePct:3};
export const scenarios = {
  conservative: {...baseline,purchase:2.6,parts:0.9,yieldPct:75,volume:120,price:5.7},
  base: baseline,
  upside: {...baseline,purchase:1.9,parts:0.5,yieldPct:90,volume:200,price:6.4,impactPct:8},
} satisfies Record<string, Inputs>;
export const logistics = 0.15;
export const warranty = 0.25;
export const depreciation = fixedInvestment / 24;
export function calculate(i: Inputs) {
  const yieldRate = Math.max(0.01, Math.min(1, i.yieldPct / 100));
  const volume = Math.max(1, Math.round(i.volume));
  const variable = (i.purchase + i.parts) / yieldRate + logistics + warranty;
  const unitCost = variable + (i.monthlyFixed + depreciation) / volume;
  const capital = fixedInvestment + setup.deposit + setup.pilot + i.monthlyFixed + volume * variable;
  const netPerPaid = i.price * (1-i.salesFeePct/100);
  const month = (n: number) => {
    const supported = Math.min(n,Math.floor(n * i.impactPct/100));
    const paid = n-supported;
    const revenue = paid*i.price;
    const fee = revenue*i.salesFeePct/100;
    const cash = revenue-fee-n*variable-i.monthlyFixed;
    return {n,supported,paid,revenue,fee,cash,profit: cash-depreciation};
  };
  const steady = month(volume);
  const ramp = [0.25,0.5,0.75,...Array(9).fill(1)];
  let cumulative = -capital;
  let payback: number|null = null;
  const months = ramp.map((fraction,index) => {
    const m = month(Math.round(volume*fraction));
    cumulative += m.cash;
    if(payback===null && cumulative>=0) payback=index+1;
    return {...m,month:index+1,cumulative};
  });
  const yearCash = months.reduce((a,m)=>a+m.cash,0);
  const yearRevenue = months.reduce((a,m)=>a+m.revenue,0);
  const yearImpact = months.reduce((a,m)=>a+m.supported,0);
  const yearProfit = months.reduce((a,m)=>a+m.profit,0);
  // Search exact integer quantities to respect rounding of supported devices.
  let breakEven: number|null = null;
  if (netPerPaid>variable) for(let n=1;n<=10000;n++) {
    if(month(n).profit>=0) {breakEven=n;break;}
  }
  return {variable,unitCost,capital,steady,months,yearCash,yearRevenue,yearImpact,yearProfit,
    roi:(yearCash-capital)/capital*100,payback,breakEven,
    maxPurchase: (5-logistics-warranty-(i.monthlyFixed+depreciation)/volume)*yieldRate-i.parts};
}
export const fa = (n:number, digits=1) => new Intl.NumberFormat('fa-IR',{maximumFractionDigits:digits}).format(n);
export const mt = (n:number, digits=2) => fa(n,digits)+' میلیون تومان';
