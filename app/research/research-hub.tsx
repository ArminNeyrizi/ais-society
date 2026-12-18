'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { BidiText } from '@/components/bidi-text';
import s from '../agi/agi.module.css';
import r from './research.module.css';

type Language = 'fa' | 'en';
type Program = {
  href: string;
  name: string;
  en: { title: string; summary: string; topics: string[] };
  fa: { title: string; summary: string; topics: string[] };
};

// Add each published research program here so the Research directory stays complete.
const programs: Program[] = [
  {
    href: '/agi',
    name: 'AGI',
    en: { title: 'Artificial General Intelligence', summary: 'Building independent scientific capacity for safe and beneficial general intelligence, from data and evaluation to advanced models.', topics: ['Foundation models', 'Scientific evaluation', 'AI safety'] },
    fa: { title: 'هوش مصنوعی عمومی', summary: 'توسعه ظرفیت علمی مستقل برای پژوهش هوش مصنوعی عمومی ایمن و سودمند؛ از داده و ارزیابی تا مدل‌های پیشرفته.', topics: ['مدل‌های بنیادی', 'ارزیابی علمی', 'ایمنی هوش مصنوعی'] },
  },
  {
    href: '/physical-ai',
    name: 'Physical AI',
    en: { title: 'Intelligence in the physical world', summary: 'Researching embodied intelligence, robot learning and safe real-world applications through simulation and low-cost prototypes, including Project Reality, a proposed social experiment on education.', topics: ['Embodied AI', 'Robot learning', 'Industrial robotics'] },
    fa: { title: 'هوش مصنوعی در جهان فیزیکی', summary: 'پژوهش هوش دارای بدن فیزیکی، یادگیری رباتیک و کاربردهای ایمن در جهان واقعی؛ از شبیه‌سازی تا نمونه‌های کم‌هزینه و پروژه پیشنهادی Project Reality برای بازاندیشی آموزش.', topics: ['Embodied AI', 'یادگیری رباتیک', 'رباتیک صنعتی'] },
  },
  {
    href: '/agentic-ai', name: 'Agentic AI',
    en: { title: 'Reliable autonomous agents', summary: 'Building and evaluating agents that perform real tasks with controlled tools, memory and human oversight.', topics: ['Agent runtime', 'Tool use', 'Evaluation & safety'] },
    fa: { title: 'عامل‌های هوشمند قابل اعتماد', summary: 'توسعه و ارزیابی عامل‌هایی برای انجام وظایف واقعی با ابزارهای کنترل‌شده، حافظه و نظارت انسانی.', topics: ['Agent Runtime', 'استفاده از ابزار', 'ارزیابی و ایمنی'] },
  },
  {
    href: '/ai-for-science', name: 'AI for Science',
    en: { title: 'AI for scientific discovery', summary: 'Advancing scientific modeling, literature research and reproducible experiments in energy, engineering and other sciences.', topics: ['Scientific agents', 'Simulation', 'Open science'] },
    fa: { title: 'هوش مصنوعی در خدمت کشف علمی', summary: 'مدل‌سازی علمی، مرور ادبیات و آزمایش‌های بازتولیدپذیر با تمرکز بر انرژی، مهندسی و سایر علوم.', topics: ['عامل علمی', 'شبیه‌سازی', 'علم باز'] },
  },
  {
    href: '/infrastructure', name: 'AI Infrastructure',
    en: { title: 'Computing and hardware capacity', summary: 'Building accessible research compute, efficient AI systems and domestic engineering skills for sustainable civilian scientific innovation.', topics: ['Shared compute', 'Hardware engineering', 'Energy efficiency'] },
    fa: { title: 'زیرساخت محاسباتی و سخت‌افزار', summary: 'توسعه محاسبات قابل دسترس، سامانه‌های کارآمد و توان مهندسی داخلی برای پیشرفت پایدار پژوهش و صنعت غیرنظامی.', topics: ['محاسبات مشترک', 'مهندسی سخت‌افزار', 'بهره‌وری انرژی'] },
  },
];

const copy = {
  en: {
    home: 'Home', research: 'Research', blog: 'Blog', docs: 'Docs', language: 'فارسی',
    eyebrow: 'AIS Research', title: 'Research for a better future.',
    lead: 'Our research initiatives aim to advance intelligence that benefits all people of Iran.',
    heading: 'Research programs', detail: 'Explore the scientific direction, proposed roadmaps and ways to contribute.',
    explore: 'Explore program', status: 'These initiatives are proposed research programs at the founding stage. They do not represent established laboratories or completed research results.',
    strategy: 'Research strategy', footer: 'Artificial Intelligence for Society', switch: 'Switch to Persian',
  },
  fa: {
    home: 'صفحه اصلی', research: 'پژوهش', blog: 'وبلاگ', docs: 'مستندات', language: 'English',
    eyebrow: 'پژوهش در AIS', title: 'پژوهش برای آینده‌ای بهتر.',
    lead: 'برنامه‌های تحقیقاتی ما با هدف توسعه هوش مصنوعی سودمند برای تمامی مردم ایران تعریف می‌شوند.',
    heading: 'برنامه‌های تحقیقاتی', detail: 'مسیر علمی، نقشه راه پیشنهادی و فرصت‌های مشارکت هر برنامه را بررسی کنید.',
    explore: 'مشاهده برنامه', status: 'این ابتکارها برنامه‌های پیشنهادی پژوهشی در مرحله بنیان‌گذاری هستند و به معنای تأسیس آزمایشگاه یا تحقق نتایج پژوهشی نیستند.',
    strategy: 'استراتژی پژوهش', footer: 'هوش مصنوعی برای جامعه', switch: 'تغییر زبان به انگلیسی',
  },
};

export default function ResearchHub() {
  const [language, setLanguage] = useState<Language>('fa');
  useEffect(() => {
    try { setLanguage(localStorage.getItem('ais-lang') === 'en' ? 'en' : 'fa'); } catch {}
  }, []);
  const t = copy[language];
  function toggleLanguage() {
    const next = language === 'fa' ? 'en' : 'fa';
    setLanguage(next);
    try { localStorage.setItem('ais-lang', next); } catch {}
  }
  return <main className={s.root+' '+r.root} dir={language === 'fa' ? 'rtl' : 'ltr'} lang={language}>
    <header className={s.header}><div className={s.headerInner}>
      <Link href="/" className={s.brand} aria-label="AIS"><img src="/logo.svg" width={32} height={32} alt=""/><span>AIS</span></Link>
      <nav className={r.nav} aria-label={t.research}>
        <Link href="/">{t.home}</Link><Link href="/research" aria-current="page">{t.research}</Link><Link href="/blog">{t.blog}</Link><Link href="/docs">{t.docs}</Link>
      </nav>
      <button className={r.language} type="button" onClick={toggleLanguage} aria-label={t.switch}>{t.language}</button>
    </div></header>
    <section className={s.hero+' '+r.hero}>
      <div className={s.wrap}>
        <p className={s.eyebrow}><bdi lang={language} dir={language === "fa" ? "rtl" : "ltr"}>{t.eyebrow}</bdi></p>
        <h1>{t.title}</h1>
        <p className={s.lead}>{t.lead}</p>
      </div>
    </section>
    <section className={s.section+' '+r.programSection}>
      <div className={s.wrap}>
        <div className={s.sectionHead}><h2>{t.heading}</h2><p>{t.detail}</p></div>
        <div className={r.grid}>
          {programs.map(program => {
            const info = program[language];
            return <Link key={program.href} href={program.href} className={r.card}>
              <div className={r.cardHead}><span className={r.programName} dir="ltr" lang="en">{program.name}</span><span className={r.arrow} aria-hidden="true">↗</span></div>
              <BidiText as="h3">{info.title}</BidiText>
              <BidiText as="p">{info.summary}</BidiText>
              <ul className={r.topics}>{info.topics.map(topic => <BidiText as="li" key={topic}>{topic}</BidiText>)}</ul>
              <span className={r.action}>{t.explore}<span aria-hidden="true">{language === 'fa' ? ' ←' : ' →'}</span></span>
            </Link>;
          })}
        </div>
        <p className={r.status}>{t.status}</p>
      </div>
    </section>
    <footer className={s.footer}><div className={s.wrap}><Link href="/" className={s.footerBrand}>AIS<BidiText as="span">{t.footer}</BidiText></Link><Link href="/docs/strategy">{t.strategy}</Link><Link href="/blog">{t.blog}</Link><Link href="/docs">{t.docs}</Link></div></footer>
  </main>;
}
