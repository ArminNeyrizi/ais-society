'use client';
import { useState } from 'react';
import type { Language } from './posts';
import s from './blog.module.css';

const strings = {
 fa: { badge:'آزمایش تعاملی', title:'آزمایشگاه مارکوف', desc:'احتمال‌های ماندن در هر حالت را تغییر دهید و مسیر تصادفی را اجرا کنید. مدل همیشه از یک روز آفتابی شروع می‌شود.', sunny:'آفتابی', rainy:'بارانی', staySunny:'آفتابی ← آفتابی', stayRainy:'بارانی ← بارانی', step:'یک گام', many:'۱۰۰ گام', reset:'شروع دوباره', moves:'گام‌های اجراشده', now:'حالت فعلی', sample:'سهم مشاهده‌شده', predicted:'سهم بلندمدت نظری', recent:'آخرین ۴۰ حالت', empty:'هنوز گامی اجرا نشده است.', note:'با افزایش تعداد گام‌ها، سهم تجربی معمولاً به توزیع پایدار نزدیک می‌شود؛ ولی مسیر هر بار متفاوت است. تغییر احتمال‌ها مسیر را بازنشانی می‌کند.', matrix:'ماتریس انتقال (سطر: امروز، ستون: فردا)', model:'این مدل آموزشی است و پیش‌بینی واقعی آب‌وهوا نیست.', question:'اگر احتمال ماندن در حالت بارانی زیاد شود، چه اتفاقی می‌افتد؟', answer:'در صورت ثابت ماندن احتمال دیگر، سهم بلندمدت روزهای بارانی افزایش می‌یابد. خودتان با لغزنده‌ها امتحان کنید.' },
 en: { badge:'Interactive lab', title:'Markov laboratory', desc:'Change the probability of staying in each state, then run a random sequence. The model always starts with a sunny day.', sunny:'Sunny', rainy:'Rainy', staySunny:'Sunny → Sunny', stayRainy:'Rainy → Rainy', step:'One step', many:'100 steps', reset:'Restart', moves:'Steps simulated', now:'Current state', sample:'Observed share', predicted:'Theoretical long-run share', recent:'Last 40 states', empty:'No steps simulated yet.', note:'With more steps, empirical shares generally approach the stationary distribution, but each random path is different. Changing probabilities resets the sample.', matrix:'Transition matrix (row: today, column: tomorrow)', model:'This is an educational model, not a real weather forecast.', question:'What happens if the chance of staying rainy increases?', answer:'With the other probability fixed, the long-run share of rainy days increases. Try it using the sliders.' },
};
type Sample = { state: 0|1; sunny: number; steps: number; recent: (0|1)[] };
const initial = (): Sample => ({state:0,sunny:0,steps:0,recent:[]});
export default function MarkovLab({ language }: { language: Language }) {
 const t = strings[language], [p,setP] = useState(80), [q,setQ] = useState(60), [sample,setSample] = useState<Sample>(initial);
 const pct = (n: number) => new Intl.NumberFormat(language === 'fa'?'fa-IR':'en-US',{style:'percent',maximumFractionDigits:1}).format(n);
 const num = (n: number) => new Intl.NumberFormat(language === 'fa'?'fa-IR':'en-US').format(n);
 const stationary = (100-q)/(200-p-q);
 const observed = sample.steps?sample.sunny/sample.steps:0;
 const names=[t.sunny,t.rainy];
 function change(which:'p'|'q',value:number) { if(which==='p')setP(value);else setQ(value);setSample(initial()); }
 function run(count:number) {
  let {state,sunny,steps,recent}=sample;
  const path=[...recent];
  for(let i=0;i<count;i++){const draw=Math.random();state=state===0?(draw<p/100?0:1):(draw<q/100?1:0);sunny+=state===0?1:0;steps++;path.push(state);}
  setSample({state,sunny,steps,recent:path.slice(-40)});
 }
 return <section id="lab" className={s.lab} aria-labelledby="lab-heading">
  <div className={s.labHeading}><div><span className={s.topic}>{t.badge}</span><h2 id="lab-heading">{t.title}</h2><p>{t.desc}</p></div><bdi dir="ltr" className={s.codeBadge}>P(Xₜ₊₁ | Xₜ)</bdi></div>
  <div className={s.labGrid}>
   <div className={s.controlPanel}>
    <label htmlFor="sunny-prob">{t.staySunny}<output dir="ltr">{p}%</output></label><input id="sunny-prob" dir="ltr" type="range" min="5" max="95" step="5" value={p} onChange={e=>change('p',Number(e.target.value))}/>
    <label htmlFor="rainy-prob">{t.stayRainy}<output dir="ltr">{q}%</output></label><input id="rainy-prob" dir="ltr" type="range" min="5" max="95" step="5" value={q} onChange={e=>change('q',Number(e.target.value))}/>
    <p className={s.matrixLabel}>{t.matrix}</p>
    <table className={s.matrix} dir="ltr"><thead><tr><th></th><th dir="auto">{t.sunny}</th><th dir="auto">{t.rainy}</th></tr></thead><tbody><tr><th dir="auto">{t.sunny}</th><td>{p}%</td><td>{100-p}%</td></tr><tr><th dir="auto">{t.rainy}</th><td>{100-q}%</td><td>{q}%</td></tr></tbody></table>
   </div>
   <div className={s.simulation}>
    <div className={s.current}><div><small>{t.now}</small><strong className={sample.state===0?s.sunText:s.rainText}>{sample.state===0?'☀':'☂'} {names[sample.state]}</strong></div><div><small>{t.moves}</small><strong data-testid="steps">{num(sample.steps)}</strong></div></div>
    <div className={s.barText}><span>{t.predicted}</span><bdi dir="ltr">{pct(stationary)} / {pct(1-stationary)}</bdi></div>
    <div className={s.bar} dir="ltr" aria-label={t.predicted}><span style={{width:stationary*100+'%'}}/><span style={{width:(1-stationary)*100+'%'}}/></div>
    <div className={s.barText}><span>{t.sample}</span><bdi dir="ltr" data-testid="observed">{sample.steps?pct(observed)+' / '+pct(1-observed):'—'}</bdi></div>
    <div className={s.bar} dir="ltr" aria-label={t.sample}>{sample.steps>0&&<><span style={{width:observed*100+'%'}}/><span style={{width:(1-observed)*100+'%'}}/></>}</div>
    <div className={s.legend}><span><i/>{t.sunny}</span><span><i/>{t.rainy}</span></div>
    <div className={s.buttons}><button type="button" onClick={()=>run(1)}>{t.step}</button><button type="button" className={s.primary} onClick={()=>run(100)}>{t.many}</button><button type="button" onClick={()=>setSample(initial())}>{t.reset}</button></div>
   </div>
  </div>
  <div className={s.sequenceBox}><strong>{t.recent}</strong><div className={s.sequence} dir="ltr" aria-label={t.recent}>{sample.recent.length?sample.recent.map((v,i)=><span key={i} title={names[v]} className={v===0?s.sunCell:s.rainCell}>{v===0?'☀':'☂'}</span>):<span className={s.empty}>{t.empty}</span>}</div></div>
  <p className={s.labNote}>{t.note} {t.model}</p>
  <details className={s.question}><summary>{t.question}</summary><p>{t.answer}</p></details>
 </section>;
}
