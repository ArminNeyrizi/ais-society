import type { Metadata } from 'next';
import Link from 'next/link';
import { BidiText } from '@/components/bidi-text';
import { phases, totals, fa, bn, budgetKeys, sources, stack, benchmarks, markets } from './roadmap-data';
import { SupportPanel } from './support-panel';
import { InvestorDashboard } from './investor-dashboard';
import s from './agi.module.css';

export const metadata: Metadata = {
  title: 'مأموریت، نقشه راه و طرح سرمایه‌گذاری AGI',
  description: 'برنامه سه‌ساله پژوهش AIS بر پایه فناوری باز، بودجه تومانی، محصولات تجاری و شبیه‌ساز درآمد و بازده سرمایه‌گذاری.',
};
const first=phases[0];
function rangeFor(i:number){
  const before=phases.slice(0,i).reduce((n,p)=>n+p.months,0);
  return 'ماه '+fa(before+1)+' تا '+fa(before+phases[i].months);
}
export default function AGIPage(){
  return <main className={s.root} dir="rtl" lang="fa">
    <header className={s.header}><div className={s.headerInner}>
      <Link className={s.brand} href="/" aria-label="صفحه اصلی AIS"><img src="/logo.svg" width={32} height={32} alt=""/><span>AIS</span></Link>
      <nav className={s.nav} aria-label="ناوبری نقشه راه">
        <a href="#mission">مأموریت</a><a href="#roadmap">نقشه راه</a><a href="#budget">بودجه</a><a href="#business">درآمدزایی</a><a href="#investors">شبیه‌ساز سرمایه</a><a href="#transparency">شفافیت</a><Link href="/docs">مستندات</Link>
      </nav><a className={s.navCTA} href="#support">مشارکت</a>
    </div></header>
    <section className={s.hero} id="mission"><div className={s.wrap}>
      <div className={s.heroLayout}>
        <div className={s.heroCopy}>
          <p className={s.eyebrow}><bdi lang="en" dir="ltr">AIS · AGI INITIATIVE</bdi><span>نسخه ۲.۰ · ۲۷ آذر ۱۴۰۵</span></p>
          <h1>هوش عمومی را <em>با علم</em> می‌سازیم.</h1>
          <p className={s.lead}>مأموریت AIS، ساخت توان مستقل پژوهش هوش مصنوعی عمومی در ایران با استعدادهای علمی، فناوری متن‌باز و سرمایه‌گذاری مرحله‌ای است. برای ایجاد ارزش اقتصادی منتظر دستیابی به AGI نمی‌مانیم.</p>
          <BidiText as="p" className={s.englishMission}>To ensure that artificial general intelligence benefits all people of Iran.</BidiText>
          <div className={s.actions}><a href="#roadmap" className={s.primary}>مشاهده نقشه راه</a><a href="#investors" className={s.secondary}>محاسبه بازده سرمایه</a></div>
        </div>
        <div className={s.heroCard}>
          <div className={s.heroCardTop}><span>هدف سرمایه اولیه ۹۰روزه</span><span className={s.status}><i/> برنامه پیشنهادی</span></div>
          <div className={s.heroAmount}>{fa(first.total,1)} <span className={s.heroUnit}>میلیارد تومان</span></div>
          <p>با حمایت سخت‌افزاری دانشگاه یا حامیان: ۱٫۶ میلیارد تومان</p>
          <div className={s.heroMetrics}><div><strong>۳ ماه</strong><span>فاز نخست</span></div><div><strong>۴ نفر</strong><span>تیم پژوهش</span></div><div><strong>۲ کارت</strong><span>GPU محلی</span></div></div>
          <div className={s.heroSteps}>{phases.map((p,i)=><a href={'#phase-'+p.id} key={p.id} aria-label={'رفتن به فاز '+fa(i+1)}><b>فاز {fa(i+1)}</b><span>{bn(p.total,1)}</span></a>)}</div>
          <small>بودجه هدف است؛ نه سرمایه جذب‌شده، پیشنهاد سهام یا تضمین AGI.</small>
        </div>
      </div>
      <div className={s.statStrip}>
        <div><small>افق پژوهش</small><strong>{fa(totals.months)} ماه</strong></div>
        <div><small>بودجه سال اول پژوهش</small><strong>۱۰ میلیارد تومان</strong></div>
        <div><small>بودجه پژوهش سه‌ساله</small><strong>{bn(totals.capital,0)}</strong></div>
        <div><small>سرمایه بیرونی پیشنهادی مشروط به فروش</small><strong>۱۲–۱۵ میلیارد تومان</strong></div>
      </div>
    </div></section>
    <section className={s.section}><div className={s.wrap}>
      <div className={s.sectionHead}><p className={s.kicker}>استراتژی علمی</p><h2>از دستاوردهای باز شروع می‌کنیم، نه از صفر.</h2><p>تمرکز بر کشف روش‌های کارآمدتر برای تعمیم، استدلال، یادگیری مستمر و حافظه؛ نه صرفاً بزرگ‌تر کردن مدل یا ساخت چت‌بات فارسی.</p></div>
      <div className={s.principles}>
        <div><h3>سرمایه انسانی</h3><p>جذب رقابتی نخبگان شریف، تهران و سایر دانشگاه‌ها؛ همکاری علمی با محققان ایرانی و بین‌المللی. هیچ مشارکت دانشگاهی هنوز مفروض نیست.</p></div>
        <div><h3>فناوری باز و کم‌هزینه</h3><p>مدل‌های وزن‌باز، داده و ابزارهای دارای مجوز، مدل‌های کوچک و آزمایش کنترل‌شده پیش از خرید GPU بیشتر.</p></div>
        <div><h3>تحقیق مسئولانه</h3><p>ارزیابی مستقل، مستندسازی داده و هزینه، محدودیت دسترسی، توقف ایمن و انتشار مسئولانه.</p></div>
      </div>
    </div></section>
    <section className={s.section} id="roadmap"><div className={s.wrap}>
      <div className={s.sectionHead}><p className={s.kicker}><bdi dir="ltr" lang="en">Technical Roadmap · 36 months</bdi></p><h2>چهار فاز، چهار تصمیم سرمایه‌گذاری.</h2><p>هر فاز به شواهد علمی، دسترسی قانونی به منابع، ارزیابی ایمنی و تأمین مالی فاز بعد وابسته است. برای جزئیات هر فاز روی آن کلیک کنید.</p></div>
      <div className={s.phaseNav}>{phases.map((p,i)=><a key={p.id} href={'#phase-'+p.id}><span>فاز {fa(i+1)}</span><strong>{p.title}</strong><small>{rangeFor(i)} · {bn(p.total,1)}</small></a>)}</div>
      <div className={s.phases}>{phases.map((p,i)=>{
        const cumulative=phases.slice(0,i+1).reduce((n,x)=>n+x.total,0);
        const localHours=Math.round(p.gpu*p.months*730*0.60);
        return <details key={p.id} className={s.phase} id={'phase-'+p.id} open={i===0}>
          <summary><div className={s.phaseTitle}><span className={s.phaseNum}>{fa(i+1)}</span><div><BidiText as="span" className={s.phaseLabel}>{p.label}</BidiText><h3>{p.title}</h3><small>{rangeFor(i)} · {fa(p.months)} ماه</small></div></div>
          <div className={s.phaseQuick}><div><small>سرمایه فاز</small><strong>{bn(p.total,1)}</strong></div><div><small>GPU محلی هدف</small><strong>{fa(p.gpu)} کارت</strong></div><div><small>تیم تمام‌وقت</small><strong>{fa(p.fte)} نفر</strong></div></div><span className={s.chevron} aria-hidden="true">⌄</span></summary>
          <div className={s.phaseBody}>
            <div className={s.phaseData}><div><small>بودجه تجمعی</small><strong>{bn(cumulative)}</strong></div><div><small>هزینه متوسط ماهانه</small><strong>{bn(p.total/p.months)}</strong></div><div><small>ساعت هدف GPU محلی*</small><strong>{fa(localHours)}</strong></div><div><small>اجاره تکمیلی GPU</small><strong>{bn(p.compute)}</strong></div></div>
            <div className={s.phaseColumns}>
              <div><h4>دستاوردهای هدف</h4><ul className={s.deliverables}>{p.deliver.map(d=><BidiText as="li" key={d}>{d}</BidiText>)}</ul><h4>ترکیب تیم</h4><p>{p.team}</p><p className={s.small}>* تخمین با ۶۰٪ بهره‌برداری و توسعه ظرفیت از ابتدای فاز، نه ظرفیت احرازشده؛ کارت‌های محلی معادل H100 نیستند.</p></div>
              <div><h4>ریز بودجه فاز</h4><div className={s.allocationBar} aria-hidden="true">{budgetKeys.map(b=><div key={b.key} style={{width:p[b.key]/p.total*100+'%',background:b.color}}/>)}</div>
              <dl className={s.budgetList}>{budgetKeys.map(b=><div key={b.key}><dt><i style={{background:b.color}}/>{b.label}</dt><dd>{bn(p[b.key])}</dd></div>)}<div className={s.budgetTotal}><dt>جمع</dt><dd>{bn(p.total)}</dd></div></dl></div>
            </div><div className={s.gate}><b>معیار تصمیم برای عبور</b><p>{p.gate}</p></div>
          </div>
        </details>})}</div>
      <div className={s.techGrid}>
        <div className={s.panel}><h3>زیرساخت نرم‌افزاری</h3><dl className={s.techList}>{stack.map(([a,b])=><div key={a}><dt>{a}</dt><dd><bdi lang="en" dir="ltr">{b}</bdi></dd></div>)}</dl><p className={s.small}>مجوز وزن‌ها، داده و کد به تفکیک بررسی می‌شود؛ OLMo علاوه بر وزن‌ها، داده و کد آموزش را منتشر کرده است.</p></div>
        <div className={s.panel}><h3>معیارهای موفقیت علمی</h3><dl className={s.techList}>{benchmarks.map(([a,b])=><div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl><p className={s.small}>آزمون‌ها از داده آموزش جدا، روش‌ها ثبت و نتایج مستقل ارزیابی می‌شوند. نمره یک بنچمارک اثبات AGI نیست.</p></div>
      </div>
    </div></section>
    <section className={s.section} id="budget"><div className={s.wrap}>
      <div className={s.sectionHead}><p className={s.kicker}><bdi lang="en" dir="ltr">Research Budget</bdi></p><h2>هر تومان، یک هدف مشخص.</h2><p>بودجه بر مبنای هزینه‌های ایران در آذر ۱۴۰۵، با قیمت ثابت و بدون تورم محاسبه شده است. این ارقام تخمینی هستند و با پیش‌فاکتور و قرارداد به‌روز می‌شوند.</p></div>
      <div className={s.financialGrid}>
        <div className={s.panel}><h3>تخصیص کل بودجه پژوهشی</h3><strong className={s.bigNumber}>{bn(totals.capital,0)}</strong><div className={s.allocationBar} aria-label="ترکیب بودجه">{budgetKeys.map(b=><div key={b.key} style={{width:totals[b.key]/totals.capital*100+'%',background:b.color}}/>)}</div><dl className={s.budgetList}>{budgetKeys.map(b=><div key={b.key}><dt><i style={{background:b.color}}/>{b.label}</dt><dd>{bn(totals[b.key])} · {fa(totals[b.key]/totals.capital*100,1)}٪</dd></div>)}</dl></div>
        <div className={s.panel}><h3>هزینه تجمعی فازها</h3><div className={s.chartRows}>{phases.map((p,i)=>{const total=phases.slice(0,i+1).reduce((a,item)=>a+item.total,0);return <div className={s.chartRow} key={p.id}><span>فاز {fa(i+1)}</span><div className={s.chartTrack}><div style={{width:total/totals.capital*100+'%'}}/></div><b>{bn(total,1)}</b></div>})}</div><p className={s.small}>اگر تجهیزات فاز نخست از طریق شریک دانشگاهی یا حامی فراهم شود، هزینه اولیه از ۲٫۵ به ۱٫۶ میلیارد تومان کاهش می‌یابد.</p></div>
      </div>
      <div className={s.panel+' '+s.fundPanel}><h3>مبنای قیمت‌های ایران</h3><div className={s.tableScroll} tabIndex={0}><table className={s.dataTable}><thead><tr><th>منبع</th><th>هزینه مرجع</th><th>فرض برنامه</th></tr></thead><tbody>
        <tr><td>کارشناس / مدیر AI در تهران</td><td>۵۰ / ۱۱۶ میلیون تومان ماهانه</td><td>میانگین ۶۵–۹۰ میلیون در مراحل توسعه؛ ۲۰٪ هزینه جانبی فرضی</td></tr>
        <tr><td><bdi dir="ltr">RTX 3090 24GB</bdi> استوک</td><td>۳۱۰–۳۳۵ میلیون تومان</td><td>۳۳۰ میلیون + میزبان؛ استعلام و تست سلامت</td></tr>
        <tr><td><bdi dir="ltr">RTX 5090 32GB</bdi></td><td>۲٫۸–۳ میلیارد تومان</td><td>خرید در سناریوی پایه لحاظ نشده</td></tr>
        <tr><td><bdi dir="ltr">A100 80GB</bdi> اجاره</td><td>۶۷۸ هزار تومان / ساعت (نمونه)</td><td>اجاره فقط برای آزمایش ضروری</td></tr>
        <tr><td><bdi dir="ltr">H100</bdi> اجاره</td><td>۱٫۰۷ میلیون تومان / ساعت (نمونه)</td><td>موجودی و شرایط قانونی هنوز تأیید نشده</td></tr>
      </tbody></table></div><p className={s.small}>نرخ GPU اجاره‌ای، تعرفه نمونه است و هزینه کامل سرور، ذخیره، انتقال، مالیات و ظرفیت تضمین‌شده ممکن است متفاوت باشد. منابع در انتهای صفحه.</p></div>
    </div></section>
    <section className={s.section+' '+s.businessSection} id="business"><div className={s.wrap}>
      <div className={s.sectionHead}><p className={s.kicker}><bdi dir="ltr" lang="en">Commercial Strategy</bdi></p><h2>درآمد پیش از AGI.</h2><p>محصولات مستقل از موفقیت پژوهشی می‌توانند برای مشتری ارزش قابل‌سنجش بسازند و هزینه آزمایشگاه را پوشش دهند. سه مسیر نخست در پیش‌بینی پایه لحاظ شده‌اند؛ سایر مسیرها فقط پس از اثبات تقاضا.</p></div>
      <div className={s.marketGrid}>{markets.map((m,i)=><article key={m.name} className={s.marketCard}>
        <div className={s.marketTop}><span className={i<3?s.marketCore:s.marketOption}>{i<3?'پیش‌بینی پایه':'خارج از پیش‌بینی پایه'}</span><small>{m.stage}</small></div>
        <h3><bdi lang="en" dir="ltr">{m.name}</bdi></h3><p className={s.marketFocus}>{m.focus}</p><div className={s.marketPrice}>{m.price}</div><p>{m.detail}</p>
        <div className={s.marketProof}><strong>اعتبارسنجی تجاری</strong><p>{m.proof}</p></div>
        <div className={s.marketCompetitors}><h4>نمونه‌های واقعی بازار</h4>{m.competitors.map(c=><a key={c.url} href={c.url} target={c.url.startsWith('http')?'_blank':undefined} rel={c.url.startsWith('http')?'noreferrer':undefined}><div><BidiText as="span">{c.name}</BidiText><small>{c.note}</small></div><span aria-hidden="true">↗</span></a>)}</div>
      </article>)}</div>
      <div className={s.gate}><b>اولویت عرضه: محصولات سازمانی + LearnOpen</b><p>در ۹۰ روز نخست: مصاحبه با ۱۵ خریدار بالقوه، انتخاب یک گردش‌کار صنعتی، ارائه ۳ پایلوت پولی هدف و آزمون تمایل به پرداخت LearnOpen. نمونه‌های بازار نشان‌دهنده مدل تجاری هستند؛ نه شریک، مشتری یا تضمین فروش AIS.</p></div>
    </div></section>
    <section className={s.section} id="investors"><div className={s.wrap}>
      <div className={s.sectionHead}><p className={s.kicker}><bdi lang="en" dir="ltr">Investor dashboard</bdi></p><h2>سناریوی خودتان را محاسبه کنید.</h2><p>مدل پژوهش، فروش و سرمایه‌گذاری را در یک داشبورد تعاملی مقایسه کنید. داده‌ها هدف‌گذاری هستند، نه عملکرد واقعی.</p></div>
      <InvestorDashboard/>
      <div className={s.panel+' '+s.fundPanel}><h3>برنامه جذب مرحله‌ای سرمایه</h3><div className={s.tableScroll} tabIndex={0}><table className={s.dataTable}><thead><tr><th>مرحله</th><th>هدف پیشنهادی</th><th>شرط آزادسازی</th></tr></thead><tbody><tr><td><bdi dir="ltr">Pre-Seed</bdi></td><td>۲٫۵ میلیارد تومان</td><td>تیم و برنامه آزمایش ۹۰روزه</td></tr><tr><td><bdi dir="ltr">Seed</bdi></td><td>۷٫۵ میلیارد تومان</td><td>عبور از معیار فاز نخست و پایلوت پولی</td></tr><tr><td><bdi dir="ltr">Seed Extension</bdi></td><td>۵ میلیارد تومان</td><td>فروش تکرارشونده، شواهد علمی و ارزیابی ریسک</td></tr></tbody></table></div><p className={s.small}>تا ۱۵ میلیارد تومان ظرفیت پیشنهادی تأمین بیرونی در سناریوی پایه، نه تعهد قطعی؛ کسری نقدینگی، تأخیر وصول، تورم و نیاز سرمایه در گردش ممکن است سرمایه لازم را بیشتر کند. کمک بلاعوض و سرمایه‌گذاری سهامی جدا هستند.</p></div>
    </div></section>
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

    <section className={s.section} id="sources"><div className={s.wrap}><div className={s.sectionHead}><h2>منابع و فرضیات</h2><p>قیمت‌ها و مدل‌های درآمدی به‌عنوان مبنای مقایسه منتشر شده‌اند؛ حقوق، قیمت پیشنهادی محصولات و تأمین سخت‌افزار قبل از اجرا باید اعتبارسنجی شوند.</p></div><ul className={s.sources}>{sources.map(([name,url])=><li key={url}><a href={url} target="_blank" rel="noreferrer"><BidiText as="span">{name}</BidiText><span aria-hidden="true">↗</span></a></li>)}</ul><p className={s.small}>هزینه گزارش‌شده آموزش رسمی DeepSeek-V3 حدود ۵٫۵۷۶ میلیون دلار بود، بدون تحقیقات قبلی. این مثال، شاهدی برای امکان بهره‌وری محاسباتی است نه تضمین ساخت AGI با بودجه مشابه.</p></div></section>
    <footer className={s.footer}><div className={s.wrap}><Link href="/" className={s.footerBrand}>AIS<span>Artificial Intelligence for Society</span></Link><p>مأموریت‌محور · برنامه پیشنهادی عمومی · نسخه ۲.۰</p><Link href="/research">برنامه‌های پژوهشی</Link><Link href="/docs">مستندات AIS</Link></div></footer>
  </main>;
}
