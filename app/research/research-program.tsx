import Link from 'next/link';
import { BidiText, BidiRuns } from '@/components/bidi-text';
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
        <div><p className={s.eyebrow}><bdi dir="ltr" lang="en">AIS · {q.code.toUpperCase()}</bdi> <span>برنامه پیشنهادی پژوهشی</span></p><BidiText as="h1">{q.title}</BidiText><BidiText as="p" className={s.lead}>{q.lead}</BidiText>
          <div className={s.actions}><a className={s.primary} href="#roadmap">مشاهده نقشه راه ↓</a><a className={s.secondary} href="#flagship">پروژه شاخص</a></div>
        </div>
        <div className={s.heroCard}><h2 className={p.heroCardTitle}>مسیر پیشنهادی پژوهش</h2><BidiText as="p">{q.thesis}</BidiText><ol className={p.flow}>{q.milestones.map((stage,i)=><li key={stage}><span>{String(i+1).padStart(2,'0')}</span><div><BidiText as="strong">{stage}</BidiText></div></li>)}</ol><small><BidiRuns>{q.priority}</BidiRuns> · ظرفیت، سرمایه و نتایج هنوز احراز نشده‌اند.</small></div>
      </div>
      <div className={s.statStrip}>{q.metrics.map(([value,label])=><div key={label}><small>{label}</small><strong>{value}</strong></div>)}</div>
    </div></section>

    <section className={s.section} id="research"><div className={s.wrap}>
      <div className={s.sectionHead}><h2>محورهای پژوهش</h2><p>اولویت‌های پیشنهادی داخل این برنامه؛ نه تغییر خودکار اولویت کلان AIS.</p></div>
      <div className={p.trackGrid}>{q.tracks.map(t=><article className={s.panel} key={t.name}><BidiText as="span" className={p.category}>{t.name}</BidiText><BidiText as="h3">{t.title}</BidiText><BidiText as="p">{t.desc}</BidiText><BidiText as="small" className={p.priority}>{t.priority}</BidiText></article>)}</div>
    </div></section>

    <section className={s.section+' '+s.transparency} id="roadmap"><div className={s.wrap}>
      <div className={s.sectionHead}><h2>نقشه راه پژوهش و توسعه</h2><p>زمان‌ها از آغاز برنامه محاسبه می‌شوند و مشروط به منابع، شواهد علمی و معیار عبور هر فاز هستند.</p></div>
      <div className={p.roadmap}>{q.phases.map((phase,i)=><article className={s.panel} key={phase.title}><div className={p.phaseHead}><span className={s.phaseNum}>{String(i+1).padStart(2,'0')}</span><small>{phase.time}</small></div><BidiText as="h3">{phase.title}</BidiText><BidiText as="p">{phase.output}</BidiText><div className={p.gate}><b>معیار عبور</b><BidiText as="p">{phase.gate}</BidiText></div></article>)}</div>
    </div></section>

    <section className={s.section} id="projects"><div className={s.wrap}>
      <div className={s.sectionHead}><h2>پروژه‌های پژوهشی پیشنهادی</h2><p>ابتدا پروژه شاخص کوچک و قابل ارزیابی، سپس گسترش مبتنی بر نتایج.</p></div>
      <div className={p.flagship+' '+r.flagship} id="flagship"><div><p className={s.kicker}>پروژه شاخص پیشنهادی</p><BidiText as="h2">{q.flagship.name}</BidiText><BidiText as="p">{q.flagship.summary}</BidiText></div><div><h3>خروجی‌های هدف</h3><ul className={r.deliverables}>{q.flagship.deliverables.map(item=><BidiText key={item} as="li">{item}</BidiText>)}</ul></div></div>
      <div className={p.tableWrap}><table className={p.table}><thead><tr><th>پروژه</th><th>مرحله</th><th>ارزش پژوهشی و کاربردی</th></tr></thead><tbody>{q.projects.map(item=><tr key={item.name}><th scope="row"><BidiText as="span" className={r.cellText}>{item.name}</BidiText></th><BidiText as="td">{item.scope}</BidiText><BidiText as="td">{item.value}</BidiText></tr>)}</tbody></table></div>
    </div></section>

    <section className={s.section} id="technology"><div className={s.wrap}>
      <div className={s.sectionHead}><h2>ابزارها و زیرساخت فنی</h2><p>نامزدهای بررسی؛ انتخاب نهایی پس از ارزیابی کارایی، مجوز، امنیت، هزینه و دسترسی قانونی.</p></div>
      <div className={p.stackGrid}>{q.technology.map(([label,tool])=><div key={label}><BidiText as="small">{label}</BidiText><BidiText as="strong">{tool}</BidiText></div>)}</div>
    </div></section>

    <section className={s.section+' '+s.transparency} id="lab"><div className={s.wrap}>
      <div className={s.sectionHead}><h2>ساختار پیشنهادی آزمایشگاه</h2><p>نقش‌های موردنیاز، با امکان اشتراک نیرو و زیرساخت با سایر برنامه‌های AIS.</p></div>
      <div className={s.principles}>{q.team.map(([label,desc])=><div key={label}><BidiText as="h3">{label}</BidiText><BidiText as="p">{desc}</BidiText></div>)}</div>
      <div className={s.sectionHead+' '+p.spaced}><h2>اهداف قابل‌اندازه‌گیری سال اول</h2><p>اهداف طراحی اولیه، نه تعهد استخدام، بودجه تأییدشده یا گزارش عملکرد. نیروی مشترک بین برنامه‌ها دوباره‌شماری نمی‌شود.</p></div>
      <div className={p.goals}>{q.goals.map(([number,label])=><div key={label}><strong>{number}</strong><span>{label}</span></div>)}</div>
      <div className={s.sectionHead+' '+p.spaced}><h2>چگونه موفقیت را می‌سنجیم؟</h2><p>تعریف آستانه کمی عبور پس از ثبت خط مبنا و شرایط آزمون، نه پیش از مشاهده داده.</p></div>
      <div className={r.measureGrid}>{q.measures.map(([title,desc])=><div className={s.panel} key={title}><BidiText as="h3" className={r.measureTitle}>{title}</BidiText><BidiText as="p">{desc}</BidiText></div>)}</div>
      <div className={s.notice}><b>منابع و سرمایه‌گذاری</b><BidiText as="p">{q.resourcePlan}</BidiText></div>
      <div className={s.notice}><b>ایمنی و حکمرانی</b><BidiText as="p">{q.safety}</BidiText></div>
    </div></section>

    <section className={s.section} id="participate"><div className={s.wrap}>
      <div className={s.sectionHead}><h2>در این برنامه مشارکت کنید.</h2><p>پژوهشگران، دانشگاه‌ها و صنایع می‌توانند با تخصص، مسئله علمی، داده قابل استفاده و همکاری مجاز به شکل‌گیری برنامه کمک کنند.</p></div>
      <div className={s.actions}><a className={s.primary} href="https://github.com/ArminNeyrizi/ais-society">مخزن عمومی AIS</a><Link className={p.lightButton} href="/research">همه برنامه‌های پژوهشی</Link></div>
      <div className={s.sectionHead+' '+p.spaced}><h2>منابع و اصول مرجع</h2><p>برای طراحی ارزیابی یا رویکرد پژوهشی؛ اهداف، زمان‌بندی و انتخاب پروژه‌ها پیشنهاد AIS هستند و از این منابع نقل نشده‌اند.</p></div>
      <ul className={s.sources}>{q.sources.map(([label,href])=><li key={href}><a href={href} target="_blank" rel="noreferrer"><BidiText as="span">{label}</BidiText><span aria-hidden="true">↗</span></a></li>)}</ul>
    </div></section>
    <footer className={s.footer}><div className={s.wrap}><Link href="/" className={s.footerBrand}>AIS<span>Artificial Intelligence for Society</span></Link><p><bdi lang="en" dir="ltr">{q.code}</bdi> · برنامه پیشنهادی پژوهشی</p><Link href="/research">برنامه‌های پژوهشی</Link><Link href="/docs">مستندات</Link></div></footer>
  </main>;
}
