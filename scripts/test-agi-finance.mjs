import assert from 'node:assert/strict';
import { forecast, equityReturn, phases, totals, marketingBudget, cohortPlan, funnel, unitEconomics, funnelRates } from '../app/agi/roadmap-data.ts';
const close=(actual,expected,tol=1e-8)=>assert.ok(Math.abs(actual-expected)<tol,`${actual} != ${expected}`);
const base=forecast();
close(totals.capital,70);assert.equal(totals.months,36);close(marketingBudget.reduce((a,b)=>a+b,0),8.4);
close(base.revenue,99.8);close(base.expenses,112.22);close(base.net,-12.42);close(base.roi,-12.42/112.22*100);
assert.equal(base.monthly.length,36);assert(base.monthly.slice(0,3).every(m=>m.revenue===0));assert(base.monthly[3].revenue>0);
close(base.peakGap,-Math.min(0,...base.monthly.map(m=>m.cumulative)));
close(base.revenue-base.receipts,base.receivables);close(base.cumulative,base.receipts-base.expenses);
close(base.peakGap,19.67056,0.001);close(base.receivables,4.18668,0.001);
close(forecast(0).roi,-100);close(forecast(0).expenses,78.4);close(forecast(0).peakGap,78.4);
close(forecast(50).revenue,49.9);close(forecast(100,0,150).revenue,149.7);
close(forecast(100,30).fixedCosts,116.032);
close(forecast(100,0,100,0).receivables,0);
assert(forecast(100,0,100,3).peakGap>base.peakGap);
close(forecast(base.breakEvenSales).net,0);
for(const sales of [0,50,100,150,200])for(const churn of [0,1,6,10]){
 const f=forecast(sales,20,75,3,churn,churn);
 close(f.revenue,99.8*sales/100*.75);close(f.cumulative,f.receipts-f.expenses);
 close(f.monthly.reduce((n,m)=>n+m.revenue,0),f.revenue);
 assert(f.monthly.every(m=>Number.isFinite(m.cumulative)));
}
const c=cohortPlan(800,.06,0,3);close(c.average,800);assert(c.active.slice(0,3).every(x=>x===0));close(c.newTotal,c.newMonthly*9);
const steps=funnel(10,funnelRates.enterprise);close(steps[0]*.12*.60*.45*.60,10);
assert(funnel(0,funnelRates.learner).every(x=>x===0));
const unit=unitEconomics(1,10,80e6,.65,.01);close(unit.cac,100e6);close(unit.payback,100/52);close(unit.ltv,5.2e9);
assert.equal(unitEconomics(1,0,1,1,0).cac,null);assert.equal(unitEconomics(1,0,1,1,0).ltv,null);
const e=equityReturn(10,20,200,25,5);close(e.finalStake,15);close(e.proceeds,30);close(e.roi,200);close(e.annualized,(3**.2-1)*100);close(equityReturn(10,20,0,0,5).roi,-100);
console.log('PASS AGI financial invariants, scenario grid, customer cohorts, funnel and equity.');
