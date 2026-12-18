'use client';
import { useState } from 'react';
import { bn,fa,forecast,equityReturn,revenueLines } from './roadmap-data';
import s from './agi.module.css';

type SliderProps={id:string;label:string;value:number;min:number;max:number;step?:number;unit:string;onChange:(value:number)=>void;hint?:string};
function Slider({id,label,value,min,max,step=1,unit,onChange,hint}:SliderProps){
  return <div className={s.sliderRow}><div><label htmlFor={id}>{label}</label><output htmlFor={id}>{fa(value,2)} {unit}</output></div><input id={id} type="range" min={min} max={max} step={step} value={value} onChange={e=>onChange(Number(e.target.value))} aria-describedby={hint?id+'-hint':undefined}/>{hint&&<small id={id+'-hint'}>{hint}</small>}</div>
}
function Metric({label,value,detail,positive}:{label:string;value:string;detail?:string;positive?:boolean}){
  return <div className={s.metric}><small>{label}</small><strong className={positive===undefined?'':positive?s.positive:s.negative}>{value}</strong>{detail&&<span>{detail}</span>}</div>
}
const scenarios=[{name:'بدبینانه',sales:50},{name:'پایه',sales:100},{name:'خوش‌بینانه',sales:150}];
export function InvestorDashboard(){
  const [sales,setSales]=useState(100);
  const [inflation,setInflation]=useState(0);
  const [prices,setPrices]=useState(100);
  const [capital,setCapital]=useState(10);
  const [stake,setStake]=useState(20);
  const [exit,setExit]=useState(200);
  const [dilution,setDilution]=useState(0);
  const [holding,setHolding]=useState(5);
  const f=forecast(sales,inflation,prices);
  const e=equityReturn(capital,stake,exit,dilution,holding);
  const max=Math.max(1,...f.years.flatMap(y=>[y.revenue,y.expenses]));
  const breakeven=f.years.find(y=>y.net>=0)?.year;
  const cumulativeYear=f.years.find(y=>y.cumulative>=0)?.year;
  const end=f.years[2];
  const payback=cumulativeYear?fa(cumulativeYear):end.net>0?fa(3+Math.ceil(-end.cumulative/end.net))+' (مشروط)':'احراز نشده';
  return <div className={s.dashboard}>
    <div className={s.dashboardHeader}><div><h3>مدل مالی سه‌ساله</h3><p>فروش، نرخ قیمت و رشد هزینه پژوهش را تغییر دهید تا خروجی به‌صورت زنده محاسبه شود.</p></div><button type="button" className={s.reset} onClick={()=>{setSales(100);setPrices(100);setInflation(0)}}>بازنشانی</button></div>
    <div className={s.scenarioButtons} aria-label="انتخاب سناریوی فروش">{scenarios.map(x=><button type="button" key={x.sales} className={sales===x.sales?s.selected:''} aria-pressed={sales===x.sales} onClick={()=>setSales(x.sales)}>{x.name}<span>{fa(x.sales)}٪ فروش هدف</span></button>)}</div>
    <div className={s.investGrid}>
      <div className={s.panel+' '+s.controlPanel}>
        <h3>فرضیات سناریو</h3>
        <Slider id="sales" label="حجم فروش نسبت به هدف" value={sales} min={0} max={200} step={5} unit="٪" onChange={setSales} hint="ضریب تعداد مشتریان، اشتراک‌ها و قراردادهای هر سال"/>
        <Slider id="price-factor" label="قیمت محصولات نسبت به پایه" value={prices} min={50} max={200} step={5} unit="٪" onChange={setPrices} hint="درآمد هر واحد و هزینه تجاری متناسب با آن با حاشیه ثابت تغییر می‌کنند."/>
        <Slider id="inflation" label="افزایش سالانه هزینه پژوهش" value={inflation} min={0} max={100} step={5} unit="٪" onChange={setInflation} hint="فقط بودجه پژوهشی سال‌های دوم و سوم؛ قیمت فروش خودکار افزایش نمی‌یابد."/>
      </div>
      <div className={s.metricGrid} aria-live="polite">
        <Metric label="درآمد سه‌ساله" value={bn(f.revenue)} detail="بدون درآمدهای مشروط API و رباتیک"/>
        <Metric label="کل هزینه‌ها" value={bn(f.expenses)} detail={'پژوهش: '+bn(f.years.reduce((a,y)=>a+y.rd,0))}/>
        <Metric label="مازاد / کسری تجمعی" value={bn(f.net)} positive={f.net>=0}/>
        <Metric label="ROI پروژه" value={fa(f.roi,1)+'٪'} positive={f.roi>=0} detail="مازاد نقدی / کل هزینه‌ها"/>
        <Metric label="بیشترین کسری پایان سال" value={bn(f.peakGap)} detail="برآورد حداقلی، نه نیاز نقدینگی ماهانه"/>
        <Metric label="سربه‌سر سالانه / تجمعی" value={(breakeven?'سال '+fa(breakeven):'احراز نشده')+' / '+(payback==='احراز نشده'?payback:'سال '+payback)} detail="خارج از افق فقط با فرض تداوم مازاد سال سوم"/>
      </div>
    </div>
    <div className={s.panel+' '+s.fundPanel}><div className={s.chartTitle}><div><h3>درآمد و کل هزینه سالانه</h3><small>واحد: میلیارد تومان</small></div><div className={s.legend}><span><i style={{background:'#245dff'}}/> درآمد</span><span><i style={{background:'#a5b3cd'}}/> هزینه</span></div></div>
      <div className={s.annualChart} aria-label="نمودار مقایسه درآمد و هزینه">{f.years.map(y=><div key={y.year} className={s.annualRow}><b>سال {fa(y.year)}</b><div className={s.barGroup}><div><div className={s.chartTrack}><div style={{width:y.revenue/max*100+'%',background:'#245dff'}}/></div><span>{fa(y.revenue,2)}</span></div><div><div className={s.chartTrack}><div style={{width:y.expenses/max*100+'%',background:'#a5b3cd'}}/></div><span>{fa(y.expenses,2)}</span></div></div><strong className={y.net>=0?s.positive:s.negative}>{y.net>=0?'+':''}{fa(y.net,2)}</strong></div>)}</div>
      <div className={s.tableScroll} tabIndex={0}><table className={s.dataTable}><caption>پیش‌بینی جریان نقدی سالانه (میلیارد تومان)</caption><thead><tr><th>شاخص</th>{f.years.map(y=><th key={y.year}>سال {fa(y.year)}</th>)}</tr></thead><tbody>
      {revenueLines.map((p,i)=><tr key={p.name}><th scope="row"><bdi dir="ltr" lang="en">{p.name}</bdi></th>{f.years.map(y=><td key={y.year}>{fa(y.line[i].revenue,2)}</td>)}</tr>)}
      <tr className={s.totalRow}><th scope="row">کل درآمد</th>{f.years.map(y=><td key={y.year}>{fa(y.revenue,2)}</td>)}</tr>
      <tr><th scope="row">هزینه تجاری</th>{f.years.map(y=><td key={y.year}>{fa(y.commercial,2)}</td>)}</tr>
      <tr><th scope="row">پژوهش AGI</th>{f.years.map(y=><td key={y.year}>{fa(y.rd,2)}</td>)}</tr>
      <tr className={s.totalRow}><th scope="row">مازاد / کسری</th>{f.years.map(y=><td className={y.net>=0?s.positive:s.negative} key={y.year}>{fa(y.net,2)}</td>)}</tr>
      <tr><th scope="row">جریان نقدی تجمعی</th>{f.years.map(y=><td className={y.cumulative>=0?s.positive:s.negative} key={y.year}>{fa(y.cumulative,2)}</td>)}</tr>
      </tbody></table></div>
      <div className={s.tableScroll} tabIndex={0}><table className={s.dataTable}><caption>فرضیات فروش پایه قابل اعتبارسنجی</caption><thead><tr><th>محصول</th><th>قیمت واحد</th><th>سال ۱</th><th>سال ۲</th><th>سال ۳</th><th>حاشیه پس از هزینه تجاری</th></tr></thead><tbody>{revenueLines.map(p=><tr key={p.name}><th scope="row"><bdi dir="ltr" lang="en">{p.name}</bdi></th><td>{fa(p.price)} تومان / {p.months===12?'ماه':'قرارداد'}</td>{p.counts.map((n,i)=><td key={i}>{fa(n)}</td>)}<td>{fa(p.margin*100)}٪</td></tr>)}</tbody></table></div>
      <p className={s.small}>برای اشتراک‌ها، اعداد تعداد متوسط مشتریان پرداخت‌کننده فعال طی سال هستند؛ قرارداد استقرار یک‌بار در سال شمارش می‌شود. حاشیه‌های فرضی شامل پردازش تجاری، فروش، پشتیبانی و اجرای محصول هستند، جدا از هزینه پژوهشی. مالیات، تأمین مالی و تأخیر وصول لحاظ نشده‌اند. ROI پروژه با ROI سهام متفاوت است.</p>
    </div>
    <div className={s.panel+' '+s.fundPanel}><h3>مقایسه سناریوها</h3><p>بر اساس قیمت و نرخ افزایش هزینه فعلی؛ برای تغییر حجم فروش یکی از گزینه‌ها را انتخاب کنید.</p><div className={s.scenarioCards}>{scenarios.map(x=>{const val=forecast(x.sales,inflation,prices);return <button key={x.sales} type="button" aria-pressed={sales===x.sales} onClick={()=>setSales(x.sales)} className={sales===x.sales?s.selected:''}><span>{x.name} · {fa(x.sales)}٪</span><strong className={val.roi>=0?s.positive:s.negative}>{fa(val.roi,1)}٪</strong><small>درآمد: {bn(val.revenue)}</small><small>کسری اوج پایان سال: {bn(val.peakGap)}</small></button>})}</div></div>
    <div className={s.equityHeader} id="equity"><h3>شبیه‌ساز بازده سهام</h3><p>ارزش فرضی خروج شرکت و اثر رقیق‌شدن سهم را بررسی کنید؛ این ابزار پیشنهاد فروش سهام یا تضمین بازده نیست.</p></div>
    <div className={s.investGrid}>
      <div className={s.panel+' '+s.controlPanel}>
        <div className={s.controlHeading}><h3>شرایط فرضی سرمایه‌گذاری</h3><button type="button" className={s.reset} onClick={()=>{setCapital(10);setStake(20);setExit(200);setDilution(0);setHolding(5)}}>بازنشانی</button></div>
        <Slider id="capital" label="سرمایه اولیه" value={capital} min={0.5} max={50} step={0.5} unit="میلیارد تومان" onChange={setCapital}/>
        <Slider id="stake" label="درصد سهام اولیه" value={stake} min={1} max={49} unit="٪" onChange={setStake}/>
        <Slider id="exit" label="ارزش فرضی شرکت در خروج" value={exit} min={0} max={1000} step={10} unit="میلیارد تومان" onChange={setExit}/>
        <Slider id="dilution" label="رقیق‌شدن نسبی سهم" value={dilution} min={0} max={90} step={5} unit="٪" onChange={setDilution} hint="مثلاً سهم ۲۰٪ پس از رقیق‌شدن ۲۵٪، برابر ۱۵٪ است."/>
        <Slider id="holding" label="مدت نگهداری سهم" value={holding} min={1} max={10} step={1} unit="سال" onChange={setHolding}/>
      </div>
      <div className={s.metricGrid} aria-live="polite">
        <Metric label="ارزش فرضی پس از سرمایه‌گذاری" value={bn(capital/(stake/100))} detail="صرفاً نتیجه ریاضی درصد سهام"/>
        <Metric label="سهم نهایی پس از رقیق‌شدن" value={fa(e.finalStake,2)+'٪'}/>
        <Metric label="ارزش سهم هنگام خروج" value={bn(e.proceeds)}/>
        <Metric label="سود / زیان اسمی" value={bn(e.profit)} positive={e.profit>=0}/>
        <Metric label="ROI سرمایه‌گذار" value={fa(e.roi,1)+'٪'} positive={e.roi>=0}/>
        <Metric label="ضریب بازگشت / بازده سالانه‌شده" value={e.moic.toFixed(2)+'x / '+fa(e.annualized,1)+'٪'} detail="فرض دریافت تمام عایدی در پایان دوره"/>
      </div>
    </div>
    <div className={s.notice}><b>ریسک سرمایه‌گذاری</b><p>ارزش خروج ممکن است صفر باشد. فروش سهام، مالیات، حقوق ترجیحی، بدهی، توزیع سود و هزینه خروج در این مثال لحاظ نشده‌اند. هیچ ارزش‌گذاری، پذیرش سرمایه‌گذار، فروش یا بازدهی تضمین‌شده نیست.</p></div>
  </div>
}
