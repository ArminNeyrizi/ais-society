import type { Metadata } from 'next';
import Link from 'next/link';
import { BidiText } from '@/components/bidi-text';
import Calculator from './calculator';
import { baseline, calculate, scenarios, fixedInvestment, setup, fa, mt } from './model';
import s from '../agi/agi.module.css';
import c from './reboot.module.css';

export const metadata: Metadata = {
  title: 'AIS Reboot | بازسازی هوشمند گوشی و دسترسی دیجیتال',
  description: 'طرح کسب‌وکار بازسازی گوشی‌های هوشمند در ایران، استراتژی تأمین، شبیه‌ساز قیمت تمام‌شده و بازده سرمایه و برنامه دسترسی دیجیتال کودکان محروم.',
};
const base=calculate(baseline);
const suppliers=[
  {name:'بردکده 4G',kind:'آگهی گوشی معیوب و قطعات روکاری',contact:'09122565996',url:'https://t.me/bordkade4G',note:'آگهی‌های نمونه؛ قیمت و موجودی عمده تأیید نشده. معامله با فاکتور، استعلام و تست.'},
  {name:'هینزا',kind:'مادربرد و قطعات جایگزین',contact:'03155472595',url:'https://samlcd.ir/',note:'نمونه مادربرد Nokia G10 حدود ۱٫۹۸ میلیون؛ ظرفیت عمده نیازمند استعلام.'},
  {name:'SMS Part',kind:'برد، نمایشگر و قطعات تعمیراتی',contact:'02166762371',url:'https://smsgsm.com/boards/',note:'تهران، پل حافظ؛ خرید نمونه و کنترل کیفیت پیش از قرارداد.'},
  {name:'دارا پارت',kind:'قطعات و نمایشگر',contact:'03536295111',url:'https://daraparts.com/',note:'نمونه نمایشگر A12 حدود ۲٫۲۷ میلیون؛ قیمت خرده‌فروشی مشاهده‌شده.'},
  {name:'پخش پرشیا',kind:'قطعات عمده و نمایشگر روکاری',contact:'02166730630',url:'https://t.me/persiamobileparts',note:'کانال همکاری؛ قیمت و فعال بودن شماره نیازمند تأیید.'},
  {name:'کامتک',kind:'جمع‌آوری تجهیزات معیوب',contact:'فرم سایت',url:'https://tamiraat.com/electronic-board-sale/',note:'خریدار ضایعات؛ گزینه مذاکره برای شبکه جمع‌آوری، نه تأمین‌کننده تأییدشده.'},
  {name:'دیاتل',kind:'خرید و پخش موبایل کارکرده',contact:'کانال فروش',url:'https://t.me/diatelll',note:'گزینه مذاکره برای مرجوعی‌ها؛ فروش عمده معیوب اثبات نشده.'},
];
const channels=[
  ['B2C','فروش گوشی بازسازی‌شده','مشتریان حساس به قیمت؛ فروش مستقیم و بازارگاه‌ها. قیمت و سلامت باتری شفاف، مهلت تست و گارانتی.','در سناریوی پایه: فروش تجاری هر گوشی ۶ میلیون تومان؛ هنوز اعتبارسنجی نشده.'],
  ['B2B','فروش و خدمات سازمانی','مدارس، مراکز آموزشی، کسب‌وکارهای کوچک و تیم‌های میدانی؛ سفارش گروهی، آماده‌سازی و تحویل سریالی.','قیمت پلکانی بر اساس تیراژ، خدمات و گارانتی؛ پیش‌پرداخت برای تأمین موجودی.'],
  ['ITAD','بازیابی دارایی دیجیتال','جمع‌آوری، ثبت دارایی، پاک‌سازی داده با مجوز و گزارش تعیین تکلیف تجهیزات سازمانی.','کارمزد ثابت برای هر دستگاه یا سهم از ارزش بازیابی؛ قرارداد تجاری مستقل.'],
  ['Parts & Repair','خدمات و قطعات بازیابی‌شده','فروش قطعات سالم تست‌شده به تعمیرکاران و خدمات تعویض استاندارد؛ پسماند نامناسب به بازیافت مجاز.','حاشیه سود قطعات و دستمزد تعمیر؛ بدون فروش قطعه فاقد اصالت یا ایمنی.'],
  ['Reboot OS','نرم‌افزار مدیریت بازسازی','اشتراک کارگاه‌ها برای قیمت‌گذاری، عیب‌یابی کمکی، رهگیری سریال، کنترل کیفیت و گزارش گارانتی.','مدل SaaS پس از اثبات کاربرد داخلی؛ در درآمد پایه منظور نشده است.'],
];
const roadmap=[
  ['۰','هفته ۱–۴','اعتبارسنجی تأمین و فروش','بودجه ۹۰ تا ۱۲۰ میلیون برای پایلوت ۲۰ دستگاه با تعمیرگاه شریک؛ انتخاب ۲–۳ خانواده مدل، ۳۰ مصاحبه مشتری و استعلام سه منبع برای هر مدل.','حداقل ۱۶ گوشی قابل‌قبول از ۲۰؛ میانگین هزینه مستقیم مستند، ۱۰ سفارش یا پیش‌خرید معتبر؛ صفر مشکل مالکیت و ایمنی.'],
  ['۱','ماه ۲–۳','پایلوت Reboot OS','ثبت ورودی، فرم تست، اکسپرت قیمت پیشنهادی و گواهی دستگاه؛ تولید ۵۰ تا ۱۰۰ دستگاه/ماه با قرارداد برون‌سپاری.','بازده هدف ۸۵٪ روی محموله‌های انتخاب‌شده؛ برگشتی ۳۰ روزه زیر ۵٪ هدف؛ قرارداد حداقل دو کانال تأمین مستقل.'],
  ['۲','ماه ۴–۶','میکروفکتوری','۳ ایستگاه، ۳ نفر تیم اولیه (پذیرش/QA و دو تعمیرکار)، ظرفیت هدف ۲۰۰ گوشی سالم ماهانه؛ تست مستقل باتری و پاک‌سازی داده.','قیمت تمام‌شده متوسط کمتر از ۵ میلیون در دو ماه متوالی، سود عملیاتی مثبت و تقاضای واقعی.'],
  ['۳','ماه ۷–۱۲','مقیاس‌پذیری و کنترل کیفیت AI','تصویر‌برداری ثابت و برچسب‌گذاری عیوب، مدل پیشنهاد خرابی با تأیید متخصص، شبکه فروش سازمانی و قرارداد بازخرید.','نرخ تشخیص روی مجموعه آزمون مستقل، کاهش زمان تعمیر و برگشتی؛ تحویل حمایتی فقط در صورت تأمین از فروش.'],
  ['۴','سال دوم','شبکه کارگاه‌ها و خدمات نرم‌افزاری','واگذاری نسخه Reboot OS به تعمیرگاه‌های شریک، SLA، استاندارد گرید و تأمین قطعه قابل رهگیری؛ بررسی نیمه‌اتوماسیون.','تکرارپذیری اقتصاد واحد در دو محل قبل از افزایش ظرفیت؛ قراردادهای واقعی SaaS و تأیید ایمنی.'],
];
const risks=[
 ['تأمین ناپایدار / قیمت خرید بالا','محموله کوچک، قیمت سقف بر اساس مدل و خرابی، ۳ کانال مستقل و عدم پذیرش گوشی فاقد مالکیت.'],
 ['بازده پایین یا برگشتی زیاد','پذیرش فقط بعد از تست، گرید A/B/C، قطعه معتبر، تحلیل سریال و ذخیره گارانتی.'],
 ['باتری و نرم‌افزار ناایمن','تست تحت نظر متخصص و محیط ایمن، عدم استفاده از باتری آسیب‌دیده؛ نسخه سیستم‌عامل دارای پشتیبانی امنیتی قابل‌قبول.'],
 ['حریم خصوصی و کودکان','حذف امن داده با رضایت مالک؛ هیچ داده شخصی کودک برای بازاریابی یا ارزیابی قیمت استفاده نمی‌شود؛ تحویل با مرکز معتبر، مسیر پشتیبانی و رضایت قانونی.'],
 ['نقدینگی و تورم','پیش‌پرداخت B2B، قیمت‌گذاری هفتگی، خرید دسته‌ای کوتاه و ذخیره نقدی؛ سناریوهای محافظه‌کارانه.'],
 ['ریسک حقوقی و محیط زیست','ثبت مالکیت و استعلام رجیستری، فاکتور، سیاست گارانتی و همکاری با بازیافت دارای صلاحیت؛ بررسی مجوزها قبل از توزیع عمومی.'],
];
const equipment=[
 ['میز ESD و ابزار ایمنی',90,'برآورد'],['پیچ‌گوشتی، ابزار و فیکسچر',43.2,'قیمت ابزار + برآورد'],['منبع تغذیه و مولتی‌متر',49.89,'قیمت ابزار + برآورد'],['هویه و هیتر',55.7,'نمونه قیمت فروشگاه'],['لوپ سه‌چشم',93.62,'نمونه قیمت فروشگاه'],['تستر USB و شارژ',20.8,'برآورد'],['تجهیزات تست باتری',60,'برآورد'],['کامپیوتر و مانیتور',70,'برآورد'],['لیبل پرینتر و بارکدخوان',55,'قیمت ابزار + برآورد'],['تهویه، برق و ایمنی',80,'برآورد'],['فیکسچر تست عملکرد',30,'برآورد'],['دوربین و نورپردازی',20,'برآورد'],
] satisfies [string,number,string][];
const sources=[
 ['هینزا؛ قیمت بردهای نمونه','https://samlcd.ir/'],['دارا پارت؛ قطعات سامسونگ','https://daraparts.com/'],['جنوب تولز؛ ابزار، منبع تغذیه و لوپ','https://jonobtools.com/'],['لیبل پرینتو؛ تجهیزات چاپ لیبل','https://labelprinto.ir/'],['کامتک؛ شبکه خرید ضایعات دیجیتال','https://tamiraat.com/electronic-board-sale/'],['بردکده؛ آرشیو آگهی‌های بازار','https://t.me/bordkade4G'],['راهنمای سازگاری Android و AOSP','https://source.android.com/docs/compatibility/overview'],
];
function Intro({title,body}:{title:string;body:string}) {return <div className={s.sectionHead}><h2>{title}</h2><p>{body}</p></div>;}
export default function RebootPage(){
  return <main className={s.root+' '+c.root} dir="rtl" lang="fa">
    <header className={s.header}><div className={s.headerInner}>
      <Link href="/" className={s.brand} aria-label="صفحه اصلی AIS"><img src="/logo.svg" width={32} height={32} alt=""/><span>AIS</span></Link>
      <nav className={s.nav} aria-label="ناوبری AIS Reboot"><a href="#business">کسب‌وکار</a><a href="#supply">تأمین</a><a href="#finance">مالی و ROI</a><a href="#roadmap">نقشه راه</a><a href="#impact">اثر اجتماعی</a><Link href="/docs/ais-reboot">مستندات</Link></nav>
      <a className={s.navCTA} href="#finance">شبیه‌ساز مالی</a>
    </div></header>
    <section className={s.hero}><div className={s.wrap}>
      <div className={s.heroLayout}>
        <div><p className={s.eyebrow}><bdi lang="en" dir="ltr">AIS REBOOT</bdi><span>طرح پیشنهادی · ۲۸ آذر ۱۴۰۵</span></p>
          <h1>هوشمندانه بازسازی کنیم؛<br/> <em>دسترسی را عمومی کنیم.</em></h1>
          <p className={s.lead}>گوشی‌های بلااستفاده را به دستگاه‌های ایمن، قابل تعمیر و اقتصادی تبدیل می‌کنیم. هدف: کاهش شکاف دیجیتال کودکان فاقد دسترسی، با فروش تجاری پایدار و فناوری AI-Native.</p>
          <div className={s.actions}><a className={s.primary} href="#finance">محاسبه بازده و سرمایه</a><a className={s.secondary} href="#supply">مشاهده زنجیره تأمین</a><Link className={s.secondary} href="/ais-mobile">استراتژی مادر AIS Mobile</Link></div>
        </div>
        <div className={s.heroCard}><div className={s.heroCardTop}><span>مدل مالی پایه · قیمت ثابت</span><span className={s.status}><i/>نیازمند اعتبارسنجی</span></div>
          <div className={c.heroFigure}><bdi dir="ltr">{fa(base.unitCost,2)}</bdi><span>میلیون تومان / گوشی سالم</span></div>
          <div className={c.heroMini}><div><small>سرمایه تولید + پایلوت</small><strong>{fa(base.capital/1000,2)} میلیارد</strong></div><div><small>هدف ظرفیت پایدار</small><strong>۲۰۰ گوشی / ماه</strong></div><div><small>هدف تحویل حمایتی پایدار</small><strong>۱۰ گوشی / ماه</strong></div></div>
          <small>این اعداد مدل اولیه تاریخی هستند و با نرخ روز جدید تأیید نشده‌اند. برای مدل تجاری و برآورد جدید آذر ۱۴۰۵ به AIS Mobile مراجعه کنید.</small>
        </div>
      </div>
      <div className={s.statStrip}><div><small>بودجه هدف پایلوت</small><strong>۹۰–۱۲۰ میلیون تومان</strong></div><div><small>قیمت تمام‌شده هدف</small><strong>کمتر از ۵ میلیون</strong></div><div><small>سهم حمایتی پایه</small><strong>۵٪ تولید سالم</strong></div><div><small>تیم اولیه</small><strong>۳ نفر</strong></div></div>
    </div></section>
    <section className={s.section} id="business"><div className={s.wrap}>
      <Intro title="کسب‌وکار با دو خروجی: درآمد و دسترسی" body="کاربر نهایی حمایتی نیاز به پرداخت، گوشی قبلی یا ثبت‌نام آنلاین ندارد. مشتری پرداخت‌کننده خریدار تجاری، سازمان یا تعمیرکار است."/>
      <div className={c.threeGrid}><article className={s.panel}><h3>مسئله</h3><p>قیمت دستگاه نو مانع دسترسی است و هم‌زمان گوشی‌های شکسته و بلااستفاده منابع ارزشمندی دارند. گوشی فاقد پشتیبانی امنیتی یا باتری سالم راه‌حل قابل‌قبول نیست.</p></article><article className={s.panel}><h3>مشتری اول</h3><p>کسب‌وکارها و خریداران کم‌بودجه که به گوشی استاندارد و اقتصادی با گارانتی نیاز دارند. تمرکز MVP بر ۲ تا ۳ خانواده مدل با قطعه موجود و پشتیبانی قابل‌قبول است.</p></article><article className={s.panel}><h3>مزیت پیشنهادی</h3><p>قیمت‌گذاری قبل از خرید، رهگیری قطعه و دستگاه، چک‌لیست تست، استاندارد گرید، فروش بدون ادعای «نو» و تضمین فرآیند خدمات، نه تشخیص خودکار بدون متخصص.</p></article></div>
      <div className={c.channelGrid}>{channels.map(([en,title,desc,rev])=><article className={c.channel} key={en}><bdi dir="ltr" lang="en">{en}</bdi><h3>{title}</h3><BidiText as="p">{desc}</BidiText><small>{rev}</small></article>)}</div>
      <h3 className={c.subhead}>ورود به بازار و قیف فروش (اهداف آزمایشی)</h3>
      <div className={c.funnel}>{[['۱۰۰','سرنخ هدفمند B2B'],['۳۰','گفت‌وگو و تشخیص نیاز'],['۱۰','پیشنهاد نمونه / پیش‌فاکتور'],['۳','سفارش آزمایشی پولی']].map(([n,label])=><div key={n}><strong>{n}</strong><span>{label}</span></div>)}</div>
      <p className={c.callout}>ابتدا فروش مستقیم، همکاری با تعمیرگاه‌ها و تماس سازمانی؛ سپس بازارگاه‌ها. معیار ادامه: CAC کمتر از حاشیه مشارکت هر سفارش، نرخ برگشت کنترل‌شده، و تکرار سفارش. اعداد قیف هدف‌اند و برآورد اندازه بازار نیستند؛ بازار قابل خدمت با قیمت‌های واقعی، ۳۰ مصاحبه و قراردادهای آزمایشی سنجیده می‌شود.</p>
    </div></section>
    <section className={s.section} id="supply"><div className={s.wrap}>
      <Intro title="زنجیره تأمین؛ مزیت واقعی مدل" body="منبع اصلی باید دستگاه دارای مالکیت و رجیستری معتبر، با خرابی قابل تشخیص باشد. هدف تقاضای ۲۰۰ دستگاه سالم با بازده ۸۵٪، پذیرش حدود ۲۳۶ گوشی در ماه است."/>
      <div className={c.threeGrid}>
        <article className={s.panel}><h3>۴۵٪ · تعمیرگاه و عمده‌فروش</h3><p>هدف ۱۰۶ دستگاه ورودی؛ محموله‌های کوچک، پرداخت پس از کنترل وضعیت، فاکتور و توافق مرجوعی.</p></article>
        <article className={s.panel}><h3>۳۵٪ · شرکت‌ها و مراکز خدمات</h3><p>هدف ۸۳ دستگاه؛ قرارداد بازخرید تجهیزات مستهلک، پاک‌سازی مجاز و کارمزد مدیریت دارایی، نه تکیه بر هدیه.</p></article>
        <article className={s.panel}><h3>۲۰٪ · بازخرید مستقیم</h3><p>هدف ۴۷ دستگاه؛ تحویل در مراکز محلی/تعمیرگاه همکار و قیمت شفاف با تست. نیاز به اپلیکیشن اجباری نیست.</p></article>
      </div>
      <h3 className={c.subhead}>معیار خرید و رد دستگاه</h3>
      <div className={c.flow}>{[['پذیرش','اثبات مالکیت، استعلام و رضایت حذف داده'],['درجه‌بندی','خرابی سبک، قابل تعمیر یا فقط قطعه'],['قیمت‌گذاری','سقف خرید = هدف هزینه × بازده، پس از کسر هزینه‌ها'],['تست و فروش','اعتبارسنجی انسانی قبل از تخصیص']].map(([title,desc])=><div key={title}><strong>{title}</strong><span>{desc}</span></div>)}</div>
      <p className={c.callout}>در سناریوی پایه، سقف میانگین خرید برای رسیدن به هزینه ۵ میلیون تومان حدود <strong>{mt(base.maxPurchase)}</strong> است؛ با خرابی نمایشگر، آب‌خوردگی یا باتری نامطمئن سقف را جداگانه محاسبه کنید. دستگاه مشکوک، فاقد مالکیت/پشتیبانی یا دارای باتری آسیب‌دیده به مصرف کودک تخصیص نمی‌یابد.</p>
      <h3 className={c.subhead}>سرنخ‌های تأمین در ایران</h3><p className={c.muted}>منابع بازار شناسایی‌شده‌اند، نه قرارداد یا پیش‌فاکتور. پیش از پرداخت، نمونه ۵ تا ۱۰ دستگاه، موجودی، کیفیت، شرایط گارانتی و مدارک مالکیت را بررسی کنید.</p>
      <div className={c.tableWrap}><table><thead><tr><th>سرنخ</th><th>نوع محصول</th><th>تماس تجاری</th><th>ملاحظات</th></tr></thead><tbody>{suppliers.map(x=><tr key={x.name}><td><a href={x.url} target="_blank" rel="noreferrer"><BidiText>{x.name}</BidiText></a></td><td>{x.kind}</td><td><BidiText>{x.contact}</BidiText></td><td><BidiText>{x.note}</BidiText></td></tr>)}</tbody></table></div>
      <p className={c.muted}>بودجه پایلوت باید قیمت‌های واقعی خرید، درصد بازده به تفکیک نوع خرابی، زمان کار و هزینه برگشتی را ثبت کند. قرارداد عمده فقط پس از اثبات حاشیه مشارکت مثبت امضا شود؛ از خرید محموله قفل‌شده یا دستگاه بدون سند خودداری شود.</p>
    </div></section>
    <section className={s.section} id="finance"><div className={s.wrap}>
      <Intro title="مدل مالی، سرمایه و ROI" body="تمام ارقام تومان و سناریوهای برنامه‌ریزی به قیمت ثابت آذر ۱۴۰۵ هستند. بازده قطعی یا پیشنهاد سرمایه‌گذاری تضمین‌شده نیست."/>
      <div className={c.threeGrid}><article className={s.panel}><small>تجهیزات</small><h3>{mt(setup.equipment)}</h3><p>ابزار بازسازی، ESD، لوپ، تست باتری، کامپیوتر، تهویه و کنترل تصویری.</p></article><article className={s.panel}><small>راه‌اندازی ثابت با ذخیره</small><h3>{mt(fixedInvestment)}</h3><p>تجهیزات + ۱۵٪ ذخیره تجهیز + آموزش و توسعه اولیه.</p></article><article className={s.panel}><small>سرمایه کل سناریوی پایه</small><h3>{mt(base.capital)}</h3><p>راه‌اندازی ثابت + ۲۰۰ ودیعه + ۱۰۰ پایلوت + یک ماه هزینه ثابت و موجودی عملیات.</p></article></div>
      <details className={c.explain}><summary>ریز بودجه تجهیزات (میلیون تومان)</summary><div className={c.tableWrap}><table><thead><tr><th>تجهیزات</th><th>بودجه</th><th>وضعیت قیمت</th></tr></thead><tbody>{equipment.map(([name,price,status])=><tr key={name}><td>{name}</td><td>{fa(price,2)}</td><td>{status}</td></tr>)}</tbody><tfoot><tr><th>جمع</th><th>{fa(setup.equipment,2)}</th><th>بدون ذخیره و توسعه</th></tr></tfoot></table></div></details>
      <Calculator/>
      <h3 className={c.subhead}>سناریوهای سال اول</h3><div className={c.tableWrap}><table><thead><tr><th>سناریو</th><th>هزینه هر گوشی</th><th>سود ماه پایدار</th><th>ROI نقدی ۱۲ ماه</th><th>بازگشت سرمایه</th></tr></thead><tbody>{Object.entries(scenarios).map(([id,input])=>{const r=calculate(input);return <tr key={id}><td>{id==='base'?'پایه':id==='upside'?'خوش‌بینانه':'محافظه‌کارانه'}</td><td>{mt(r.unitCost)}</td><td>{mt(r.steady.profit)}</td><td className={r.roi>=0?c.ok:c.bad}>{fa(r.roi)}٪</td><td>{r.payback?fa(r.payback)+' ماه':'بیش از ۱۲ ماه یا نامحقق'}</td></tr>})}</tbody></table></div>
      <p className={c.callout}>در حالت پایه پس از رشد تدریجی تولید، بازده نقدی سال نخست منفی است؛ سود ماه پایدار به معنی بازگشت سرمایه در سال نخست نیست. فاز توسعه فقط پس از تقاضای پولی و اثبات بازده شروع شود.</p>
    </div></section>
    <section className={s.section} id="operations"><div className={s.wrap}>
      <Intro title="خط بازسازی و Reboot OS" body="فرآیند کم‌سرمایه، با کنترل انسانی و ایمنی قابل حسابرسی؛ مدل‌های هوش مصنوعی در نقش دستیار تصمیم‌گیری."/>
      <div className={c.flow}>{[['۱ · ورودی','ثبت سریال و وضعیت، پاک‌سازی مجاز'],['۲ · تشخیص','چک‌لیست تست و تصویر استاندارد'],['۳ · تعمیر','قطعه تأییدشده و ثبت مسیر کار'],['۴ · QA','باتری، شبکه، صفحه، نرم‌افزار و بسته‌بندی'],['۵ · تخصیص','فروش گریدبندی‌شده / تحویل حمایتی']].map(([a,b])=><div key={a}><strong>{a}</strong><span>{b}</span></div>)}</div>
      <div className={c.threeGrid}><article className={s.panel}><h3>هوش خرید و قطعه</h3><p>پیشنهاد سقف خرید با مدل هزینه، نرخ عیب و موجودی قطعه؛ تطبیق دقیق کد فنی. مدل با داده واقعی پایلوت ارزیابی می‌شود.</p></article><article className={s.panel}><h3>بینایی ماشین و عیب‌یابی</h3><p>ثبت تصویر ثابت، تشخیص عیب ظاهری، پیشنهاد مسیر عیب‌یابی و اولویت صف؛ هیچ تصمیم ایمنی به‌تنهایی به مدل سپرده نمی‌شود.</p></article><article className={s.panel}><h3>پاسپورت دیجیتال محصول</h3><p>سوابق مالکیت معتبر، قطعات، نتیجه تست، گرید، تاریخ پایان پشتیبانی، گارانتی و مسیر بازیافت؛ اطلاعات شخصی صاحبان در مدل آموزش داده نمی‌شود.</p></article></div>
      <p className={c.callout}>پشته پیشنهادی MVP: <bdi dir="ltr" lang="en">Next.js · FastAPI · PostgreSQL · OpenCV / ONNX · barcode scanner</bdi>؛ ابتدا قواعد و فرم‌های ساده، سپس مدل تشخیص فقط پس از داده دارای مجوز، ارزیابی مستقل و اثبات کاهش هزینه.</p>
    </div></section>
    <section className={s.section} id="roadmap"><div className={s.wrap}>
      <Intro title="نقشه راه و تصمیم‌های مرحله‌ای" body="توسعه سرمایه‌بر بعد از عبور از معیارهای ادامه؛ زمان‌بندی هدف است و فازها در صورت عدم اثبات اقتصاد متوقف یا بازطراحی می‌شوند."/>
      <div className={c.timeline}>{roadmap.map(([id,time,title,action,gate])=><article key={id}><div className={c.phaseNo}>{id}</div><div><p className={c.phaseTime}>{time}</p><h3>{title}</h3><BidiText as="p">{action}</BidiText><div className={c.gate}><strong>شرط ادامه</strong><p>{gate}</p></div></div></article>)}</div>
    </div></section>
    <section className={s.section} id="impact"><div className={s.wrap}>
      <Intro title="تأثیر اجتماعی بدون وابستگی به خیریه" body="هدف اولیه ۵٪ دستگاه سالم از درآمد فروش تجاری، با امکان افزایش سهم تنها در صورت سود و نقدینگی کافی. تحویل به کودک از طریق نهاد معتبر، بدون الزام به پرداخت یا ثبت‌نام آنلاین."/>
      <div className={c.threeGrid}><article className={s.panel}><h3>دسترسی واقعی</h3><p>در مدل پایه {fa(base.yearImpact)} گوشی حمایتی طی ۱۲ ماه با رشد تدریجی تولید؛ سهم تحویل بعد از کنترل قابلیت استفاده، اینترنت یا استفاده آفلاین، و دسترسی به خدمات تعمیر سنجیده شود.</p></article><article className={s.panel}><h3>کرامت و حقوق کودک</h3><p>رضایت قانونی متناسب با سن، آموزش مربی، محتوای مناسب و عدم انتشار تصویر، داده یا داستان شخصی برای جذب مشتری. گوشی اهدایی کیفیت پایین‌تر از استاندارد فروش ندارد.</p></article><article className={s.panel}><h3>اثر محیط زیستی</h3><p>ثبت جرم دستگاه یا قطعات بازیابی‌شده و رسید بازیافت مجاز؛ ادعای انتشار کربن اجتناب‌شده فقط پس از محاسبه مستقل و روش شفاف.</p></article></div>
      <h3 className={c.subhead}>شاخص‌های ماهانه</h3><div className={c.tableWrap}><table><thead><tr><th>شاخص</th><th>هدف اولیه</th><th>شیوه سنجش</th></tr></thead><tbody>
      {[['بازده بازسازی','حداقل ۸۵٪','گوشی پذیرفته‌شده سالم ÷ ورودی واجد شرایط'],['تمام‌شده','کمتر از ۵ میلیون تومان','کل هزینه تخصیص‌یافته ÷ گوشی سالم'],['برگشت ۳۰ روزه','کمتر از ۵٪ (هدف)','مرجوعی و خرابی ثبت‌شده ÷ تحویل'],['حمایت تأمین‌شده','۵٪ پایه','گوشی سالم تحویل‌شده با رسید مرکز'],['دسترسی فعال ۹۰ روزه','اندازه‌گیری در پایلوت','پیگیری داوطلبانه بدون ردیابی کودک'],['مالکیت و پاک‌سازی','۱۰۰٪ قبل از تحویل','چک‌لیست و گواهی داخلی']].map(row=><tr key={row[0]}>{row.map((v,i)=><td key={i}>{v}</td>)}</tr>)}
      </tbody></table></div>
      <h3 className={c.subhead}>ریسک‌ها و کنترل‌ها</h3><div className={c.risks}>{risks.map(([title,desc])=><article key={title}><h3>{title}</h3><p>{desc}</p></article>)}</div>
      <div className={c.sourceNote}><h3>منابع و شفافیت</h3><p>قیمت‌های تجهیزات و قطعات در بررسی بازار آذر ۱۴۰۵ مشاهده شده‌اند؛ قیمت خرید گوشی معیوب ۲٫۲ میلیون، بازده ۸۵٪، قیمت فروش ۶ میلیون، حقوق و اجاره، و ظرفیت هدف فرض‌های مدل‌اند، نه قیمت عمده تضمین‌شده. ارقام پیش از مالیات و تأمین مالی هستند. آزمون ایمنی، وضعیت پشتیبانی و الزامات ثبتی و حقوقی پیش از عرضه لازم‌اند.</p><ul>{sources.map(([name,url])=><li key={url}><a href={url} target="_blank" rel="noreferrer"><BidiText>{name}</BidiText></a></li>)}</ul><Link href="/docs/ais-reboot">سند رسمی طرح پیشنهادی AIS Reboot</Link></div>
    </div></section>
    <footer className={c.footer}><div className={s.wrap}><Link href="/">AIS</Link><span>ابتکار پیشنهادی برای دسترسی دیجیتال · AIS Reboot</span><Link href="/physical-ai">Physical AI</Link></div></footer>
  </main>;
}
