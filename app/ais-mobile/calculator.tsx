'use client';
import {useState} from 'react';
import {models,baseline,calculate,stress,fa,money,type Model,type ModelKey} from './model';
import c from '../ais-reboot/reboot.module.css';
import m from './mobile.module.css';
const fields: {key:keyof Model;name:string;unit:string;step:number;min:number;max:number}[]=[
 {key:'fx',name:'نرخ ارز تأمین',unit:'هزار تومان / دلار',step:5,min:150,max:500},
 {key:'usd',name:'قیمت کیت یا دستگاه وارداتی',unit:'دلار',step:5,min:0,max:400},
 {key:'domestic',name:'خرید / قطعات / مونتاژ داخلی پیش از بازده',unit:'میلیون تومان',step:.5,min:0,max:160},
 {key:'uplift',name:'افزوده هزینه واردات و حمل',unit:'٪',step:1,min:0,max:70},
 {key:'yieldPct',name:'بازده تولید سالم',unit:'٪',step:1,min:75,max:99},
 {key:'price',name:'قیمت فروش بدون مالیات ارزش افزوده',unit:'میلیون تومان',step:.5,min:15,max:200},
 {key:'volume',name:'فروش ماه پایدار',unit:'دستگاه',step:5,min:10,max:1000},
 {key:'fixed',name:'هزینه ثابت ماهانه',unit:'میلیون تومان',step:50,min:100,max:9000},
 {key:'wcMonths',name:'ماه‌های سرمایه در گردش خالص',unit:'ماه',step:.5,min:.5,max:5},
 {key:'attach',name:'نرخ پذیرش اشتراک سازمانی',unit:'٪',step:5,min:0,max:100},
 {key:'subPrice',name:'اشتراک ماهانه هر کاربر',unit:'میلیون تومان',step:.1,min:0,max:3},
 {key:'impactPct',name:'سهم حمایت از نقد پس از بازیابی سرمایه',unit:'٪',step:1,min:0,max:30},
];
export default function Calculator(){
 const [key,setKey]=useState<ModelKey>('partner');const [x,setX]=useState<Model>({...baseline});const r=calculate(x);const peak=Math.max(1,...r.months.map(p=>Math.abs(p.net)));const additional=Math.max(0,-r.capital-Math.min(...r.months.map(p=>p.net)));
 function select(k:ModelKey){setKey(k);setX({...models[k]});}
 return <div className={c.calculator}>
  <div className={m.selectRow}><label htmlFor="mobile-model">مدل کسب‌وکار</label><select id="mobile-model" value={key} onChange={e=>select(e.target.value as ModelKey)}>{Object.entries(models).map(([k,v])=><option value={k} key={k}>{v.name}</option>)}</select></div>
  <div className={c.scenarios}><span>سناریو</span><button type="button" onClick={()=>setX(stress(models[key],'down'))}>فشار ارز و تقاضا</button><button type="button" onClick={()=>setX({...models[key]})}>پایه</button><button type="button" onClick={()=>setX(stress(models[key],'up'))}>رشد فروش</button></div>
  <div className={c.calcGrid}><div className={c.controls}>{fields.map(f=><div className={c.control} key={f.key}><div className={c.controlLabel}><label htmlFor={'mobile-'+f.key}>{f.name}</label><output htmlFor={'mobile-'+f.key}>{fa(Number(x[f.key]),2)} {f.unit}</output></div><input id={'mobile-'+f.key} type="range" min={f.min} max={f.max} step={f.step} value={Number(x[f.key])} onChange={e=>setX(old=>({...old,[f.key]:Number(e.target.value)}))}/></div>)}<p className={c.muted}>سایر فرض‌ها طبق مدل انتخابی ثابت‌اند؛ هزینه فروش {fa(x.feePct)}٪، ذخیره پس از فروش {money(x.variableLocal)} شامل لجستیک/گارانتی، ذخیره مالیات {fa(x.reserveTax)}٪، ریزش اشتراک {fa(x.churn)}٪ در ماه، هزینه خدمت {money(x.subCost)}.</p></div>
  <div className={c.results} aria-live="polite"><div className={c.mainResult}><small>سرمایه پیشنهادی برای ورود به ظرفیت پایدار</small><strong>{money(r.capital)}</strong><p>راه‌اندازی {money(x.setup)} + سرمایه در گردش {money(r.working)} + ذخیره سه ماه سربار {money(r.reserve)}</p></div>
  <div className={c.metricGrid}>{[
   ['هزینه متغیر هر گوشی سالم',money(r.unit)],['هزینه کامل حسابداری در ظرفیت پایدار',money(r.unit+(x.fixed+x.setup/36)/x.volume)],['حاشیه مشارکت فروش گوشی',money(r.contribution)+' · '+fa(r.marginPct)+'٪'],['سربه‌سر نقدی سخت‌افزار',r.breakEven===null?'ناممکن با این قیمت':fa(r.breakEven)+' دستگاه / ماه'],['عملیات نقدی سخت‌افزار ماه پایدار',money(r.hardwareProfit)],['بازده نقدی ۱۲ ماه',fa(r.y1.roi)+'٪'],['بازده نقدی ۲۴ ماه',fa(r.y2.roi)+'٪'],['زمان بازیابی کل سرمایه',r.payback?fa(r.payback)+' ماه':'تا ماه ۲۴ محقق نیست'],['درآمد ماه ۱۲ با اشتراک',money(r.months[11].revenue)],['بودجه حمایت تجمعی ۲۴ ماه',money(r.impact)],['تخمین گوشی حمایتی (قیمت فرضی ۳۰ م.)',fa(r.impactDevices,0)+' دستگاه'],['کسری نقد اضافه فراتر از سرمایه مدل',money(additional)],['درآمد سال اول',money(r.y1.revenue)]
  ].map(([label,value])=><div key={label}><small>{label}</small><strong className={value.startsWith('−')||value.startsWith('-')?c.bad:undefined}>{value}</strong></div>)}</div>
  <p className={c.callout}>درآمد اشتراک تنها از دستگاه‌های واقعاً فروخته‌شده، پذیرش و ریزش محاسبه می‌شود؛ حمایت در ماه‌های بعد از بازیابی سرمایه تنها از جریان نقدی مثبت پرداخت می‌شود. در مدل بدبینانه ممکن است نقدینگی بیشتری لازم باشد.</p></div></div>
  <h3 className={c.chartHeading}>مسیر ۲۴ ماهه بازیابی سرمایه (میلیون تومان)</h3><div className={m.chart} role="img" aria-label="نمودار ۲۴ ماهه مانده تجمعی نقدی پس از سرمایه آغازین">{r.months.map(p=><div key={p.month} className={c.chartCol} title={`ماه ${p.month}: ${money(p.net)}`}><div className={c.chartTrack}><div className={c.zeroLine}/><div className={p.net<0?c.negativeBar:c.positiveBar} style={{height:Math.abs(p.net)/peak*50+'%'}}/></div><bdi dir="ltr">{p.month%3===0?p.month:''}</bdi></div>)}</div><div className={c.chartLegend}><span className={c.bad}>● مانده منفی</span><span className={c.ok}>● مانده مثبت</span><span>ماه ۱۲: {money(r.y1.net)} · ماه ۲۴: {money(r.y2.net)}</span></div>
  <details className={c.explain}><summary>جدول جریان نقدی قابل حسابرسی</summary><div className={c.tableWrap}><table><thead><tr><th>ماه</th><th>فروش</th><th>اشتراک فعال (انتظاری)</th><th>درآمد</th><th>عملیات پیش از ذخیره مالیات</th><th>ذخیره مالیات</th><th>حمایت</th><th>نقد انباشته</th></tr></thead><tbody>{r.months.map(p=><tr key={p.month}><td>{fa(p.month,0)}</td><td>{fa(p.n,0)}</td><td>{fa(p.seats,1)}</td><td>{fa(p.revenue)}</td><td>{fa(p.operating)}</td><td>{fa(p.tax)}</td><td>{fa(p.grant)}</td><td>{fa(p.net)}</td></tr>)}</tbody></table></div><p>همه مبالغ در جدول میلیون تومان. قیمت‌ها ثابت، فروش نقدی/چرخه نقدی در سرمایه در گردش، فروش تمام تولید، بدون ارزش اسقاط پایان دوره، بدون اعتبار دولتی و بدون بدهی یا هزینه مالی فرض شده‌اند. بازده نقدی = (نقد عملیات بعد از ذخیره مالیات و حمایت − سرمایه آغازین) ÷ سرمایه آغازین. این نرخ IRR یا سود حسابداری نیست.</p></details>
 </div>
}
