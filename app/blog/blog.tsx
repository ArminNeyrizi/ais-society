'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { BidiRuns } from '@/components/bidi-text';
import { post, references, type Language } from './posts';
import MarkovLab from './markov-lab';
import s from './blog.module.css';

const copy = {
 fa: { home:'صفحه اصلی', research:'پژوهش', blog:'وبلاگ', docs:'مستندات', title:'وبلاگ AIS', lead:'یادداشت‌هایی برای فهم عمیق‌تر هوش مصنوعی؛ از ایده‌های بنیادی تا آزمایش‌های عملی.', latest:'تازه‌ترین مقاله', read:'خواندن مقاله', back:'همه مقاله‌ها', watch:'ویدیوی اصلی', watchText:'روایتی از Veritasium درباره ریشه‌های ریاضیات پیش‌بینی.', play:'پخش ویدیو', youtube:'مشاهده در YouTube', videoLength:'۳۲ دقیقه', toc:'در این مقاله', experiment:'آزمایش تعاملی', sources:'منابع برای مطالعه بیشتر', related:'مسیرهای پژوهشی مرتبط', ai:'هوش مصنوعی برای علم', agents:'عامل‌های هوشمند', learning:'محتوای آموزشی مستقل بر پایه موضوع ویدیو و منابع علمی. ویدیو متعلق به Veritasium است.', language:'English', switch:'تغییر زبان به انگلیسی', formula:'احتمال حالت بعدی با دانستن حالت فعلی', theme:'تغییر پوسته', },
 en: { home:'Home', research:'Research', blog:'Blog', docs:'Docs', title:'AIS Blog', lead:'Notes for understanding artificial intelligence more deeply, from foundational ideas to hands-on experiments.', latest:'Latest article', read:'Read article', back:'All articles', watch:'Original video', watchText:'Veritasium explores the mathematical origins of modern prediction.', play:'Play video', youtube:'Watch on YouTube', videoLength:'32 min', toc:'In this article', experiment:'Interactive experiment', sources:'Further reading', related:'Related research programs', ai:'AI for Science', agents:'Agentic AI', learning:'Independent educational material based on the video’s topic and scientific sources. The video belongs to Veritasium.', language:'فارسی', switch:'Switch to Persian', formula:'The next-state probability given the current state', theme:'Switch theme', },
};
function Cover({ language }: { language: Language }) {
 return <div className={s.cover} aria-hidden="true" dir="ltr">
  <div className={s.coverTop}><span>MARKOV CHAINS</span></div>
  <div className={s.diagram}><div className={s.node}><span>A</span><small>P(A → A) = 0.8</small></div><div className={s.arrows}><span>0.2 ⟶</span><span>⟵ 0.4</span></div><div className={s.node}><span>B</span><small>P(B → B) = 0.6</small></div></div>
  <div className={s.coverBottom}><span>P(Xₜ₊₁ | Xₜ)</span><span lang={language} dir={language==='fa'?'rtl':'ltr'}>{copy[language].formula}</span></div>
 </div>;
}
export default function Blog({ article }: { article: boolean }) {
 const [language,setLanguage]=useState<Language>('fa'), [dark,setDark]=useState(false), [playing,setPlaying]=useState(false);
 useEffect(()=>{try{setLanguage(localStorage.getItem('ais-lang')==='en'?'en':'fa');setDark(localStorage.getItem('ais-theme')==='dark');}catch{}},[]);
 const t=copy[language], info=post[language];
 function toggleLang(){const value=language==='fa'?'en':'fa';setLanguage(value);try{localStorage.setItem('ais-lang',value);}catch{}}
 function toggleTheme(){const value=!dark;setDark(value);try{localStorage.setItem('ais-theme',value?'dark':'light');}catch{}}
 return <main className={s.root} lang={language} dir={language==='fa'?'rtl':'ltr'} data-theme={dark?'dark':'light'}>
  <header className={s.header}><div className={s.navWrap}>
   <Link href="/" className={s.brand} aria-label="AIS"><img src="/logo.svg" width={30} height={30} alt=""/><span>AIS</span></Link>
   <nav aria-label={t.blog}><Link href="/">{t.home}</Link><Link href="/research">{t.research}</Link><Link href="/blog" aria-current="page">{t.blog}</Link><Link href="/docs">{t.docs}</Link></nav>
   <div className={s.tools}><button type="button" onClick={toggleTheme} aria-label={t.theme}>{dark?'☀':'☾'}</button><button type="button" onClick={toggleLang} aria-label={t.switch}>{t.language}</button></div>
  </div></header>
  {!article ? <div className={s.index}>
    <section className={s.indexHero}><h1><BidiRuns>{t.title}</BidiRuns></h1><p>{t.lead}</p></section>
    <section className={s.latest}><h2>{t.latest}</h2><Link href={'/blog/'+post.slug} className={s.postCard}>
      <Cover language={language}/>
      <div className={s.cardCopy}><div className={s.meta}><span className={s.topic}>{info.category}</span><time dateTime={post.date}>{info.date}</time></div><h3>{info.title}</h3><p>{info.summary}</p><div className={s.cardFoot}><span>{info.reading} · {t.experiment}</span><strong>{t.read} {language==='fa'?'←':'→'}</strong></div></div>
    </Link></section>
  </div>:<>
   <div className={s.articleHero}><div className={s.articleWrap}>
    <Link href="/blog" className={s.breadcrumb}>{language==='fa'?'→':'←'} {t.back}</Link>
    <div className={s.meta}><span className={s.topic}>{info.category}</span><time dateTime={post.date}>{info.date}</time><span>{info.reading}</span></div>
    <h1>{info.title}</h1><p className={s.dek}>{info.summary}</p>
    <div className={s.credit}><img src="/logo.svg" width={22} height={22} alt=""/><bdi lang="en" dir="ltr">AIS</bdi><span>·</span><span>{t.experiment}</span></div>
   </div></div>
   <div className={s.articleLayout}>
    <aside className={s.toc}><strong>{t.toc}</strong><nav><a href="#video">{t.watch}</a>{info.sections.slice(0,2).map(x=><a href={'#'+x.id} key={x.id}>{x.title}</a>)}<a href="#lab">{t.experiment}</a>{info.sections.slice(2).map(x=><a key={x.id} href={'#'+x.id}>{x.title}</a>)}<a href="#sources">{t.sources}</a></nav></aside>
    <article className={s.article}>
     <p className={s.intro}>{info.intro}</p>
     <section id="video" className={s.videoSection}><div className={s.video}>
      {playing?<iframe src={'https://www.youtube-nocookie.com/embed/'+post.videoId+'?autoplay=1'} title={post.videoTitle} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/>:<button className={s.player} onClick={()=>setPlaying(true)} type="button" aria-label={t.play}><div className={s.videoGraphic}><span>VERITASIUM</span><strong>{post.videoTitle}</strong></div><span className={s.playIcon} aria-hidden="true">▶</span><span className={s.duration}>{t.videoLength}</span></button>}
     </div><div className={s.caption}><div><strong>{t.watch}</strong><p><BidiRuns>{t.watchText}</BidiRuns></p></div><a href={'https://www.youtube.com/watch?v='+post.videoId} target="_blank" rel="noreferrer"><BidiRuns>{t.youtube}</BidiRuns> ↗</a></div></section>
     {info.sections.slice(0,2).map(section=><section className={s.prose} id={section.id} key={section.id}><h2>{section.title}</h2>{section.paragraphs.map(p=><p key={p}><BidiRuns>{p}</BidiRuns></p>)}</section>)}
     <div className={s.formula}><bdi dir="ltr" lang="en">P(Xₜ₊₁ | Xₜ, …, X₀) = P(Xₜ₊₁ | Xₜ)</bdi><span>{t.formula}</span></div>
     <MarkovLab language={language}/>
     {info.sections.slice(2).map(section=><section className={s.prose} id={section.id} key={section.id}><h2>{section.title}</h2>{section.paragraphs.map(p=><p key={p}><BidiRuns>{p}</BidiRuns></p>)}</section>)}
     <section className={s.related}><h2>{t.related}</h2><div><Link href="/ai-for-science"><bdi dir="ltr" lang="en">AI for Science</bdi><span>{t.ai} ↗</span></Link><Link href="/agentic-ai"><bdi dir="ltr" lang="en">Agentic AI</bdi><span>{t.agents} ↗</span></Link></div></section>
     <section id="sources" className={s.sources}><h2>{t.sources}</h2><ul>{references.map(ref=><li key={ref.url}><a href={ref.url} target="_blank" rel="noreferrer" dir="ltr" lang="en">{ref.title} ↗</a></li>)}</ul><p>{t.learning}</p></section>
    </article>
   </div>
  </>}
  <footer className={s.footer}><Link href="/" className={s.brand}>AIS</Link><div><Link href="/blog">{t.blog}</Link><Link href="/research">{t.research}</Link><Link href="/docs">{t.docs}</Link></div></footer>
 </main>;
}
