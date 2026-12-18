'use client';
import { useState } from 'react';
import { bn,fa,forecast,equityReturn,revenueLines,defaultForecast,marketingBudget,channelShares,funnelRates,funnel,unitEconomics } from './roadmap-data';
import s from './agi.module.css';

type SliderProps={id:string;label:string;value:number;min:number;max:number;step?:number;unit:string;onChange:(value:number)=>void;hint?:string};
function Slider({id,label,value,min,max,step=1,unit,onChange,hint}:SliderProps){
  return <div className={s.sliderRow}><div><label htmlFor={id}>{label}</label><output htmlFor={id}><bdi dir="ltr">{fa(value,2)}{unit==='٪'?'٪':''}</bdi>{unit==='٪'?'':' '+unit}</output></div><input id={id} type="range" min={min} max={max} step={step} value={value} onChange={e=>onChange(Number(e.target.value))} aria-describedby={hint?id+'-hint':undefined}/>{hint&&<small id={id+'-hint'}>{hint}</small>}</div>
}
function Metric({label,value,detail,positive,testId}:{label:string;value:string;detail?:string;positive?:boolean;testId?:string}){
  return <div className={s.metric}><small>{label}</small><strong data-testid={testId} className={positive===undefined?'':positive?s.positive:s.negative}><bdi dir={value.endsWith("٪")?"ltr":"rtl"}>{value}</bdi></strong>{detail&&<span>{detail}</span>}</div>
}
const scenarios=[{name:'بدبینانه',sales:50},{name:'پایه',sales:100},{name:'خوش‌بینانه',sales:150}];
const fmtMoney=(v:number|null)=>v===null?'—':fa(v,0)+' تومان';
const fmt=(v:number|null,digits=1)=>v===null?'—':fa(v,digits);
function FunnelSteps({title,labels,values}:{title:string;labels:string[];values:number[]}){
  return <div className={s.funnelBlock}><h4>{title}</h4>{labels.map((label,i)=><div className={s.funnelRow} key={label}><div><span>{label.replace(/ · .*$/, "")}{label.includes(" · ")&&<> · <bdi dir="ltr">{label.split(" · ")[1]}</bdi></>}</span><b data-stage={i}>{fa(Math.ceil(values[i]))}</b></div><div className={s.funnelTrack} aria-hidden="true"><i style={{width:(values[0]>0?values[i]/values[0]*100:0)+'%'}}/></div></div>)}</div>
}
export function InvestorDashboard(){
  const [sales,setSales]=useState<number>(defaultForecast.sales);
  const [inflation,setInflation]=useState<number>(defaultForecast.inflation);
  const [prices,setPrices]=useState<number>(defaultForecast.prices);
  const [delay,setDelay]=useState<number>(defaultForecast.delay);
  const [enterpriseChurn,setEnterpriseChurn]=useState<number>(defaultForecast.enterpriseChurn);
  const [learnerChurn,setLearnerChurn]=useState<number>(defaultForecast.learnerChurn);
  const [year,setYear]=useState(1);
  const [pilotConversion,setPilotConversion]=useState(60);
  const [studentConversion,setStudentConversion]=useState(12);
  const [capital,setCapital]=useState(10);
  const [stake,setStake]=useState(20);
  const [exit,setExit]=useState(200);
  const [dilution,setDilution]=useState(0);
  const [holding,setHolding]=useState(5);
  const f=forecast(sales,inflation,prices,delay,enterpriseChurn,learnerChurn);
  const e=equityReturn(capital,stake,exit,dilution,holding);
  const max=Math.max(1,...f.years.flatMap(y=>[y.revenue,y.expenses]));
  const cashMax=Math.max(1,...f.monthly.map(m=>Math.abs(m.cumulative)));
  const operatingBreakEven=f.years.find(y=>y.net>=-1e-8)?.year;
  const cashBreakEven=f.monthly.find((m,i)=>m.cumulative>=-1e-8 && f.monthly.slice(0,i).some(p=>p.cumulative< -1e-8))?.month;
  const selected=f.years[year-1];
  const b2bRates=[funnelRates.enterprise[0],funnelRates.enterprise[1],funnelRates.enterprise[2],pilotConversion/100];
  const b2cRates=[funnelRates.learner[0],funnelRates.learner[1],studentConversion/100];
  const enterpriseFunnel=funnel(selected.enterprise.newMonthly,b2bRates);
  const learnerFunnel=funnel(selected.learner.newMonthly,b2cRates);
  const privateFunnel=funnel(selected.contracts/selected.sellingMonths,[funnelRates.private]);
  const en=unitEconomics(selected.gtm*channelShares[0],selected.enterprise.newTotal,revenueLines[0].price*prices/100,revenueLines[0].margin,enterpriseChurn/100);
  const le=unitEconomics(selected.gtm*channelShares[1],selected.learner.newTotal,revenueLines[1].price*prices/100,revenueLines[1].margin,learnerChurn/100);
  const pr=unitEconomics(selected.gtm*channelShares[2],selected.contracts,revenueLines[2].price*prices/100,revenueLines[2].margin,0);
  function reset(){setSales(100);setPrices(100);setInflation(0);setDelay(1);setEnterpriseChurn(1);setLearnerChurn(6);setYear(1);setPilotConversion(60);setStudentConversion(12)}
  return <div className={s.dashboard}>
    <div className={s.dashboardHeader}><div><h3>مدل مالی سه‌ساله</h3><p>پیش‌بینی درآمد، هزینه، نقدینگی و فروش؛ ۳ ماه نخست صرف اعتبارسنجی می‌شود و فروش از ماه چهارم آغاز می‌شود.</p></div><button type="button" data-testid="reset-finance" className={s.reset} onClick={reset}>بازنشانی</button></div>
    <div className={s.scenarioButtons} aria-label="انتخاب سناریوی فروش">{scenarios.map(x=><button type="button" key={x.sales} className={sales===x.sales?s.selected:''} aria-pressed={sales===x.sales} onClick={()=>setSales(x.sales)}>{x.name}<span><bdi dir="ltr">{fa(x.sales)}٪</bdi> فروش هدف</span></button>)}</div>
    <div className={s.investGrid}>
      <div className={s.panel+' '+s.controlPanel}>
        <h3>فرضیات سناریو</h3>
        <Slider id="sales" label="حجم فروش نسبت به هدف" value={sales} min={0} max={200} step={5} unit="٪" onChange={setSales} hint="ضریب تعداد مشتری فعال و قراردادهای هر سال"/>
        <Slider id="price-factor" label="قیمت محصولات نسبت به پایه" value={prices} min={50} max={200} step={5} unit="٪" onChange={setPrices} hint="هزینه متغیر تحویل با نسبت ثابت از درآمد محاسبه می‌شود."/>
        <Slider id="inflation" label="رشد سالانه هزینه ثابت" value={inflation} min={0} max={100} step={5} unit="٪" onChange={setInflation} hint="بودجه پژوهش و فروش/بازاریابی؛ قیمت فروش خودکار افزایش نمی‌یابد."/>
        <Slider id="payment-delay" label="تأخیر دریافت وجه سازمانی" value={delay} min={0} max={3} unit="ماه" onChange={setDelay} hint="اشتراک آموزشی همان ماه دریافت می‌شود؛ درآمد سازمانی با تأخیر وارد نقدینگی می‌شود."/>
        <Slider id="enterprise-churn" label="ریزش ماهانه مشتری سازمانی" value={enterpriseChurn} min={0} max={10} step={0.5} unit="٪" onChange={setEnterpriseChurn}/>
        <Slider id="learner-churn" label="ریزش ماهانه LearnOpen" value={learnerChurn} min={0} max={20} step={1} unit="٪" onChange={setLearnerChurn}/>
      </div>
      <div className={s.metricGrid} aria-live="polite">
        <Metric label="درآمد سه‌ساله" value={bn(f.revenue)} testId="total-revenue" detail="بدون API، رباتیک و کدنویسی"/>
        <Metric label="کل هزینه‌ها" value={bn(f.expenses)} testId="total-cost" detail={'پژوهش + بودجه مستقل فروش، بازاریابی و تحویل محصول'}/>
        <Metric label="مازاد / کسری عملیاتی تجمعی" value={bn(f.net)} testId="operating-net" positive={f.net>=0}/>
        <Metric label="ROI پروژه (قبل از مالیات)" value={fa(f.roi,1)+'٪'} testId="project-roi" positive={f.roi>=0} detail="(درآمد ثبت‌شده − هزینه) / کل هزینه"/>
        <Metric label="اوج کسری نقدینگی ماهانه" value={bn(f.peakGap)} testId="cash-gap" detail="حداقل سرمایه مدل‌شده؛ بدون ذخیره نقدینگی اضافه"/>
        <Metric label="مطالبات پایان سال سوم" value={bn(f.receivables)} testId="receivables" detail={'وجه وصول‌شده: '+bn(f.receipts)}/>
        <Metric label="سربه‌سر عملیاتی سالانه" value={operatingBreakEven?'سال '+fa(operatingBreakEven):'در افق ۳ساله نه'} testId="annual-breakeven"/>
        <Metric label="فروش لازم برای سربه‌سر تجمعی" value={fa(f.breakEvenSales,1)+'٪ هدف'} testId="breakeven-sales" detail="با ترکیب فروش، قیمت و حاشیه ثابت؛ جدا از وصول وجه"/>
      </div>
    </div>
    <div className={s.panel+' '+s.fundPanel}><div className={s.chartTitle}><div><h3>درآمد و کل هزینه سالانه</h3><small>واحد: میلیارد تومان؛ ستون انتهایی مازاد یا کسری عملیاتی است</small></div><div className={s.legend}><span><i style={{background:'#245dff'}}/> درآمد</span><span><i style={{background:'#a5b3cd'}}/> هزینه</span></div></div>
      <div className={s.annualChart} aria-label="نمودار مقایسه درآمد و هزینه">{f.years.map(y=><div key={y.year} className={s.annualRow}><b>سال {fa(y.year)}</b><div className={s.barGroup}><div><div className={s.chartTrack}><div style={{width:y.revenue/max*100+'%',background:'#245dff'}}/></div><bdi dir="ltr">{fa(y.revenue,2)}</bdi></div><div><div className={s.chartTrack}><div style={{width:y.expenses/max*100+'%',background:'#a5b3cd'}}/></div><bdi dir="ltr">{fa(y.expenses,2)}</bdi></div></div><strong className={y.net>=0?s.positive:s.negative}><bdi dir="ltr">{y.net>0?'+':''}{fa(y.net,2)}</bdi></strong></div>)}</div>
      <div className={s.tableScroll} tabIndex={0} role="region" aria-label="جدول پیش‌بینی مالی"><table className={s.dataTable}><caption>پیش‌بینی سالانه (میلیارد تومان)</caption><thead><tr><th>شاخص</th>{f.years.map(y=><th key={y.year}>سال {fa(y.year)}</th>)}</tr></thead><tbody>
      {revenueLines.map((p,i)=><tr key={p.name}><th scope="row"><bdi dir="ltr" lang="en">{p.name}</bdi></th>{f.years.map(y=><td key={y.year}><bdi dir="ltr">{fa(y.line[i].revenue,2)}</bdi></td>)}</tr>)}
      <tr className={s.totalRow}><th scope="row">کل درآمد ثبت‌شده</th>{f.years.map(y=><td key={y.year}>{fa(y.revenue,2)}</td>)}</tr>
      <tr><th scope="row">هزینه متغیر تحویل تجاری</th>{f.years.map(y=><td key={y.year}>{fa(y.commercial,2)}</td>)}</tr>
      <tr><th scope="row">فروش و بازاریابی</th>{f.years.map(y=><td key={y.year}>{fa(y.gtm,2)}</td>)}</tr>
      <tr><th scope="row">پژوهش AGI</th>{f.years.map(y=><td key={y.year}>{fa(y.rd,2)}</td>)}</tr>
      <tr className={s.totalRow}><th scope="row">مازاد / کسری عملیاتی</th>{f.years.map(y=><td className={y.net>=0?s.positive:s.negative} key={y.year}><bdi dir="ltr">{fa(y.net,2)}</bdi></td>)}</tr>
      <tr><th scope="row">وجه وصول‌شده</th>{f.years.map(y=><td key={y.year}>{fa(y.receipts,2)}</td>)}</tr>
      <tr><th scope="row">جریان نقدی سالانه</th>{f.years.map(y=><td className={y.cash>=0?s.positive:s.negative} key={y.year}><bdi dir="ltr">{fa(y.cash,2)}</bdi></td>)}</tr>
      <tr><th scope="row">جریان نقدی تجمعی</th>{f.years.map(y=><td className={y.cumulative>=0?s.positive:s.negative} key={y.year}><bdi dir="ltr">{fa(y.cumulative,2)}</bdi></td>)}</tr>
      </tbody></table></div>
      <p className={s.small}>برای اشتراک‌ها تعداد مشتری فعال، متوسط ماهانه پرداخت‌کنندگان است؛ جذب جدید از مدل ریزش محاسبه می‌شود. در مدل هر مشتری فعال پایان ماه به اندازه یک ماه صورتحساب دارد. قراردادها به‌صورت حجم موردانتظار توزیع شده‌اند، نه قرارداد واقعی. هزینه پژوهش و فروش در هر سال به‌صورت مساوی بین ماه‌ها تقسیم شده؛ مالیات، بدهی، تأخیر خرید و نکول لحاظ نشده است.</p>
    </div>
    <div className={s.panel+' '+s.fundPanel}><div className={s.chartTitle}><div><h3>نقدینگی ۳۶ ماهه پیش از جذب سرمایه</h3><small>مقدار تجمعی؛ قرمز = کسری نقدینگی؛ آبی = مازاد</small></div><strong className={s.negative}>{bn(f.peakGap)}</strong></div>
      <div className={s.monthlyChart} data-testid="monthly-chart" dir="ltr" aria-label="نقدینگی تجمعی ماه به ماه">{f.monthly.map(m=><div className={s.monthColumn} key={m.month} title={'ماه '+fa(m.month)+': '+bn(m.cumulative)}><i className={m.cumulative>=0?s.monthAbove:s.monthBelow} style={{height:Math.abs(m.cumulative)/cashMax*48+'%'}}/></div>)}</div><div className={s.monthLabels} dir="ltr"><span>Month 1</span><span>12</span><span>24</span><span>36</span></div>
      <p className={s.small}>بازگشت تجمعی نقدینگی: {cashBreakEven?'ماه '+fa(cashBreakEven)+' (در افق مدل)':'در افق ۳۶ ماه محقق نمی‌شود'}؛ با تغییر مفروضات، نمودار به‌روزرسانی می‌شود. رقم اوج کسری حداقل نقدینگی مدل‌شده است، نه مبلغ جذب‌شده.</p>
      <details className={s.monthDetails}><summary>نمایش جدول تمام ماه‌ها</summary><div className={s.tableScroll} role="region" aria-label="جدول جریان نقدی ماهانه" tabIndex={0}><table className={s.dataTable}><thead><tr><th>ماه</th><th>درآمد</th><th>وصول</th><th>هزینه</th><th>نقدینگی تجمعی</th></tr></thead><tbody>{f.monthly.map(m=><tr key={m.month}><th>{fa(m.month)}</th><td>{fa(m.revenue,2)}</td><td>{fa(m.receipts,2)}</td><td>{fa(m.expenses,2)}</td><td className={m.cumulative>=0?s.positive:s.negative}><bdi dir="ltr">{fa(m.cumulative,2)}</bdi></td></tr>)}</tbody></table></div></details>
    </div>
    <div className={s.panel+' '+s.fundPanel}><h3>مقایسه سناریوهای فروش</h3><p>بر مبنای قیمت، ریزش، نرخ افزایش هزینه ثابت و تأخیر پرداخت فعلی.</p><div className={s.scenarioCards}>{scenarios.map(x=>{const val=forecast(x.sales,inflation,prices,delay,enterpriseChurn,learnerChurn);return <button key={x.sales} type="button" aria-pressed={sales===x.sales} onClick={()=>setSales(x.sales)} className={sales===x.sales?s.selected:''}><span>{x.name} · <bdi dir="ltr">{fa(x.sales)}٪</bdi></span><strong className={val.roi>=0?s.positive:s.negative}><bdi dir="ltr">{fa(val.roi,1)}٪</bdi></strong><small>درآمد: {bn(val.revenue)}</small><small>کسری اوج ماهانه: {bn(val.peakGap)}</small></button>})}</div></div>
    <div className={s.equityHeader} id="funnel"><h3>قیف فروش و اقتصاد هر مشتری</h3><p>حجم فعالیت موردنیاز برای تحقق سناریوی مالی بالا؛ تمام نرخ‌ها هدف آزمایشی‌اند و به داده واقعی فروش وابسته‌اند.</p></div>
    <div className={s.panel}><div className={s.chartTitle}><h3>سال هدف</h3><div className={s.yearButtons} role="group" aria-label="سال قیف فروش">{[1,2,3].map(n=><button type="button" key={n} aria-pressed={year===n} className={year===n?s.selected:''} onClick={()=>setYear(n)}>سال {fa(n)}</button>)}</div></div>
      <div className={s.funnelInputs}>
        <Slider id="pilot-conversion" label="پایلوت → اشتراک سازمانی" value={pilotConversion} min={10} max={90} step={5} unit="٪" onChange={setPilotConversion}/>
        <Slider id="student-conversion" label="کاربر فعال → مشترک پولی" value={studentConversion} min={2} max={30} unit="٪" onChange={setStudentConversion}/>
      </div>
      <div className={s.funnelGrid} data-testid="funnel-grid">
        <FunnelSteps title="AIS Enterprise" labels={['سازمان هدف دارای تناسب','جلسه کشف مسئله · ۱۲٪','فرصت واجد شرایط · ۶۰٪','پایلوت پولی · ۴۵٪','مشتری جدید · '+fa(pilotConversion)+'٪']} values={enterpriseFunnel}/>
        <FunnelSteps title="LearnOpen" labels={['بازدید هدفمند','ثبت‌نام · ۱۲٪','فعال‌سازی · ۵۰٪','مشترک جدید · '+fa(studentConversion)+'٪']} values={learnerFunnel}/>
        <FunnelSteps title="AIS Private AI" labels={['فرصت استقرار واجد شرایط','قرارداد جدید · ۲۵٪']} values={privateFunnel}/>
      </div><p className={s.small}>اعداد، حجم متوسط لازم در هر ماه فروش هستند (۹ ماه در سال اول، سپس ۱۲ ماه) و تا نفر/سازمان بعدی گرد شده‌اند. تغییر ریزش یا حجم فروش تعداد ورودی لازم را تغییر می‌دهد؛ نرخ تبدیل فقط تعداد سرنخ لازم را تغییر می‌دهد، نه درآمد هدف.</p>
      <div className={s.tableScroll} tabIndex={0} role="region" aria-label="اقتصاد واحد محصولات"><table className={s.dataTable}><caption>شاخص‌های هدف اقتصاد واحد در سال {fa(year)}</caption><thead><tr><th>محصول</th><th>جذب جدید سال</th><th>بودجه فروش / بازاریابی</th><th>CAC هدف</th><th>LTV ساده</th><th><bdi dir="ltr">LTV/CAC</bdi></th><th>بازگشت CAC</th></tr></thead><tbody>
      <tr><th><bdi dir="ltr">Enterprise</bdi></th><td>{fa(Math.ceil(selected.enterprise.newTotal))}</td><td>{bn(selected.gtm*channelShares[0])}</td><td>{fmtMoney(en.cac)}</td><td>{fmtMoney(en.ltv)}</td><td>{fmt(en.ltvCac)}</td><td>{en.payback===null?"—":fmt(en.payback)+" ماه"}</td></tr>
      <tr><th><bdi dir="ltr">LearnOpen</bdi></th><td>{fa(Math.ceil(selected.learner.newTotal))}</td><td>{bn(selected.gtm*channelShares[1])}</td><td>{fmtMoney(le.cac)}</td><td>{fmtMoney(le.ltv)}</td><td>{fmt(le.ltvCac)}</td><td>{le.payback===null?"—":fmt(le.payback)+" ماه"}</td></tr>
      <tr><th><bdi dir="ltr">Private AI</bdi></th><td>{fa(Math.ceil(selected.contracts))}</td><td>{bn(selected.gtm*channelShares[2])}</td><td>{fmtMoney(pr.cac)}</td><td>یک قرارداد: {fmtMoney(pr.contribution)}</td><td>—</td><td>تک‌فروش</td></tr>
      </tbody></table></div><p className={s.small}>CAC = بودجه کانال تقسیم بر جذب جدید؛ LTV ساده = حاشیه مشارکت ماهانه تقسیم بر ریزش ماهانه؛ دوره بازگشت CAC = هزینه جذب تقسیم بر حاشیه ماهانه. LTV با ریزش صفر و CAC با جذب صفر نامعین است. تقسیم بودجه: ۴۵٪ سازمانی، ۴۵٪ آموزش، ۱۰٪ استقرار. این شاخص‌ها هدف‌اند، نه هزینه جذب اندازه‌گیری‌شده.</p>
      <div className={s.tableScroll} tabIndex={0} role="region" aria-label="فرضیات فروش پایه"><table className={s.dataTable}><caption>مبنای حجم فروش (پیش از ضریب سناریو) و حاشیه تحویل</caption><thead><tr><th>محصول</th><th>قیمت واحد</th><th>سال ۱</th><th>سال ۲</th><th>سال ۳</th><th>حاشیه متغیر</th></tr></thead><tbody>{revenueLines.map(p=><tr key={p.name}><th scope="row"><bdi dir="ltr" lang="en">{p.name}</bdi></th><td>{fa(p.price)} تومان / {p.months===12?'ماه':'قرارداد'}</td>{p.counts.map((n,i)=><td key={i}>{fa(n)}</td>)}<td><bdi dir="ltr">{fa(p.margin*100)}٪</bdi></td></tr>)}</tbody></table></div>
      <p className={s.small}>هزینه متغیر شامل پردازش، پشتیبانی و اجرای محصول است؛ بودجه مستقل فروش و بازاریابی در سال‌های اول تا سوم {marketingBudget.map(n=>fa(n,1)).join('، ')} میلیارد تومان است. هیچ درآمدی از API و رباتیک پیش‌فرض نشده است.</p>
    </div>
    <div className={s.equityHeader} id="equity"><h3>شبیه‌ساز بازده سهام</h3><p>ارزش فرضی خروج شرکت و اثر رقیق‌شدن سهم؛ پیشنهاد فروش سهام یا تضمین بازده نیست.</p></div>
    <div className={s.investGrid}>
      <div className={s.panel+' '+s.controlPanel}>
        <div className={s.controlHeading}><h3>شرایط فرضی سرمایه‌گذاری</h3><button data-testid="reset-equity" type="button" className={s.reset} onClick={()=>{setCapital(10);setStake(20);setExit(200);setDilution(0);setHolding(5)}}>بازنشانی</button></div>
        <Slider id="capital" label="سرمایه اولیه" value={capital} min={0.5} max={50} step={0.5} unit="میلیارد تومان" onChange={setCapital}/>
        <Slider id="stake" label="درصد سهام اولیه" value={stake} min={1} max={49} unit="٪" onChange={setStake}/>
        <Slider id="exit" label="ارزش فرضی شرکت در خروج" value={exit} min={0} max={1000} step={10} unit="میلیارد تومان" onChange={setExit}/>
        <Slider id="dilution" label="رقیق‌شدن نسبی سهم" value={dilution} min={0} max={90} step={5} unit="٪" onChange={setDilution} hint="سهم ۲۰٪ پس از رقیق‌شدن ۲۵٪، برابر ۱۵٪ است."/>
        <Slider id="holding" label="مدت نگهداری سهم" value={holding} min={1} max={10} step={1} unit="سال" onChange={setHolding}/>
      </div>
      <div className={s.metricGrid} aria-live="polite">
        <Metric label="ارزش فرضی پس از سرمایه‌گذاری" value={bn(capital/(stake/100))} detail="صرفاً نتیجه ریاضی درصد سهام"/>
        <Metric label="سهم نهایی پس از رقیق‌شدن" value={fa(e.finalStake,2)+'٪'} testId="final-stake"/>
        <Metric label="ارزش سهم هنگام خروج" value={bn(e.proceeds)} testId="equity-proceeds"/>
        <Metric label="سود / زیان اسمی" value={bn(e.profit)} positive={e.profit>=0}/>
        <Metric label="ROI سرمایه‌گذار" value={fa(e.roi,1)+'٪'} testId="equity-roi" positive={e.roi>=0}/>
        <Metric label="ضریب بازگشت / بازده سالانه‌شده" value={e.moic.toFixed(2)+'x / '+fa(e.annualized,1)+'٪'} detail="فرض دریافت تمام عایدی در پایان دوره"/>
      </div>
    </div>
    <div className={s.notice}><b>ریسک سرمایه‌گذاری</b><p>ارزش خروج ممکن است صفر باشد. فروش سهام، مالیات، حقوق ترجیحی، بدهی، توزیع سود و هزینه خروج در این مثال لحاظ نشده‌اند. هیچ ارزش‌گذاری، پذیرش سرمایه‌گذار، فروش یا بازدهی تضمین‌شده نیست.</p></div>
  </div>
}
