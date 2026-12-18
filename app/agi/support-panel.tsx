'use client';
import { useState } from 'react';
import { fa,USD_TO_TOMAN, phases } from './roadmap-data';
import s from './agi.module.css';

const CARD='6219861996743224';
export function SupportPanel(){
  const [copied,setCopied]=useState(false);
  const [people,setPeople]=useState('5000');
  const [monthly,setMonthly]=useState('100000');
  const n=Math.max(0,Number(people)||0);
  const m=Math.max(0,Number(monthly)||0);
  const monthlyTotal=n*m;
  const goal=Math.round(phases[0].total*USD_TO_TOMAN*0.1);
  const projected=monthlyTotal*3;
  async function copy(){
    try { await navigator.clipboard.writeText(CARD);setCopied(true); }
    catch { setCopied(false); }
  }
  return <div className={s.supportGrid}>
    <div className={s.panel}>
      <h3>حمایت داوطلبانه</h3>
      <p className={s.muted}>اطلاعات کارت معرفی‌شده توسط بنیان‌گذار؛ حساب شخصی است و حساب رسمی سازمان محسوب نمی‌شود.</p>
      <div className={s.bankCard}>
        <div className={s.bankTop}><span>بلو بانک</span><span className={s.bankChip} aria-hidden="true">▰</span></div>
        <div className={s.cardNumber} dir="ltr" aria-label="شماره کارت">{CARD.match(/.{4}/g)?.join(' ')}</div>
        <div className={s.bankTop}><strong>آرمین نیریزی</strong><bdi dir="ltr" lang="en">IRR</bdi></div>
      </div>
      <button className={s.copy} type="button" onClick={copy} aria-live="polite">{copied?'شماره کارت کپی شد':'کپی شماره کارت'}</button>
      <p className={s.small}>پیش از هر انتقال، نام صاحب کارت را تطبیق دهید. کمپین در مرحله برنامه‌ریزی است؛ تا اعلام رسمی شرایط دریافت، ثبت رسید، گزارش وجوه و سازوکار استرداد، وجهی واریز نکنید. حمایت بلاعوض حق سهام یا سود ایجاد نمی‌کند.</p>
    </div>
    <div className={s.panel}>
      <h3>شبیه‌ساز مشارکت مردمی</h3>
      <p className={s.muted}>هدف پیشنهادی مشارکت مردمی در فاز اول: {fa(goal)} تومان، معادل ۱۰٪ بودجه این فاز.</p>
      <label htmlFor="supporters">تعداد حامیان فرضی</label>
      <input id="supporters" type="number" step="1" min="0" inputMode="numeric" value={people} onChange={e=>setPeople(e.target.value)}/>
      <label htmlFor="monthly-support">مبلغ ماهانه هر حامی (تومان)</label>
      <input id="monthly-support" type="number" step="10000" min="0" inputMode="numeric" value={monthly} onChange={e=>setMonthly(e.target.value)}/>
      <div className={s.simValue}><span>مجموع فرضی ماهانه</span><strong>{fa(monthlyTotal)} تومان</strong></div>
      <div className={s.simValue}><span>مجموع فرضی ۳ ماه</span><strong data-testid="projected-funding">{fa(projected)} تومان</strong></div>
      <div className={s.progressTrack} role="progressbar" aria-label="نسبت مبلغ فرضی به هدف حمایت مردمی" aria-valuenow={Math.min(100,Math.round(projected/goal*100))}><div style={{width:Math.min(100,projected/goal*100)+'%'}}/></div>
      <p className={s.small}>{fa(projected/goal*100,1)}٪ از هدف پیشنهادی — شبیه‌سازی، نه میزان سرمایه جذب‌شده.</p>
    </div>
  </div>
}
