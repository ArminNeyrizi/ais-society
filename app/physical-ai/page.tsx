import type { Metadata } from 'next';
import Link from 'next/link';
import { BidiText, BidiRuns } from '@/components/bidi-text';
import s from '../agi/agi.module.css';
import p from './physical-ai.module.css';

export const metadata: Metadata = {
  title: 'Physical AI | برنامه پژوهشی AIS',
  description: 'برنامه پیشنهادی AIS برای پژوهش هوش مصنوعی فیزیکی، یادگیری رباتیک، شبیه‌سازی، نمونه‌سازی، کاربردهای صنعتی ایمن و Project Reality برای بازاندیشی آموزش.',
};

const tracks = [
  ['Embodied AI','هوش دارای بدن فیزیکی','درک محیط و کنش هدفمند.','اولویت بسیار بالا'],
  ['Robot Learning','یادگیری رباتیک','یادگیری مهارت از نمایش انسانی و تجربه.','اولویت بسیار بالا'],
  ['Vision-Language-Action','مدل‌های بینایی، زبان و عمل','تبدیل مشاهده و دستور به کنش قابل ارزیابی.','اولویت بسیار بالا'],
  ['World Models','مدل‌های جهان','پیش‌بینی پیامد کنش و مدل‌سازی محیط.','اولویت بالا'],
  ['Autonomous Robotics','رباتیک خودمختار','ناوبری و اجرای وظایف تحت محدودیت ایمنی.','اولویت بالا'],
  ['Human-Robot Interaction','تعامل انسان و ربات','رابط طبیعی، کنترل و نظارت انسانی.','اولویت متوسط'],
  ['Humanoid Robotics','رباتیک انسان‌نما','پژوهش بلندمدت پس از اثبات ارزش و ظرفیت.','بلندمدت'],
  ['Physical AI Safety','ایمنی هوش فیزیکی','کنترل ریسک، توقف اضطراری و آزمون مستقل.','اولویت بسیار بالا'],
];
const phases = [
  ['01','ماه ۱','بنیان پژوهش','تشکیل تیم و تدوین نقشه راه، پروتکل آزمایش و انتخاب مسئله.','تعریف مسئله، معیار سنجش و ظرفیت تیم'],
  ['02','ماه ۲ تا ۳','آزمایشگاه شبیه‌سازی','راه‌اندازی محیط شبیه‌سازی و پیاده‌سازی یک وظیفه پایه.','آزمایش تکرارپذیر و خط مبنای عملکرد'],
  ['03','ماه ۴ تا ۶','نمونه اولیه','ساخت یا یکپارچه‌سازی نخستین ربات کم‌هزینه.','تکرار وظایف در محیط کنترل‌شده و آزمون توقف'],
  ['04','ماه ۷ تا ۹','داده و مدل','گردآوری داده با مجوز، آموزش و مقایسه مدل‌ها.','گزارش کیفیت، نرخ موفقیت و خطا'],
  ['05','ماه ۱۰ تا ۱۲','پایلوت صنعتی','ارزیابی در محیط واقعی کنترل‌شده و انتشار نتایج.','تأیید ایمنی، مجوز محل و ارزش کاربردی'],
  ['06','سال دوم','پلتفرم پژوهشی','توسعه زیرساخت مشترک Physical AI در صورت اثبات نیاز.','توجیه علمی، اقتصادی و توان اجرایی'],
];
const projects = [
  ['ربات نویسنده برای بازاندیشی آموزش','کم','بالا'],
  ['بازوی رباتیک یادگیرنده','متوسط','بالا'],
  ['ربات پایش کارگاه ساختمانی','متوسط','بسیار بالا'],
  ['ربات بازرسی پست برق','بالا','بسیار بالا'],
  ['ربات کشاورزی هوشمند','بالا','بسیار بالا'],
  ['ربات خدمات خانگی','بالا','بالا'],
  ['ربات امداد و نجات','بالا','بسیار بالا'],
  ['ربات انسان‌نمای عمومی','بسیار بالا','بلندمدت'],
];
const stack = [
  ['میان‌افزار ربات','ROS 2'],['یادگیری رباتیک','Hugging Face LeRobot'],['شبیه‌سازی','MuJoCo · Gazebo · Isaac Lab'],['چارچوب یادگیری','PyTorch'],['مدل‌های نامزد','SmolVLA · π0.5 · GR00T'],['کنترل و نمونه‌سازی','ESP32 · Raspberry Pi'],['طراحی مکانیکی','FreeCAD'],['زیرساخت داده','Hugging Face Hub'],
];
const goals = [
  ['۱۰','پژوهشگر و مهندس'],['۳','نمونه اولیه'],['۵','پروژه متن‌باز'],['۲','دیتاست رباتیک'],['۲','مقاله پژوهشی'],['۱','پایلوت صنعتی'],['۱','هکاتون Physical AI'],
];
const lab = [
  ['Research','پژوهش و انتشار علمی'],['Engineering','نرم‌افزار و سخت‌افزار'],['Open Source','کد، مدل و داده باز با مجوز'],['Education','آموزش از طریق LearnOpen'],['Industry','همکاری و پایلوت صنعتی'],['Safety','ایمنی و قابلیت اطمینان'],
];

export default function PhysicalAIPage() {
  return <main className={s.root} dir="rtl" lang="fa">
    <header className={s.header}><div className={s.headerInner}>
      <Link className={s.brand} href="/" aria-label="صفحه اصلی AIS"><img src="/logo.svg" width={32} height={32} alt=""/><span>AIS</span></Link>
      <nav className={s.nav} aria-label="ناوبری برنامه پژوهشی"><Link href="/research">برنامه‌های پژوهشی</Link><a href="#research">پژوهش</a><a href="#roadmap">نقشه راه</a><a href="#projects">پروژه‌ها</a><a href="#lab">آزمایشگاه</a><Link href="/docs">مستندات</Link></nav>
      <a className={s.navCTA} href="#participate">مشارکت</a>
    </div></header>
    <section className={s.hero}><div className={s.wrap}>
      <div className={s.heroLayout}>
        <div><p className={s.eyebrow}><bdi lang="en" dir="ltr">AIS · PHYSICAL AI INITIATIVE</bdi> <span>برنامه پیشنهادی پژوهشی</span></p>
          <h1>هوش مصنوعی در <em>جهان فیزیکی</em></h1>
          <p className={s.lead}>توسعه هوشی که جهان را درک کند، تصمیم بگیرد و به‌شکل ایمن عمل کند؛ با تمرکز بر ربات‌های یادگیرنده، کاربردهای صنعتی و دسترسی جامعه به فناوری.</p>
          <div className={s.actions}><a className={s.primary} href="#roadmap">مشاهده نقشه راه <span aria-hidden="true">↓</span></a><a className={s.secondary} href="#openrobot">پروژه AIS OpenRobot</a><Link className={s.secondary} href="/project-reality" lang="en" dir="ltr">Project Reality</Link><Link className={s.secondary} href="/ais-mobile" lang="en" dir="ltr">AIS Mobile</Link><Link className={s.secondary} href="/ais-reboot" lang="en" dir="ltr">AIS Reboot</Link></div>
        </div>
        <div className={s.heroCard}><h2 className={p.heroCardTitle}>از آزمایش تا جهان واقعی</h2><ol className={p.flow}>
          <li><span>01</span><div><BidiText as="strong">Simulation</BidiText><small>یادگیری و ارزیابی در محیط مجازی</small></div></li>
          <li><span>02</span><div><BidiText as="strong">Low-cost Hardware</BidiText><small>انتقال به نمونه فیزیکی کنترل‌شده</small></div></li>
          <li><span>03</span><div><BidiText as="strong">Industrial Deployment</BidiText><small>پایلوت واقعی پس از اعتبارسنجی ایمنی</small></div></li>
        </ol><small>سرمایه، تجهیزات و ظرفیت عملیاتی هنوز احراز نشده‌اند.</small></div>
      </div>
      <div className={s.statStrip}><div><small>افق اولیه پیشنهادی</small><strong>۱۲ ماه</strong></div><div><small>محور تحقیقاتی</small><strong>۸ حوزه</strong></div><div><small>هدف نمونه اولیه</small><strong>۳ ربات</strong></div><div><small>هدف پایلوت</small><strong>۱ پروژه صنعتی</strong></div></div>
    </div></section>

    <section className={s.section} id="research"><div className={s.wrap}>
      <div className={s.sectionHead}><h2>محورهای پژوهش</h2><p>اولویت‌های درون برنامه Physical AI؛ توسعه توان پژوهشی از یادگیری مهارت و مدل‌های چندوجهی تا تعامل ایمن با محیط.</p></div>
      <div className={p.trackGrid}>{tracks.map(([en,title,desc,priority])=><div className={s.panel} key={en}><BidiText as="span" className={p.category}>{en}</BidiText><BidiText as="h3">{title}</BidiText><BidiText as="p">{desc}</BidiText><small className={p.priority}>{priority}</small></div>)}</div>
    </div></section>

    <section className={s.section+' '+s.transparency} id="roadmap"><div className={s.wrap}>
      <div className={s.sectionHead}><h2>نقشه راه پژوهش و توسعه</h2><p>شروع با شبیه‌سازی و توسعه تدریجی سخت‌افزار؛ ادامه هر مرحله به عبور از معیارهای فنی، اقتصادی و ایمنی وابسته است.</p></div>
      <div className={p.roadmap}>{phases.map(([id,time,title,output,gate])=><div className={s.panel} key={id}><div className={p.phaseHead}><span className={s.phaseNum}>{id}</span><small>{time}</small></div><h3>{title}</h3><p>{output}</p><div className={p.gate}><b>معیار عبور</b><p>{gate}</p></div></div>)}</div>
    </div></section>

    <section className={s.section} id="projects"><div className={s.wrap}>
      <div className={s.sectionHead}><h2>مسائل واقعی، ربات‌های کاربردی</h2><p>تمرکز اولیه بر مسائل قابل آزمون؛ بازاندیشی آموزش، پایش کارگاه و بازرسی صنعتی از نامزدهای پروژه هستند، نه پروژه‌های اجراشده.</p></div>
      <div className={p.flagship} id="openrobot"><div><p className={s.kicker}>پروژه شاخص پیشنهادی</p><BidiText as="h2">AIS OpenRobot</BidiText><p>یک پلتفرم رباتیک کم‌هزینه و متن‌باز برای یادگیری از نمایش انسانی، فهم دستورات زبان طبیعی و اجرای وظایف فیزیکی مشخص. هدف نخست، اثبات یک مهارت ساده در محیط کنترل‌شده است.</p></div><div className={p.flagshipSteps} lang="en" dir="ltr"><span>Human demonstration</span><span aria-hidden="true">↓</span><span>Robot learning</span><span aria-hidden="true">↓</span><span>Validated action</span></div></div>
      <div className={s.panel+' '+p.realityPreview}><BidiText as="h3">Project Reality</BidiText><p>ربات نویسنده؛ یک آزمایش اجتماعی برای بررسی اعتبار تکالیف دست‌نویس در عصر هوش مصنوعی.</p><Link href="/project-reality" className={p.lightButton}>معرفی کامل و نقشه راه</Link></div>
      <div className={p.tableWrap}><table className={p.table}><thead><tr><th>پروژه پیشنهادی</th><th>پیچیدگی</th><th>ارزش کاربردی</th></tr></thead><tbody>{projects.map(([name,complexity,value])=><tr key={name}><th scope="row">{name}</th><td>{complexity}</td><td>{value}</td></tr>)}</tbody></table></div>
    </div></section>

    <section className={s.section} id="technology"><div className={s.wrap}>
      <div className={s.sectionHead}><h2>زیرساخت فنی</h2><p>ابزارها و مدل‌های نامزد، مشروط به ارزیابی فنی، هزینه، مجوز و دسترسی قانونی.</p></div>
      <div className={p.stackGrid}>{stack.map(([role,tool])=><div key={role}><small>{role}</small><BidiText as="strong">{tool}</BidiText></div>)}</div>
    </div></section>

    <section className={s.section+' '+s.transparency} id="lab"><div className={s.wrap}>
      <div className={s.sectionHead}><BidiText as="h2">AIS Physical AI Lab</BidiText><p>ساختار پیشنهادی آزمایشگاه برای اتصال پژوهش، مهندسی، آموزش و صنعت.</p></div>
      <div className={s.principles}>{lab.map(([title,desc])=><div key={title}><BidiText as="h3">{title}</BidiText><BidiText as="p">{desc}</BidiText></div>)}</div>
      <article id="project-reality" className={p.reality} aria-labelledby="reality-title">
        <div className={p.realityIntro}>
          <div>
            <p className={s.kicker}>آزمایش اجتماعی · طرح پیشنهادی</p>
            <h2 id="reality-title"><bdi lang="en" dir="ltr">Project Reality</bdi></h2>
            <h3>تعریف شما از واقعیت چیست؟</h3>
            <p className={p.realityEnglish} lang="en" dir="ltr">What Is Your Definition of Reality?</p>
            <p>تصور کنید رباتی بتواند پاسخ تولیدشده توسط هوش مصنوعی را با قلم واقعی روی کاغذ بنویسد. اگر ظاهر یک تکلیف دست‌نویس دیگر نشانه قابل‌اعتماد یادگیری نباشد، نظام آموزشی چگونه باید فهم و توانایی حل مسئله را بسنجد؟</p>
            <p>هدف ما فروش ابزار تقلب نیست؛ هدف، ایجاد یک گفت‌وگوی عمومی درباره آینده آموزش و تغییر معیارهای سنجش یادگیری است.</p>
          </div>
          <div className={p.realityDemo}>
            <BidiText as="h3">آزمایش انسان یا ماشین؟</BidiText>
            <div className={p.paperPair} lang="en" dir="ltr">
              <div><small>Sample A</small><span aria-hidden="true">∫ x dx = x²/2 + C</span></div>
              <div><small>Sample B</small><span aria-hidden="true">∫ x dx = x²/2 + C</span></div>
            </div>
            <p>در نمایش پیشنهادی، مخاطب دو نمونه واقعی را مقایسه می‌کند و پیش از آشکار شدن منبع، درباره معیارهای تشخیص و یادگیری نظر می‌دهد.</p>
            <small>نمایش مفهومی؛ این نمونه‌ها دست‌خط واقعی انسان یا ربات نیستند.</small>
          </div>
        </div>
        <figure className={p.realityConcept}>
          <img src="/images/project-reality-robot.webp" alt="طرح سه‌بعدی مفهومی ربات نویسنده Project Reality با مکانیزم کارتزین، ریل‌های حرکتی و قلم روی کاغذ" width={1672} height={941} loading="lazy" decoding="async" />
          <figcaption><strong>طرح مفهومی ربات نویسنده</strong><span>تصویرسازی سه‌بعدی پیشنهادی؛ طراحی مهندسی نهایی یا نمونه ساخته‌شده نیست.</span></figcaption>
        </figure>
        <div className={p.realitySteps}>
          <div><BidiText as="h3">Physical AI</BidiText><p>ساخت نمونه ربات کارتزین با قلم واقعی و اجرای وظایف نوشتاری کنترل‌شده.</p></div>
          <div><BidiText as="h3">Public Awareness</BidiText><p>نمایش عمومی، مقایسه نمونه‌ها و دعوت از دانشجویان و معلمان به گفت‌وگو.</p></div>
          <div><BidiText as="h3">LearnOpen</BidiText><p>معرفی راه‌حل آموزشی پیشنهادی با تمرکز بر فهم مفهومی، تفکر انتقادی، حل مسئله و سنجش تسلط واقعی.</p></div>
        </div>
        <div className={p.realitySolution}>
          <div><BidiText as="h3">LearnOpen — Learning for everyone</BidiText><p>پس از آگاهی‌بخشی، <BidiRuns>LearnOpen</BidiRuns> به‌عنوان مسیر پیشنهادی یادگیری در عصر هوش مصنوعی معرفی خواهد شد؛ نه صرفاً جایگزین تکلیف‌نویسی.</p></div>
          <Link className={s.primary} href="/project-reality">صفحه اختصاصی و برآورد هزینه</Link>
        </div>
        <p className={s.small}>وضعیت: ایده و برنامه توسعه؛ ساخت ربات، اجرای آزمایش اجتماعی و رونمایی محصول هنوز تأیید نشده‌اند. نمونه‌ها با رضایت مشارکت‌کنندگان و بدون استفاده برای تقلب آموزشی ارائه خواهند شد.</p>
      </article>
      <div className={s.sectionHead+' '+p.spaced}><h2>اهداف قابل‌اندازه‌گیری سال اول</h2><p>اهداف برنامه‌ریزی پیشنهادی پیش از اعتبارسنجی ظرفیت، بودجه و تیم.</p></div>
      <div className={p.goals}>{goals.map(([number,label])=><div key={label}><strong>{number}</strong><span>{label}</span></div>)}</div>
      <div className={s.notice}><b>ایمنی از نخستین آزمایش</b><p>آزمون کنترل‌شده، ارزیابی ریسک، توقف اضطراری، نظارت انسانی، حریم خصوصی داده‌ها و مجوز محل برای هر پایلوت الزامی است. بازرسی پست برق تنها با ضوابط بهره‌بردار و بدون ورود به محدوده خطر انجام می‌شود.</p></div>
    </div></section>

    <section className={s.section} id="participate"><div className={s.wrap}><div className={s.sectionHead}><h2>در ساخت آینده Physical AI مشارکت کنید.</h2><p>پژوهشگران، مهندسان رباتیک، دانشگاه‌ها و صنایع می‌توانند با تخصص، داده مجاز، تجهیزات و تعریف مسئله پژوهشی به شکل‌گیری برنامه کمک کنند.</p></div><div className={s.actions}><a className={s.primary} href="https://github.com/ArminNeyrizi/ais-society">مخزن عمومی AIS</a><Link className={p.lightButton} href="/docs/strategy">استراتژی AIS</Link></div><p className={s.small}>این برنامه در مرحله بنیان‌گذاری است. اولویت کلان رباتیک در AIS همچنان P2 و سرمایه‌گذاری مشروط است؛ زمان‌بندی و اهداف درون این برنامه به تأمین منابع و اعتبارسنجی وابسته‌اند.</p></div></section>
    <footer className={s.footer}><div className={s.wrap}><Link href="/" className={s.footerBrand}>AIS<span>Artificial Intelligence for Society</span></Link><p>Physical AI · برنامه پیشنهادی پژوهشی</p><Link href="/research">برنامه‌های پژوهشی</Link><Link href="/docs">مستندات</Link></div></footer>
  </main>;
}
