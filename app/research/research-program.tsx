import Link from 'next/link';
import type { Program } from './program-data';
import s from '../agi/agi.module.css';
import p from '../physical-ai/physical-ai.module.css';
import r from './program.module.css';

export default function ResearchProgram({ program: q }: { program: Program }) {
  return <main className={s.root} dir="rtl" lang="fa">
    <header className={s.header}><div className={s.headerInner}>
      <Link className={s.brand} href="/" aria-label="صفحه اصلی AIS"><img src="/logo.svg" width={32} height={32} alt=""/><span>AIS</span></Link>
      <nav className={s.nav} aria-label="ناوبری برنامه پژوهشی"><Link href="/research">برنامه‌های پژوهشی</Link><a href="#research">پژوهش</a><a href="#roadmap">نقشه راه</a><a href="#projects">پروژه‌ها</a><a href="#lab">آزمایشگاه</a></nav>
      <a className={s.navCTA} href="#participate">مشارکت</a>
    </div></header>
    <section className={s.hero}><div className={s.wrap}>
      <div className={s.heroLayout}>
        <div><p className={s.eyebrow}>AIS · {q.code.toUpperCase()} <span>برنامه پیشنهادی پژوهشی</span></p><h1>{q.title}</h1><p className={s.lead}>{q.lead}</p>
          <div className={s.actions}><a className={s.primary} href="#roadmap">مشاهده نقشه راه ↓</a><a className={s.secondary} href="#flagship">پروژه شاخص</a></div>
        </div>
        <div className={s.heroCard}><h2 className={p.heroCardTitle}>مسیر پیشنهادی پژوهش</h2><p>{q.thesis}</p><ol className={p.flow}>{q.milestones.map((stage,i)=><li key={stage}><span>{String(i+1).padStart(2,'0')}</span><div><strong>{stage}</strong></div></li>)}</ol><small>{q.priority} · ظرفیت، سرمایه و نتایج هنوز احراز نشده‌اند.</small></div>
      </div>
      <div className={s.statStrip}>{q.metrics.map(([value,label])=><div key={label}><small>{label}</small><strong>{value}</strong></div>)}</div>
    </div></section>

    <section className={s.section} id="research"><div className={s.wrap}>
      <div className={s.sectionHead}><h2>محورهای پژوهش</h2><p>اولویت‌های پیشنهادی داخل این برنامه؛ نه تغییر خودکار اولویت کلان AIS.</p></div>
      <div className={p.trackGrid}>{q.tracks.map(t=><article className={s.panel} key={t.name}><span className={p.category} lang="en" dir="ltr">{t.name}</span><h3>{t.title}</h3><p>{t.desc}</p><small className={p.priority}>{t.priority}</small></article>)}</div>
    </div></section>

    <section className={s.section+' '+s.transparency} id="roadmap"><div className={s.wrap}>
      <div className={s.sectionHead}><h2>نقشه راه پژوهش و توسعه</h2><p>زمان‌ها از آغاز برنامه محاسبه می‌شوند و مشروط به منابع، شواهد علمی و معیار عبور هر فاز هستند.</p></div>
      <div className={p.roadmap}>{q.phases.map((phase,i)=><article className={s.panel} key={phase.title}><div className={p.phaseHead}><span className={s.phaseNum}>{String(i+1).padStart(2,'0')}</span><small>{phase.time}</small></div><h3>{phase.title}</h3><p>{phase.output}</p><div className={p.gate}><b>معیار عبور</b><p>{phase.gate}</p></div></article>)}</div>
    </div></section>

    <section className={s.section} id="projects"><div className={s.wrap}>
      <div className={s.sectionHead}><h2>پروژه‌های پژوهشی پیشنهادی</h2><p>ابتدا پروژه شاخص کوچک و قابل ارزیابی، سپس گسترش مبتنی بر نتایج.</p></div>
      <div className={p.flagship+' '+r.flagship} id="flagship"><div><p className={s.kicker}>پروژه شاخص پیشنهادی</p><h2 lang="en" dir="ltr">{q.flagship.name}</h2><p>{q.flagship.summary}</p></div><div><h3>خروجی‌های هدف</h3><ul className={r.deliverables}>{q.flagship.deliverables.map(item=><li key={item}>{item}</li>)}</ul></div></div>
      <div className={p.tableWrap}><table className={p.table}><thead><tr><th>پروژه</th><th>مرحله</th><th>ارزش پژوهشی و کاربردی</th></tr></thead><tbody>{q.projects.map(item=><tr key={item.name}><th scope="row"><span lang="en" dir="ltr">{item.name}</span></th><td>{item.scope}</td><td>{item.value}</td></tr>)}</tbody></table></div>
    </div></section>

    <section className={s.section} id="technology"><div className={s.wrap}>
      <div className={s.sectionHead}><h2>ابزارها و زیرساخت فنی</h2><p>نامزدهای بررسی؛ انتخاب نهایی پس از ارزیابی کارایی، مجوز، امنیت، هزینه و دسترسی قانونی.</p></div>
      <div className={p.stackGrid}>{q.technology.map(([label,tool])=><div key={label}><small>{label}</small><strong lang="en" dir="ltr">{tool}</strong></div>)}</div>
    </div></section>

    <section className={s.section+' '+s.transparency} id="lab"><div className={s.wrap}>
      <div className={s.sectionHead}><h2>ساختار پیشنهادی آزمایشگاه</h2><p>نقش‌های موردنیاز، با امکان اشتراک نیرو و زیرساخت با سایر برنامه‌های AIS.</p></div>
      <div className={s.principles}>{q.team.map(([label,desc])=><div key={label}><h3 lang="en">{label}</h3><p>{desc}</p></div>)}</div>
      <div className={s.sectionHead+' '+p.spaced}><h2>اهداف قابل‌اندازه‌گیری سال اول</h2><p>اهداف طراحی اولیه، نه تعهد استخدام، بودجه تأییدشده یا گزارش عملکرد. نیروی مشترک بین برنامه‌ها دوباره‌شماری نمی‌شود.</p></div>
      <div className={p.goals}>{q.goals.map(([number,label])=><div key={label}><strong>{number}</strong><span>{label}</span></div>)}</div>
      <div className={s.sectionHead+' '+p.spaced}><h2>چگونه موفقیت را می‌سنجیم؟</h2><p>تعریف آستانه کمی عبور پس از ثبت خط مبنا و شرایط آزمون، نه پیش از مشاهده داده.</p></div>
      <div className={r.measureGrid}>{q.measures.map(([title,desc])=><div className={s.panel} key={title}><h3 lang="en" dir="ltr" className={r.measureTitle}>{title}</h3><p>{desc}</p></div>)}</div>
      <div className={s.notice}><b>منابع و سرمایه‌گذاری</b><p>{q.resourcePlan}</p></div>
      <div className={s.notice}><b>ایمنی و حکمرانی</b><p>{q.safety}</p></div>
    </div></section>

    <section className={s.section} id="participate"><div className={s.wrap}>
      <div className={s.sectionHead}><h2>در این برنامه مشارکت کنید.</h2><p>پژوهشگران، دانشگاه‌ها و صنایع می‌توانند با تخصص، مسئله علمی، داده قابل استفاده و همکاری مجاز به شکل‌گیری برنامه کمک کنند.</p></div>
      <div className={s.actions}><a className={s.primary} href="https://github.com/ArminNeyrizi/ais-society">مخزن عمومی AIS</a><Link className={p.lightButton} href="/research">همه برنامه‌های پژوهشی</Link></div>
      <div className={s.sectionHead+' '+p.spaced}><h2>منابع و اصول مرجع</h2><p>برای طراحی ارزیابی یا رویکرد پژوهشی؛ اهداف، زمان‌بندی و انتخاب پروژه‌ها پیشنهاد AIS هستند و از این منابع نقل نشده‌اند.</p></div>
      <ul className={s.sources}>{q.sources.map(([label,href])=><li key={href}><a href={href} target="_blank" rel="noreferrer">{label}<span aria-hidden="true">↗</span></a></li>)}</ul>
    </div></section>
    <footer className={s.footer}><div className={s.wrap}><Link href="/" className={s.footerBrand}>AIS<span>Artificial Intelligence for Society</span></Link><p>{q.code} · برنامه پیشنهادی پژوهشی</p><Link href="/research">برنامه‌های پژوهشی</Link><Link href="/docs">مستندات</Link></div></footer>
  </main>;
}
