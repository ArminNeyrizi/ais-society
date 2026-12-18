import type { Metadata } from 'next';
import Link from 'next/link';
import { BidiText, BidiRuns } from '@/components/bidi-text';
import s from '../agi/agi.module.css';
import r from './reality.module.css';

export const metadata: Metadata = {
  title: 'Project Reality',
  description: 'ربات نویسنده AIS، کمپین بازاندیشی آموزش، نقشه راه توسعه، قطعات موردنیاز و بودجه ساخت نمونه اولیه.',
};

const items = [
  [
    "شاسی و صفحه زیر کار",
    "V-slot 2020/2040، حدود ۲٫۵–۳ متر + صفحه A3",
    "۱ مجموعه",
    2000,
    3800
  ],
  [
    "حرکت خطی",
    "چرخ POM، اسپیسر، صفحه واگن و اتصالات",
    "۳ واگن / ۱۲ چرخ",
    1600,
    3200
  ],
  [
    "موتور پله‌ای",
    "NEMA 17، گام ۱٫۸ درجه، جریان متناسب با درایور",
    "۲ عدد",
    4000,
    5800
  ],
  [
    "تسمه و پولی",
    "GT2، پولی ۲۰ دندانه، هرزگرد و کشنده",
    "۲ محور",
    750,
    1500
  ],
  [
    "کنترلر",
    "ESP32 + برد واسط و مبدل سطح در صورت نیاز",
    "۱ مجموعه",
    600,
    1400
  ],
  [
    "درایور موتور",
    "A4988 + هیت‌سینک؛ جریان طبق دیتاشیت تنظیم شود",
    "۲ عدد",
    560,
    800
  ],
  [
    "بالابر قلم",
    "MG90S و نگهدارنده فنردار قلم",
    "۱ مجموعه",
    500,
    1000
  ],
  [
    "تغذیه",
    "آداپتور محصور ۱۲ ولت، ۵ آمپر + مبدل ۵ ولت",
    "۱ مجموعه",
    900,
    1700
  ],
  [
    "حسگر و سیم‌کشی",
    "کلید حدی X/Y، کابل، کانکتور و مدیریت سیم",
    "۱ مجموعه",
    600,
    1200
  ],
  [
    "ایمنی و محفظه",
    "کلید قطع سخت‌افزاری، فیوز، محافظ نقاط گیر",
    "۱ مجموعه",
    550,
    1100
  ],
  [
    "ساخت و مونتاژ",
    "برش، چاپ سه‌بعدی قطعات، پیچ و بست، لوازم مصرفی",
    "۱ مجموعه",
    1000,
    2000
  ]
] as const;
const format = (n: number) => new Intl.NumberFormat('fa-IR').format(n);
const sum = items.reduce((a, item) => ({ low: a.low + item[3], high: a.high + item[4] }), { low: 0, high: 0 });
const reserve = { low: Math.ceil(sum.low * .2 / 100) * 100, high: Math.ceil(sum.high * .2 / 100) * 100 };
const total = { low: sum.low + reserve.low, high: sum.high + reserve.high };
const range = (low: number, high: number) => format(low * 1000) + ' تا ' + format(high * 1000);
const roadmap = [
  { time:'هفته ۱', title:'طراحی و تأمین قطعات', tasks:'تعیین ابعاد، مدل CAD، محاسبه کورس حرکت، بررسی سازگاری موتور و درایور، گرفتن استعلام خرید.', gate:'فایل CAD و نقشه مونتاژ، فهرست قطعات تأییدشده و بودجه مصوب.' },
  { time:'هفته ۲', title:'ساخت و مونتاژ مکانیکی', tasks:'برش پروفیل، چاپ نگهدارنده‌ها، مونتاژ واگن، نصب تسمه و بالابر قلم.', gate:'حرکت آزاد در محدوده کاری A3، بدون گیر مکانیکی و لقی محسوس.' },
  { time:'هفته ۳', title:'کنترل حرکت و نرم‌افزار', tasks:'راه‌اندازی کنترلر، کلیدهای حدی، مسیرهای SVG، کنترل سرعت و فشار قلم، توقف و قطع تغذیه.', gate:'ترسیم مربع و دایره آزمایشی، بازگشت قابل‌تکرار به مبدأ و توقف کارآمد.' },
  { time:'هفته ۴', title:'کالیبراسیون و تست تکرارپذیری', tasks:'اندازه‌گیری خطا، تنظیم گام بر میلی‌متر، اصلاح کشش تسمه و ثبت نتایج ده اجرای تکراری.', gate:'خطای موقعیت حداکثر ۰٫۵ میلی‌متر در آزمون طراحی‌شده، بدون برخورد یا خرابی در ده اجرا.' },
  { time:'هفته ۵ تا ۶', title:'آزمایش اجتماعی و معرفی محصول', tasks:'آماده‌سازی نمونه‌های دارای رضایت، آزمون مقایسه دست‌خط، تحلیل دیدگاه مخاطبان و معرفی LearnOpen.', gate:'تأیید ایمنی نمایش، اعلام منبع نمونه‌ها پس از آزمون و انتشار نتایج بدون داده هویتی.' },
];
const specs = [
 ['محدوده نوشتن','A3 · 420 × 297 mm'],
 ['مکانیزم','Cartesian XY + pen lift'],
 ['دقت هدف','≤ 0.5 mm'],
 ['ورودی','SVG / مسیر برداری'],
 ['کنترل','ESP32 + USB'],
 ['زمان هدف','۴ هفته تا نمونه آزمایشی'],
];
const pipeline = [
 ['Input','متن مجاز یا طرح برداری'],['Path planning','تولید و بررسی مسیر قلم'],['Motion control','فرمان حرکت و بالابر قلم'],['Physical output','نوشتن روی کاغذ'],
];
const sourceLinks = [
 ['موتور NEMA 17 — ۲٬۶۸۸٬۰۰۰ تومان برای یک عدد','https://partineh.com/product/%D8%A7%D8%B3%D8%AA%D9%BE%D8%B1-%D9%85%D9%88%D8%AA%D9%88%D8%B1-%D8%AF%D9%88-%D9%81%D8%A7%D8%B2-%D9%86%D9%85%D8%A7-17-%D9%85%D8%AF%D9%84-42BYGH403-%D8%A8%D8%A7-%DA%AF%D8%B4%D8%AA%D8%A7%D9%88%D8%B1-35kgcm'],
 ['درایور A4988 — ۳۲۶٬۰۰۰ تومان برای یک عدد','https://partineh.com/product/%D8%AF%D8%B1%D8%A7%DB%8C%D9%88%D8%B1-%D8%A7%D8%B3%D8%AA%D9%BE%D8%B1-%D9%85%D9%88%D8%AA%D9%88%D8%B1-a4988/'],
 ['سروو MG90S — ۳۴۰٬۰۰۰ تومان برای یک عدد','https://robochip.ir/Product/RBC-12831/%D9%85%D9%88%D8%AA%D9%88%D8%B1-%D8%B3%D8%B1%D9%88%D9%88-mg90s-90-%D8%AF%D8%B1%D8%AC%D9%87/'],
 ['ریل MGN12 طول ۵۰ سانتی‌متر — ۷٬۱۴۰٬۰۰۰ تومان، بدون واگن','https://partineh.com/product/%D8%B1%DB%8C%D9%84-MGN12-%D9%85%DB%8C%D9%86%DB%8C%D8%A7%D8%AA%D9%88%D8%B1%DB%8C-%D8%B7%D9%88%D9%84-50-%D8%B3%D8%A7%D9%86%D8%AA%DB%8C%D9%85%D8%AA%D8%B1-%D8%B3%D8%A7%D8%AE%D8%AA-%DA%86%DB%8C%D9%86-2-2-2'],
];
export default function ProjectRealityPage() {
 return <main className={s.root+' '+r.root} dir="rtl" lang="fa">
  <header className={s.header}><div className={s.headerInner}>
   <Link href="/" className={s.brand} aria-label="صفحه اصلی AIS"><img src="/logo.svg" width={32} height={32} alt=""/><span>AIS</span></Link>
   <nav className={s.nav} aria-label="ناوبری پروژه"><Link href="/physical-ai#project-reality">آزمایشگاه Physical AI</Link><a href="#design">طراحی</a><a href="#roadmap">نقشه راه</a><a href="#bom">قطعات و هزینه</a><a href="#campaign">کمپین</a></nav>
   <Link href="/physical-ai#participate" className={s.navCTA}>مشارکت</Link>
  </div></header>
  <section className={r.hero}><div className={s.wrap}>
   <Link className={r.back} href="/physical-ai#project-reality">→ بازگشت به آزمایشگاه</Link>
   <div className={r.heroGrid}><div className={r.heroCopy}>
    <p className={s.kicker}>آزمایشگاه هوش مصنوعی فیزیکی AIS</p>
    <h1 lang="en" dir="ltr">Project<br/>Reality<span>.</span></h1>
    <h2>تعریف شما از واقعیت چیست؟</h2>
    <p className={r.slogan} lang="en" dir="ltr">What Is Your Definition of Reality?</p>
    <p className={r.lead}>اگر ماشینی بتواند تکلیف را با قلم واقعی روی کاغذ بنویسد، آیا هنوز دست‌نویس بودن نشانه یادگیری است؟ ربات نویسنده AIS یک نمونه پژوهشی برای طرح این پرسش و آغاز گفت‌وگو درباره آینده آموزش است.</p>
    <div className={s.actions}><a className={s.primary} href="#roadmap">نقشه راه توسعه ↓</a><a className={r.outline} href="#bom">برآورد هزینه</a></div>
    <p className={s.small}>وضعیت: طراحی مفهومی؛ ساخت و آزمون هنوز انجام نشده است.</p>
   </div><figure className={r.heroImage}><img src="/images/project-reality-robot.webp" alt="رندر مفهومی ربات نویسنده با محورهای کارتزین و قلم واقعی" width={1672} height={941} fetchPriority="high"/><figcaption>رندر مفهومی؛ نه نقشه مهندسی یا محصول ساخته‌شده.</figcaption></figure></div>
   <div className={r.metrics}><div><span>نسخه پیشنهادی</span><strong dir="ltr">MVP · A3</strong></div><div><span>زمان تا نمونه آزمایشی</span><strong>۴ هفته</strong></div><div><span>بودجه ساخت با ذخیره ریسک</span><strong>{format(total.low/1000)} تا {format(total.high/1000)} میلیون تومان</strong></div></div>
  </div></section>

  <section id="design" className={s.section}><div className={s.wrap}>
   <div className={s.sectionHead}><h2>طراحی ربات</h2><p>برای نخستین نمونه، اولویت با کنترل حرکت، دقت تکرارپذیر و هزینه ساخت پایین است. ابعاد و عملکرد در CAD و آزمون واقعی نهایی می‌شوند.</p></div>
   <div className={r.specs}>{specs.map(([label,value])=><div key={label}><small>{label}</small><BidiText as="strong">{value}</BidiText></div>)}</div>
   <div className={r.designNotes}><div className={s.panel}><h3>مکانیک اقتصادی</h3><p>شاسی پروفیل آلومینیومی V-slot، سه واگن چرخ‌دار، تسمه GT2 و دو استپر؛ قلم با سروو بالا و پایین می‌رود. ریل مینیاتوری در رندر صرفاً الهام طراحی است و در BOM اقتصادی با واگن چرخ‌دار جایگزین می‌شود.</p></div><div className={s.panel}><h3>نرم‌افزار و کنترل</h3><p><BidiRuns>Python + SVG</BidiRuns> برای آماده‌سازی مسیر، کنترلر ESP32 با فریمور حرکت و کنترل سرووی معتبر، رابط USB و محدودیت نرم‌افزاری حرکت. دوربین و عامل هوشمند در مرحله بعد، پس از تثبیت حرکت.</p></div></div>
   <h3 className={r.flowTitle}>مسیر اجرای یک فرمان</h3>
   <ol className={r.pipeline}>{pipeline.map(([label,desc])=><li key={label}><BidiText as="strong">{label}</BidiText><span>{desc}</span></li>)}</ol>
   <div className={s.notice}><b>ایمنی و حریم خصوصی</b><p>تغذیه DC محصور، محدودکننده حرکت، قطع سخت‌افزاری، محافظ نقاط گیر و نظارت اپراتور. پیش از هر اجرای عمومی توقف و قطع انرژی آزموده می‌شود. هیچ داده دست‌خط شخصی بدون رضایت جمع‌آوری نمی‌شود.</p></div>
  </div></section>

  <section id="roadmap" className={s.section+' '+s.transparency}><div className={s.wrap}>
   <div className={s.sectionHead}><h2>نقشه راه توسعه</h2><p>زمان‌بندی پیشنهادی برای یک نمونه؛ مشروط به تهیه قطعات، دسترسی به ابزار ساخت و ظرفیت تیم.</p></div>
   <div className={r.timeline}>{roadmap.map((phase,i)=><div className={r.phase} key={phase.title}><div className={r.phaseMarker}><span>{format(i+1)}</span></div><div className={r.phaseBody}><div className={r.phaseHeader}><h3>{phase.title}</h3><small>{phase.time}</small></div><p>{phase.tasks}</p><div className={r.gate}><b>معیار پذیرش</b><p>{phase.gate}</p></div></div></div>)}</div>
  </div></section>

  <section id="bom" className={s.section}><div className={s.wrap}>
   <div className={s.sectionHead}><h2>فهرست قطعات و برآورد ساخت</h2><p>هزینه تقریبی تهیه قطعات برای یک دستگاه در ایران، به تومان. اعداد بازه برنامه‌ریزی هستند، نه پیش‌فاکتور خرید؛ بررسی نمونه قیمت‌ها در ۱۸ دسامبر ۲۰۲۶.</p></div>
   <div className={r.budget}><div><span>جمع قطعات و ساخت</span><strong>{range(sum.low,sum.high)}</strong><small>تومان</small></div><div><span>ذخیره ریسک ۲۰٪ (گرد شده)</span><strong>{range(reserve.low,reserve.high)}</strong><small>تومان</small></div><div className={r.total}><span>بودجه کل نمونه اولیه</span><strong>{range(total.low,total.high)}</strong><small>تومان</small></div></div>
   <div className={r.bomWrap} role="region" aria-label="جدول قطعات و هزینه" tabIndex={0}><table className={r.bom}><thead><tr><th>قطعه</th><th>مشخصات پیشنهادی</th><th>تعداد</th><th>حداقل (تومان)</th><th>حداکثر (تومان)</th></tr></thead><tbody>{items.map(([name,desc,qty,low,high])=><tr key={name}><th scope="row">{name}</th><td><BidiRuns>{desc}</BidiRuns></td><td>{qty}</td><td>{format(low*1000)}</td><td>{format(high*1000)}</td></tr>)}</tbody><tfoot><tr><th scope="row" colSpan={3}>جمع قطعات و ساخت</th><td>{format(sum.low*1000)}</td><td>{format(sum.high*1000)}</td></tr></tfoot></table></div>
   <div className={r.costNotes}><div className={s.panel}><h3>نسخه بعدی: بازخورد تصویری</h3><p>دوربین USB، پایه و نورپردازی ساده: حدود ۱٫۵ تا ۳ میلیون تومان بودجه افزوده پیشنهادی، پیش از ذخیره ریسک. استفاده از لپ‌تاپ موجود؛ نیازمند استعلام جداگانه.</p></div><div className={s.panel}><h3>چه چیزهایی در بودجه نیست؟</h3><p>دستمزد مهندسی و توسعه نرم‌افزار، خرید کامپیوتر و ابزار کارگاه، حمل، هزینه کمپین و تولید انبوه. هزینه‌ها بر حسب تغییرات بازار و انتخاب قطعات تغییر می‌کنند.</p></div></div>
   <details className={r.references}><summary>نمونه قیمت‌های مرجع و مبنای تخمین</summary><p>این صفحات، چند قطعه کلیدی را پوشش می‌دهند؛ سایر ردیف‌ها تخمین مهندسی هستند. موجودی، کیفیت و قیمت فروشگاه باید پیش از خرید دوباره بررسی شود.</p><ul>{sourceLinks.map(([label,href])=><li key={href}><a href={href} target="_blank" rel="noopener noreferrer"><BidiRuns>{label}</BidiRuns> ↗</a></li>)}</ul><p>به همین دلیل ریل‌های صنعتی گران‌قیمت از نسخه اقتصادی حذف شده‌اند. ابعاد و سازگاری قطعات پس از طراحی CAD نهایی خواهد شد.</p></details>
  </div></section>
  <section id="campaign" className={r.campaign}><div className={s.wrap}><div className={r.campaignGrid}><div><p className={r.campaignLabel}>از یک ربات تا گفت‌وگویی اجتماعی</p><h2>تعریف شما از واقعیت چیست؟</h2><p>هدف پروژه جایگزین‌کردن تلاش دانش‌آموز یا پنهان‌کردن تقلب نیست؛ هدف بازنگری در سنجش یادگیری است.</p></div><div className={r.campaignSteps}><div><BidiText as="strong">Physical AI</BidiText><p>نمایش نوشتن با قلم واقعی در محیط کنترل‌شده.</p></div><div><BidiText as="strong">Project Reality</BidiText><p>مقایسه نمونه‌های مجاز و گفت‌وگو با معلمان و دانشجویان درباره معیارهای یادگیری.</p></div><div><BidiText as="strong">LearnOpen</BidiText><p>معرفی مسیر آموزشی پیشنهادی مبتنی بر فهم مفهومی، تفکر انتقادی و تسلط واقعی.</p><bdi lang="en" dir="ltr">Learning for everyone.</bdi></div></div></div><div className={s.actions}><Link href="/physical-ai#participate" className={s.primary}>مشارکت در پژوهش</Link><Link href="/research" className={s.secondary}>برنامه‌های پژوهشی AIS</Link></div></div></section>
  <footer className={s.footer}><div className={s.wrap}><Link href="/" className={s.footerBrand}>AIS<span>Artificial Intelligence for Society</span></Link><Link href="/physical-ai">Physical AI Lab</Link><Link href="/docs">مستندات</Link></div></footer>
 </main>;
}
