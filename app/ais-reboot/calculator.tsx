'use client';
import { useState } from 'react';
import { calculate, baseline, scenarios, fa, mt, type Inputs } from './model';
import c from './reboot.module.css';

const settings: {key:keyof Inputs; label:string; unit:string; min:number; max:number; step:number}[] = [
  {key:'purchase',label:'خرید هر گوشی معیوب',unit:'میلیون تومان',min:.5,max:5,step:.1},
  {key:'parts',label:'متوسط قطعات مصرفی',unit:'میلیون تومان',min:.1,max:3,step:.05},
  {key:'yieldPct',label:'بازده بازسازی موفق',unit:'درصد',min:50,max:95,step:1},
  {key:'volume',label:'گوشی سالم در ماه پایدار',unit:'دستگاه',min:20,max:200,step:10},
  {key:'price',label:'قیمت فروش تجاری',unit:'میلیون تومان',min:4,max:10,step:.1},
  {key:'impactPct',label:'سهم تحویل بدون دریافت وجه',unit:'درصد',min:0,max:20,step:1},
  {key:'monthlyFixed',label:'سربار نقدی ماهانه',unit:'میلیون تومان',min:80,max:300,step:10},
  {key:'salesFeePct',label:'هزینه فروش از درآمد',unit:'درصد',min:0,max:10,step:1},
];
export default function Calculator(){
  const [inputs,setInputs]=useState<Inputs>(baseline);
  const result=calculate(inputs);
  const max=Math.max(1,...result.months.map(m=>Math.abs(m.cumulative)));
  const target=result.unitCost<=5;
  return <div className={c.calculator}>
    <div className={c.scenarios}><span>سناریوهای پیشنهادی</span>
      <button type="button" onClick={()=>setInputs({...scenarios.conservative})}>محافظه‌کارانه</button>
      <button type="button" onClick={()=>setInputs({...baseline})}>پایه</button>
      <button type="button" onClick={()=>setInputs({...scenarios.upside})}>خوش‌بینانه</button>
    </div>
    <div className={c.calcGrid}>
      <div className={c.controls}>
        {settings.map(f=><div key={f.key} className={c.control}>
          <div className={c.controlLabel}><label htmlFor={'reboot-'+f.key}>{f.label}</label><output htmlFor={'reboot-'+f.key}>{fa(inputs[f.key],2)} {f.unit}</output></div>
          <input id={'reboot-'+f.key} type="range" min={f.min} max={f.max} step={f.step} value={inputs[f.key]} onChange={e=>setInputs(prev=>({...prev,[f.key]:Number(e.target.value)}))}/>
        </div>)}
      </div>
      <div className={c.results} aria-live="polite">
        <div className={c.mainResult}><small>قیمت تمام‌شده هر گوشی سالم</small><strong>{mt(result.unitCost)}</strong><span className={target?c.ok:c.bad}>{target?'در محدوده هدف پنج میلیون تومانی':'بالاتر از هدف پنج میلیون تومانی'}</span><p>قبل از هزینه فروش و مالیات؛ با احتساب ذخیره گارانتی و استهلاک.</p></div>
        <div className={c.metricGrid}>
          <div><small>سرمایه پیشنهادی کل (با پایلوت)</small><strong>{mt(result.capital)}</strong></div>
          <div><small>سود عملیاتی ماه پایدار</small><strong>{mt(result.steady.profit)}</strong></div>
          <div><small>درآمد ماه پایدار</small><strong>{mt(result.steady.revenue)}</strong></div>
          <div><small>بازده خالص نقدی سال اول</small><strong className={result.roi>=0?c.ok:c.bad}>{fa(result.roi)}٪</strong></div>
          <div><small>بازیابی کل سرمایه در ۱۲ ماه</small><strong>{result.payback?fa(result.payback)+' ماه':'محقق نمی‌شود'}</strong></div>
          <div><small>نقطه سربه‌سر حسابداری ماهانه</small><strong>{result.breakEven===null?'ناپایدار':fa(result.breakEven)+' دستگاه'}{result.breakEven!==null&&result.breakEven>200?' (بالاتر از ظرفیت)':''}</strong></div>
          <div><small>سقف متوسط خرید برای هزینه ۵ میلیون</small><strong>{result.maxPurchase>0?mt(result.maxPurchase):'با این مفروضات ناممکن'}</strong></div>
          <div><small>گوشی حمایتی در سال اول</small><strong>{fa(result.yearImpact)} دستگاه</strong></div>
        </div>
      </div>
    </div>
    <div className={c.yearSummary}><div><small>درآمد ۱۲ ماه</small><strong>{mt(result.yearRevenue)}</strong></div><div><small>جریان نقدی عملیات سال اول</small><strong>{mt(result.yearCash)}</strong></div><div><small>سود حسابداری سال اول</small><strong>{mt(result.yearProfit)}</strong></div></div>
    <h3 className={c.chartHeading}>مسیر بازیابی سرمایه در سال اول</h3>
    <p className={c.muted}>جریان نقدی تجمعی پس از کسر کل سرمایه آغازین؛ همه مقادیر به میلیون تومان.</p>
    <div className={c.chart} role="img" aria-label="نمودار جریان نقدی تجمعی ۱۲ ماه">
      {result.months.map(m=><div key={m.month} className={c.chartCol} title={mt(m.cumulative)}>
        <div className={c.chartTrack}><div className={c.zeroLine}/><div className={m.cumulative<0?c.negativeBar:c.positiveBar} style={{height:(Math.abs(m.cumulative)/max*50)+'%'}}/></div>
        <bdi dir="ltr">{m.month}</bdi>
      </div>)}
    </div>
    <div className={c.chartLegend}><span className={c.bad}>● مانده منفی</span><span className={c.ok}>● مانده مثبت</span><span>ماه ۱: {mt(result.months[0].cumulative)} · ماه ۱۲: {mt(result.months[11].cumulative)}</span></div>
    <details className={c.explain}><summary>جدول ماهانه و فرمول‌ها</summary>
      <div className={c.tableWrap}><table><thead><tr><th>ماه</th><th>سالم</th><th>فروش</th><th>حمایتی</th><th>درآمد (میلیون)</th><th>جریان نقدی (میلیون)</th><th>مانده تجمعی (میلیون)</th></tr></thead><tbody>
      {result.months.map(m=><tr key={m.month}><td>{fa(m.month)}</td><td>{fa(m.n)}</td><td>{fa(m.paid)}</td><td>{fa(m.supported)}</td><td>{fa(m.revenue)}</td><td>{fa(m.cash)}</td><td>{fa(m.cumulative)}</td></tr>)}</tbody></table></div>
      <p>هزینه متغیر = (خرید + قطعات) ÷ بازده + ۰٫۱۵ لجستیک + ۰٫۲۵ ذخیره گارانتی. هزینه کامل = متغیر + (سربار نقدی + استهلاک ۲۴ ماهه) ÷ تولید سالم.</p>
      <p>ROI نقدی = (جریان نقدی عملیات ۱۲ ماه − کل سرمایه آغازین) ÷ کل سرمایه آغازین. ودیعه و موجودی در پایان سال آزاد فرض نشده‌اند. درآمد فقط فروش تجاری است؛ درآمد خدمات و اقلام بازیابی‌شده به آن اضافه نشده است.</p>
      <p>تیراژ ماه‌های ۱ تا ۳ به‌ترتیب ۲۵، ۵۰ و ۷۵ درصد ظرفیت انتخابی و از ماه ۴ ثابت است. فروش فوری کل سهم تجاری، ثبات قیمت‌ها و ظرفیت مفروض است؛ مالیات، بهره، نقدینگی ناشی از فروش نسیه و افزایش ظرفیت محاسبه نشده‌اند. سهم حمایتی رو به پایین گرد می‌شود.</p>
    </details>
  </div>;
}
