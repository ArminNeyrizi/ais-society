import type { Metadata } from 'next';
import Link from 'next/link';
import { BidiText } from '@/components/bidi-text';
import { phases, totals, fa, usd, shortUSD, bnToman, USD_TO_TOMAN, GPU_RATE } from './roadmap-data';
import { SupportPanel } from './support-panel';
import s from './agi.module.css';

export const metadata: Metadata = {
  title: 'مأموریت و نقشه راه توسعه AGI',
  description: 'برنامه پیشنهادی فنی، سرمایه، GPU، نیروی انسانی، معیارهای علمی و شفافیت مالی ابتکار AIS برای ایران.',
};

const budgetKeys = [
  {key:'compute', label:'GPU و پردازش',color:'#245dff'},
  {key:'payroll', label:'نیروی انسانی',color:'#10284d'},
  {key:'infra', label:'داده، ذخیره‌سازی و زیرساخت',color:'#7a90ba'},
  {key:'governance', label:'ایمنی، حقوقی و عملیات',color:'#8ca6ff'},
  {key:'reserve', label:'ذخیره ریسک',color:'#d2def5'},
] as const;
const funding = [
  {name:'بنیان‌گذار و سرمایه‌گذاران فرشته',share:60},
  {name:'حمایت سازمانی و اعتبار پردازشی',share:20},
  {name:'حمایت داوطلبانه مردم',share:10},
  {name:'گرنت و همکاری پژوهشی',share:10}
];
const sources = [
  ['Stanford AI Index 2026','https://hai.stanford.edu/ai-index/2026-ai-index-report'],
  ['NVIDIA H100 — مشخصات مرجع','https://www.nvidia.com/en-eu/data-center/h100/'],
  ['Lambda — نرخ‌های عمومی اجاره GPU','https://lambda.ai/instances'],
  ['DeepSeek-V3 Technical Report','https://arxiv.org/abs/2412.19437'],
  ['Chinchilla — پژوهش مقیاس محاسباتی','https://arxiv.org/abs/2203.15556'],
  ['Ai2 — پژوهش باز OLMo','https://allenai.org/olmo2'],
  ['فرابورس — مرجع استعلام تأمین مالی جمعی','https://www.ifb.ir/'],
  ['BIS — الزامات کنترل صادرات ایران','https://media.bis.gov/licensing/country-guidance/iran-export-controls'],
  ['نرخ مرجع ارز (قابل تغییر)','https://alanchand.com/currencies-price/usd']
];
const first=phases[0];
const earlyCapital=phases.slice(0,3).reduce((a,p)=>a+p.total,0);
function rangeFor(i:number){
  const before=phases.slice(0,i).reduce((n,p)=>n+p.months,0);
  return 'ماه '+fa(before+1)+' تا '+fa(before+phases[i].months);
}
export default function AGIPage(){
  return <main className={s.root} dir="rtl" lang="fa">
    <header className={s.header}>
      <div className={s.headerInner}>
        <Link className={s.brand} href="/" aria-label="صفحه اصلی AIS"><img src="/logo.svg" width={32} height={32} alt=""/><span>AIS</span></Link>
        <nav className={s.nav} aria-label="ناوبری نقشه راه">
          <Link href="/research">برنامه‌های پژوهشی</Link><a href="#mission">مأموریت</a><a href="#roadmap">نقشه راه</a><a href="#budget">بودجه</a><a href="#transparency">شفافیت</a><Link href="/docs">مستندات</Link>
        </nav>
        <a className={s.navCTA} href="#support">مشارکت</a>
      </div>
    </header>
    <section className={s.hero} id="mission">
      <div className={s.wrap}>
        <div className={s.heroLayout}>
          <div className={s.heroCopy}>
            <p className={s.eyebrow}><bdi lang="en" dir="ltr">AIS · AGI INITIATIVE</bdi> <span>نسخه برنامه‌ریزی ۱.۰</span></p>
            <h1>آینده هوش مصنوعی را <em>با هم</em> می‌سازیم.</h1>
            <p className={s.lead}>مأموریت ما این است که ایران در پیشرفت علمی هوش مصنوعی از جهان عقب نماند و در مسیر توسعه هوش مصنوعی عمومی ایمن و سودمند، مشارکت مستقل و مؤثر داشته باشد.</p>
            <BidiText as="p" className={s.englishMission}>To ensure that artificial general intelligence benefits all people of Iran.</BidiText>
            <div className={s.actions}><a href="#roadmap" className={s.primary}>مشاهده نقشه راه <span aria-hidden="true">↓</span></a><a href="#support" className={s.secondary}>چگونه کمک کنیم؟</a></div>
          </div>
          <div className={s.heroCard}>
            <div className={s.heroCardTop}><span>هدف اولیه تأمین مالی</span><span className={s.status}><i/> برنامه پیشنهادی</span></div>
            <div className={s.heroAmount} dir="ltr">{shortUSD(first.total)}</div>
            <p>{bnToman(first.total)} با نرخ برنامه‌ریزی</p>
            <div className={s.heroMetrics}><div><strong>{fa(first.months)} ماه</strong><span>مدت فاز اول</span></div><div><strong>{fa(first.fte)} نفر</strong><span>نیروی تمام‌وقت</span></div><div><strong><bdi dir="ltr">{first.peak}</bdi></strong><span><bdi lang="en" dir="ltr">GPU</bdi> هم‌زمان در اوج</span></div></div>
            <div className={s.heroSteps}>{phases.map((p,i)=><a href={'#phase-'+p.id} key={p.id} aria-label={'رفتن به فاز '+fa(i+1)}><b>{p.id}</b><span>{shortUSD(p.total)}</span></a>)}</div>
            <small>سرمایه، ظرفیت سخت‌افزار و پیشرفت واقعی هنوز احراز نشده‌اند.</small>
          </div>
        </div>
        <div className={s.statStrip}>
          <div><small>مسیر سناریوی کامل</small><strong>{fa(totals.months)} ماه</strong></div>
          <div><small>کل بودجه مشروط</small><strong dir="ltr">{shortUSD(totals.capital)}</strong></div>
          <div><small>ساعت کل GPU معادل</small><strong dir="ltr">{fa(totals.hours)}</strong></div>
          <div><small>فازهای پژوهشی</small><strong>{fa(phases.length)} فاز</strong></div>
        </div>
      </div>
    </section>
    <section className={s.section} aria-labelledby="why-title">
      <div className={s.wrap}>
        <div className={s.sectionHead}><p className={s.kicker}>مأموریت علمی</p><h2 id="why-title">مسابقه‌ای که باید با علم و اعتماد در آن مشارکت کنیم.</h2><p>هدف ما تقلید از یک مدل یا وعده دستیابی به AGI نیست. برای ساخت توان پژوهشی پایدار، ابتدا داده، ارزیابی، استعداد و شواهد علمی را توسعه می‌دهیم؛ سپس تنها با عبور از معیارهای ایمنی، فنی و اقتصادی مقیاس را افزایش می‌دهیم.</p></div>
        <div className={s.principles}>
          <div><h3>ظرفیت علمی</h3><p>مدل‌سازی، زبان فارسی، ریاضیات، علوم و مهندسی؛ تربیت و جذب پژوهشگر.</p></div>
          <div><h3>بهره‌وری محاسباتی</h3><p>رقابت بر مبنای کیفیت به‌ازای هزینه؛ نه تعداد GPU به‌تنهایی.</p></div>
          <div><h3>ایمنی و منافع عمومی</h3><p>ارزیابی مستقل، مدیریت ریسک، داده مجاز، انتشار مسئولانه و دسترسی عادلانه.</p></div>
        </div>
      </div>
    </section>
    <section className={s.section} id="roadmap">
      <div className={s.wrap}>
        <div className={s.sectionHead}><BidiText as="p" className={s.kicker}>Roadmap · 78 months</BidiText><h2>از اولین آزمایش تا پژوهش پیشرفته.</h2><p>هر فاز مستقل و مشروط است. مبلغ هر فاز کل هزینه تخمینی همان بازه است، نه مبلغ جذب‌شده؛ برای ادامه باید معیار عبور و تأمین مالی فاز بعد بررسی شوند.</p></div>
        <div className={s.phaseNav}>{phases.map((p,i)=><a key={p.id} href={'#phase-'+p.id}><span>{p.id}</span><strong>{p.title}</strong><small>{rangeFor(i)}</small></a>)}</div>
        <div className={s.phases}>{phases.map((p,i)=>{
          const cumulative=phases.slice(0,i+1).reduce((n,x)=>n+x.total,0);
          return <details key={p.id} className={s.phase} id={'phase-'+p.id} open={i===0}>
            <summary>
              <div className={s.phaseTitle}><span className={s.phaseNum} dir="ltr">{p.id}</span><div><BidiText as="span" className={s.phaseLabel}>{p.label}</BidiText><h3>{p.title}</h3><small>{rangeFor(i)} · {fa(p.months)} ماه</small></div></div>
              <div className={s.phaseQuick}><div><small>سرمایه فاز</small><strong dir="ltr">{shortUSD(p.total)}</strong></div><div><small>GPU اوج</small><strong><bdi dir="ltr">{p.peak}</bdi></strong></div><div><small><bdi dir="ltr" lang="en">FTE</bdi></small><strong>{fa(p.fte)} نفر</strong></div></div>
              <span className={s.chevron} aria-hidden="true">⌄</span>
            </summary>
            <div className={s.phaseBody}>
              <div className={s.phaseData}><div><small>معادل تومان</small><strong>{bnToman(p.total)}</strong></div><div><small>GPU-hour معادل H100</small><strong dir="ltr">{fa(p.hours)}</strong></div><div><small>بودجه تجمعی</small><strong dir="ltr">{usd(cumulative)}</strong></div><div><small>هزینه متوسط ماهانه</small><strong dir="ltr">{usd(p.total/p.months)}</strong></div></div>
              <div className={s.phaseColumns}>
                <div><h4>دستاوردهای هدف</h4><ul className={s.deliverables}>{p.deliver.map(d=><BidiText as="li" key={d}>{d}</BidiText>)}</ul><h4>ترکیب تیم ({fa(p.fte)} نیروی تمام‌وقت)</h4><BidiText as="p">{p.team}</BidiText><p className={s.small}>میانگین هزینه تمام‌شده هر نفر در ماه: <bdi dir="ltr"><b>{usd(p.rate)}</b></bdi></p><h4>مسیر پیشنهادی جذب سرمایه</h4><BidiText as="p">{p.funding}</BidiText></div>
                <div><h4>ریز بودجه فاز</h4><div className={s.allocationBar} aria-hidden="true">{budgetKeys.map(b=><div key={b.key} style={{width:(p[b.key]/p.total*100)+'%',background:b.color}}/>)}</div>
                  <dl className={s.budgetList}>{budgetKeys.map(b=><div key={b.key}><dt><i style={{background:b.color}}/>{b.label}</dt><dd dir="ltr">{usd(p[b.key])}</dd></div>)}<div className={s.budgetTotal}><dt>جمع</dt><dd dir="ltr">{usd(p.total)}</dd></div></dl><p className={s.small}>مبنای پردازش: {fa(p.hours)} ساعت × <bdi dir="ltr">{usd(GPU_RATE)}</bdi>. ظرفیت اوج، تعداد GPU هم‌زمان اجاره‌ای/اشتراکی در زمان نیاز است؛ به معنی خرید یا مالکیت GPU نیست.</p></div>
              </div>
              <div className={s.gate}><b>معیار تصمیم برای عبور</b><BidiText as="p">{p.gate}</BidiText></div>
            </div>
          </details>
        })}</div>
      </div>
    </section>
    <section className={s.section} id="budget">
      <div className={s.wrap}>
        <div className={s.sectionHead}><BidiText as="p" className={s.kicker}>Financial model</BidiText><h2>هر دلار چگونه تخصیص پیدا می‌کند؟</h2><p>بودجه پایه از پایین به بالا محاسبه شده است: ساعت GPU، هزینه تمام‌شده افراد، زیرساخت، حکمرانی و ذخیره ریسک. اعداد مربوط به برآورد ۲۷ آذر ۱۴۰۵ بوده و باید در زمان شروع هر فاز به‌روزرسانی شوند.</p></div>
        <div className={s.financialGrid}>
          <div className={s.panel}><h3>کل بودجه مشروط شش فاز</h3><strong className={s.bigNumber} dir="ltr">{shortUSD(totals.capital)}</strong><p>{bnToman(totals.capital)} · در {fa(totals.months)} ماه</p><div className={s.allocationBar}>{budgetKeys.map(b=><div key={b.key} style={{width:totals[b.key]/totals.capital*100+'%',background:b.color}}/>)}</div>
            <dl className={s.budgetList}>{budgetKeys.map(b=><div key={b.key}><dt><i style={{background:b.color}}/>{b.label}</dt><dd dir="ltr">{shortUSD(totals[b.key])} <small>{(totals[b.key]/totals.capital*100).toFixed(1)}%</small></dd></div>)}</dl></div>
          <div className={s.panel}><h3>فرضیات و حساسیت هزینه</h3><dl className={s.assumptions}><div><dt>نرخ ثابت سناریوی GPU معادل H100</dt><dd dir="ltr">{usd(GPU_RATE)}/h</dd></div><div><dt>نرخ تبدیل برنامه‌ریزی</dt><dd>{fa(USD_TO_TOMAN)} تومان / دلار</dd></div><div><dt>کل بودجه در نرخ ۲٫۵ دلار/GPU-hour</dt><dd dir="ltr">{shortUSD(totals.capital-totals.compute+totals.hours*2.5)}</dd></div><div><dt>کل بودجه در نرخ ۶٫۵ دلار/GPU-hour</dt><dd dir="ltr">{shortUSD(totals.capital-totals.compute+totals.hours*6.5)}</dd></div></dl>
          <p className={s.small}>برآورد برنامه‌ریزی با اجاره ظرفیت، نه خرید دیتاسنتر. هزینه آزادسازی و مجوز قانونی، نرخ واقعی تأمین در ایران، مالیات و ریسک ارزی باید جداگانه با پیش‌فاکتور و بررسی حقوقی سنجیده شوند. مشخصات و نرخ‌های بین‌المللی صرفاً مرجع مقایسه‌اند؛ دسترسی به عرضه‌کنندگان مفروض نیست.</p></div>
        </div>
        <div className={s.panel+' '+s.fundPanel}><h3>ترکیب پیشنهادی تأمین فاز اول</h3><p>هدف: <bdi dir="ltr">{usd(first.total)}</bdi>، معادل {bnToman(first.total)}. این ترکیب یک طرح پیشنهادی است، نه وضعیت تأمین شده.</p><div className={s.fundingRows}>{funding.map((f)=><div key={f.name}><span>{f.name}</span><div className={s.fundingTrack}><i style={{width:f.share+'%'}}/></div><b>{fa(f.share)}٪</b><strong dir="ltr">{usd(first.total*f.share/100)}</strong></div>)}</div></div>
        <div className={s.panel+' '+s.fundPanel}><h3>درآمدزایی و بازگشت سرمایه</h3><p>API، اشتراک، قرارداد سازمانی و لایسنس مدل می‌توانند هزینه پژوهش را پشتیبانی کنند. کمک مردمی بلاعوض سرمایه‌گذاری نیست. نمونه محاسباتی برای سرمایه سه فاز نخست (<bdi dir="ltr">{usd(earlyCapital)}</bdi>): جریان نقدی تجمعی پنج‌ساله بعد از هزینه‌های جاری، قبل از کسر سرمایه اولیه.</p><div className={s.roiGrid}>{[{name:'زیان‌ده',cash:500000},{name:'نزدیک سربه‌سر',cash:2000000},{name:'رشد بالا',cash:5000000}].map(c=><div key={c.name}><span>{c.name}</span><strong dir="ltr">{((c.cash-earlyCapital)/earlyCapital*100).toFixed(1)}%</strong><small>جریان نقدی <bdi dir="ltr">{shortUSD(c.cash)}</bdi></small></div>)}</div><p className={s.small}>این سناریوها پیش‌بینی یا تضمین سود و پیشنهاد فروش سهام نیستند؛ سرمایه‌گذار ممکن است کل سرمایه‌اش را از دست بدهد.</p></div>
      </div>
    </section>
    <section className={s.section+' '+s.transparency} id="transparency">
      <div className={s.wrap}>
        <div className={s.sectionHead}><BidiText as="p" className={s.kicker}>Public accountability</BidiText><h2>شفافیت، شرط اعتماد است.</h2><p>دسترسی عمومی به گزارش پیشرفت و هزینه‌ها باید از روز اول برقرار شود. در حال حاضر داده حسابرسی‌شده‌ای برای اعلام میزان جذب و مصرف وجود ندارد.</p></div>
        <div className={s.principles}><div><h3>گزارش مالی ماهانه</h3><p>هدف، دریافتی تأییدشده، مصرف، موجودی، قراردادها و تضاد منافع؛ بدون انتشار هویت حامیان بدون رضایت.</p></div><div><h3>گزارش علمی فصلی</h3><p>داده و مجوز، نسخه مدل، GPU-hour واقعی، کیفیت، هزینه، خطاها و شواهد بازتولید.</p></div><div><h3>نظارت مستقل</h3><p>شورای علمی، ممیزی مالی و حقوقی، ارزیابی ایمنی، توقف در صورت ریسک غیرقابل قبول.</p></div></div>
        <div className={s.notice}><b>وضعیت فعلی: مرحله بنیان‌گذاری</b><p>این صفحه نقشه راه پیشنهادی است، نه گزارش عملکرد، اعلام ثبت حقوقی، تعهد تأمین سرمایه یا وعده رسیدن به AGI. پیش از هر تأمین مالی سرمایه‌گذاری یا دریافت عمومی وجه، سازوکار قانونی، حساب اختصاصی و شیوه گزارش‌دهی باید مشخص شوند. تأمین سرمایه از مردم با وعده بازده فقط از مسیر مجاز و قرارداد روشن انجام می‌شود.</p></div>
      </div>
    </section>
    <section className={s.section} id="support">
      <div className={s.wrap}>
        <div className={s.sectionHead}><BidiText as="p" className={s.kicker}>Community &amp; investment</BidiText><h2>در این مسیر مشارکت کنید.</h2><p>پژوهشگران، مهندسان، دانشگاه‌ها، شرکت‌ها و مردم می‌توانند با دانش، داده دارای مجوز، اعتبار محاسباتی قانونی، همکاری پژوهشی یا حمایت داوطلبانه مشارکت کنند.</p></div>
        <SupportPanel/>
        <div className={s.notice}><b>سرمایه‌گذاری و همکاری حرفه‌ای</b><p>طرح تجاری، ارزیابی ریسک، ساختار حقوقی و شرایط مالکیت باید قبل از جذب رسمی سرمایه ارائه شوند. برای مشاهده برنامه و مشارکت فنی می‌توانید <a href="https://github.com/ArminNeyrizi/ais-society" target="_blank" rel="noreferrer">مخزن عمومی AIS</a> را بررسی کنید. صندوق یا سکوی سرمایه‌گذاری در این صفحه فعال نیست.</p></div>
      </div>
    </section>
    <section className={s.section} id="sources"><div className={s.wrap}><div className={s.sectionHead}><h2>مبنای برآورد و منابع</h2><p>منابع زیر برای مقایسه صنعت و تعریف فرضیات استفاده شده‌اند. برآوردهای منابع انسانی، مقیاس مدل و هزینه هر فاز، سناریوی طراحی AIS هستند، نه پیشنهاد رسمی فروشنده یا نقل مستقیم از منابع.</p></div><ul className={s.sources}>{sources.map(([name,url])=><li key={url}><a href={url} target="_blank" rel="noreferrer"><BidiText as="span">{name}</BidiText> <span aria-hidden="true">↗</span></a></li>)}</ul><p className={s.small}>هزینه گزارش‌شده آموزش رسمی DeepSeek-V3 حدود ۵٫۵۷۶ میلیون دلار با ۲٫۷۸۸ میلیون GPU-hour از نوع H800 بوده و هزینه تحقیقات قبلی را پوشش نمی‌دهد؛ بنابراین معادل کل هزینه راه‌اندازی یک آزمایشگاه AI نیست.</p></div></section>
    <footer className={s.footer}><div className={s.wrap}><Link href="/" className={s.footerBrand}>AIS<span>Artificial Intelligence for Society</span></Link><p>مأموریت‌محور · برنامه پیشنهادی عمومی · نسخه ۱.۰</p><Link href="/research">برنامه‌های پژوهشی</Link><Link href="/docs">مستندات AIS</Link></div></footer>
  </main>;
}
