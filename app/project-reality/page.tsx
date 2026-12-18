import type { Metadata } from 'next';
import Link from 'next/link';
import { BidiText, BidiRuns } from '@/components/bidi-text';
import s from '../agi/agi.module.css';
import r from './reality.module.css';

export const metadata: Metadata = {
  title: 'Project Reality',
  description: 'ربات نویسنده AIS، کمپین بازاندیشی آموزش، نقشه راه توسعه، قطعات موردنیاز و بودجه ساخت نمونه اولیه.',
};

type Part = { name:string; qty:number; price:number|null; unit:string; shop:string; href:string; indirect:boolean };
const groups: {group:string; lines:Part[]}[] = [
  {
    "group": "شاسی و صفحه کار",
    "lines": [
      {
        "name": "پروفیل V-Slot 2020 با شیار ۶",
        "qty": 3,
        "price": 825000,
        "unit": "متر",
        "shop": "پارتینه",
        "href": "https://partineh.com/product/%D9%BE%D8%B1%D9%88%D9%81%DB%8C%D9%84-%D9%84%D9%88%D9%85%DB%8C%D9%86%DB%8C%D9%88%D9%85%DB%8C-Vslot-%D8%B4%DB%8C%D8%A7%D8%B1-%D8%AF%D8%A7%D8%B1-2020-%D8%B3%D8%A8%DA%A9-%D8%B4%DB%8C%D8%A7%D8%B1-6mm",
        "indirect": false
      },
      {
        "name": "نبشی داخلی با پیچ مغزی",
        "qty": 4,
        "price": 101000,
        "unit": "عدد",
        "shop": "پارتینه",
        "href": "https://partineh.com/product/%D8%A8%D8%B1%D8%A7%DA%A9%D8%AA-%D9%86%D8%A8%D8%B4%DB%8C-90-%D8%AF%D8%B1%D8%AC%D9%87-%D8%AF%D8%A7%D8%AE%D9%84%DB%8C-%D8%A8%D9%87-%D9%87%D9%85%D8%B1%D8%A7%D9%87-%D9%BE%DB%8C%DA%86-%D9%85%D8%BA%D8%B2",
        "indirect": false
      },
      {
        "name": "مهره چکشی M5 شیار ۶",
        "qty": 16,
        "price": 15000,
        "unit": "عدد",
        "shop": "پارتینه",
        "href": "https://partineh.com/product/%D9%85%D9%87%D8%B1%D9%87-%D8%AA%DB%8C-t-%DA%86%DA%A9%D8%B4%DB%8C-%D9%BE%D8%B1%D9%88%D9%81%DB%8C%D9%84-%D8%A7%D8%B3%D9%84%D8%A7%D8%AA-6mm-%D8%B3%D8%A7%DB%8C%D8%B2-m5-%D8%B3%D8%A7%D8%AE%D8%AA-%DA%86/",
        "indirect": false
      },
      {
        "name": "برش صفحه زیر کار و محافظ",
        "qty": 1,
        "price": null,
        "unit": "سفارش",
        "shop": "اسمارت‌فب",
        "href": "https://www.smartfab.io/manufacturing/non-metal-laser",
        "indirect": false
      }
    ]
  },
  {
    "group": "حرکت خطی",
    "lines": [
      {
        "name": "چرخ بلبرینگی V با قطر ۲۴ و سوراخ ۵ میلی‌متر",
        "qty": 12,
        "price": 450000,
        "unit": "عدد",
        "shop": "پارتینه",
        "href": "https://partineh.com/product/%DA%86%D8%B1%D8%AE-%D9%87%D8%B1%D8%B2%DA%AF%D8%B1%D8%AF-%D8%A8%D9%84%D8%A8%D8%B1%DB%8C%D9%86%DA%AF%DB%8C-v-%D8%B4%DA%A9%D9%84-%D8%B3%D8%A7%DB%8C%D8%B2-10-424-%D9%82%D8%B7%D8%B1-%D8%AF%D8%A7%D8%AE",
        "indirect": false
      },
      {
        "name": "اسپیسر خارج از مرکز ۸٫۵ میلی‌متری",
        "qty": 6,
        "price": 73000,
        "unit": "عدد",
        "shop": "پارتینه",
        "href": "https://partineh.com/product/%D8%A7%D8%B3%D9%BE%DB%8C%D8%B3%D8%B1-%D9%81%D9%84%D8%B2%DB%8C-%D8%AE%D8%A7%D8%B1%D8%AC-%D8%A7%D8%B2-%D9%85%D8%B1%DA%A9%D8%B2-%D9%85%D9%86%D8%A7%D8%B3%D8%A8-%D8%A8%D8%B1%D8%A7%DB%8C-%D8%AA%D9%86%D8%B8%DB%8C%D9%85-%D9%88-%D8%B1%DA%AF%D9%84%D8%A7%DA%98-%D9%85%DA%A9%D8%A7%D9%86%DB%8C%D8%B2%D9%85-%D9%87%D8%A7%DB%8C-%D8%AD%D8%B1%DA%A9%D8%AA-%D8%AE%D8%B7%DB%8C-%D9%82%D8%B7%D8%B1-%D8%AF%D8%A7%D8%AE%D9%84%DB%8C-5-%D9%85%DB%8C%D9%84%DB%8C%D9%85%D8%AA%D8%B1",
        "indirect": false
      },
      {
        "name": "برش سه صفحه واگن طبق نقشه",
        "qty": 3,
        "price": null,
        "unit": "صفحه",
        "shop": "اسمارت‌فب",
        "href": "https://www.smartfab.io/manufacturing/non-metal-laser",
        "indirect": false
      }
    ]
  },
  {
    "group": "موتور پله‌ای",
    "lines": [
      {
        "name": "موتور NEMA 17 مدل 42BYGH403",
        "qty": 2,
        "price": 2688000,
        "unit": "عدد",
        "shop": "پارتینه",
        "href": "https://partineh.com/product/%D8%A7%D8%B3%D8%AA%D9%BE%D8%B1-%D9%85%D9%88%D8%AA%D9%88%D8%B1-%D8%AF%D9%88-%D9%81%D8%A7%D8%B2-%D9%86%D9%85%D8%A7-17-%D9%85%D8%AF%D9%84-42BYGH403-%D8%A8%D8%A7-%DA%AF%D8%B4%D8%AA%D8%A7%D9%88%D8%B1-35kgcm",
        "indirect": false
      }
    ]
  },
  {
    "group": "انتقال حرکت",
    "lines": [
      {
        "name": "تسمه باز GT2 عرض ۶ میلی‌متر",
        "qty": 3,
        "price": 314000,
        "unit": "متر",
        "shop": "پارتینه",
        "href": "https://partineh.com/product/%D8%AA%D8%B3%D9%85%D9%87-%D8%AA%D8%A7%DB%8C%D9%85%DB%8C%D9%86%DA%AF-gt2-%D8%B9%D8%B1%D8%B6-6-%D9%85%DB%8C%D9%84%DB%8C%D9%85%D8%AA%D8%B1-%D8%A8%D8%A7%D8%B2-%D9%85%D8%AA%D8%B1%DB%8C-%D8%AF%D8%A7%D8%B1",
        "indirect": false
      },
      {
        "name": "پولی محرک GT2 با ۲۰ دندانه و شفت ۵",
        "qty": 2,
        "price": 236000,
        "unit": "عدد",
        "shop": "پارتینه",
        "href": "https://partineh.com/product/%D9%BE%D9%88%D9%84%DB%8C-%D8%AA%D8%A7%DB%8C%D9%85%DB%8C%D9%86%DA%AF-%D8%B3%D8%B1%DB%8C-gt2",
        "indirect": false
      },
      {
        "name": "هرزگرد GT2 با ۲۰ دندانه و شفت ۵",
        "qty": 2,
        "price": 320000,
        "unit": "عدد",
        "shop": "پارتینه",
        "href": "https://partineh.com/product/%D9%BE%D9%88%D9%84%DB%8C-%D9%87%D8%B1%D8%B2%DA%AF%D8%B1%D8%AF-%D8%B3%D8%B1%DB%8C-gt2",
        "indirect": false
      }
    ]
  },
  {
    "group": "کنترل و ارتباط",
    "lines": [
      {
        "name": "برد ESP32 DevKit V1 با درگاه Micro USB",
        "qty": 1,
        "price": 1220000,
        "unit": "عدد",
        "shop": "ECA",
        "href": "https://eshop.eca.ir/%D9%85%D8%A7%DA%98%D9%88%D9%84-%D9%87%D8%A7%DB%8C-esp-%D9%88-%D8%A7%DB%8C%D9%86%D8%AA%D8%B1%D9%86%D8%AA-%D8%A7%D8%B4%DB%8C%D8%A7/7255-%D8%A8%D8%B1%D8%AF-%D8%AA%D9%88%D8%B3%D8%B9%D9%87-esp32-%D8%AF%D8%A7%D8%B1%D8%A7%DB%8C-wifi-%D9%88-%D8%A8%D9%84%D9%88%D8%AA%D9%88%D8%AB-30-%D9%BE%D8%A7%DB%8C%D9%87.html",
        "indirect": false
      },
      {
        "name": "کابل داده Micro USB یک‌متری",
        "qty": 1,
        "price": 93700,
        "unit": "عدد",
        "shop": "ECA",
        "href": "https://eshop.eca.ir/%DA%A9%D8%A7%D8%A8%D9%84-%D8%B4%D8%A7%D8%B1%DA%98%D8%B1-%D9%88-%D9%85%D8%A8%D8%AF%D9%84-usb/8184-%DA%A9%D8%A7%D8%A8%D9%84-micro-usb-%D9%85%D8%B1%D8%BA%D9%88%D8%A8-1%D9%85%D8%AA%D8%B1%DB%8C.html",
        "indirect": false
      }
    ]
  },
  {
    "group": "درایور حرکت",
    "lines": [
      {
        "name": "درایور A4988 با هیت‌سینک",
        "qty": 2,
        "price": 245000,
        "unit": "عدد",
        "shop": "ECA",
        "href": "https://eshop.eca.ir/%D9%85%D8%A7%DA%98%D9%88%D9%84-%D8%AF%D8%B1%D8%A7%DB%8C%D9%88%D8%B1-%D9%85%D9%88%D8%AA%D9%88%D8%B1/2402-%D8%AF%D8%B1%D8%A7%DB%8C%D9%88%D8%B1-%D8%A7%D8%B3%D8%AA%D9%BE%D8%B1-%D9%85%D9%88%D8%AA%D9%88%D8%B1-a4988-reprap.html",
        "indirect": false
      },
      {
        "name": "برد واسط A4988 / DRV8825",
        "qty": 2,
        "price": 258300,
        "unit": "عدد",
        "shop": "دانش گستر",
        "href": "https://danesh-gostar.com/product/%D8%A8%D8%B1%D8%AF-%D8%AA%D9%88%D8%B3%D8%B9%D9%87-%D8%AF%D8%B1%D8%A7%DB%8C%D9%88%D8%B1-%D8%A7%D8%B3%D8%AA%D9%BE%D8%B1-%D9%85%D9%88%D8%AA%D9%88%D8%B1-8825-a4988/",
        "indirect": true
      }
    ]
  },
  {
    "group": "بالابر قلم",
    "lines": [
      {
        "name": "سرووی MG90S مدل ۹۰ درجه",
        "qty": 1,
        "price": 340000,
        "unit": "عدد",
        "shop": "ربوچیپ",
        "href": "https://robochip.ir/Product/RBC-12831/%D9%85%D9%88%D8%AA%D9%88%D8%B1-%D8%B3%D8%B1%D9%88%D9%88-mg90s-90-%D8%AF%D8%B1%D8%AC%D9%87/",
        "indirect": false
      },
      {
        "name": "چاپ نگهدارنده قلم و پایه سروو",
        "qty": 1,
        "price": null,
        "unit": "سفارش",
        "shop": "فرمینو",
        "href": "https://formino-3d.ir/calculator",
        "indirect": false
      }
    ]
  },
  {
    "group": "تغذیه",
    "lines": [
      {
        "name": "آداپتور محصور ۱۲ ولت ۵ آمپر",
        "qty": 1,
        "price": 1100000,
        "unit": "عدد",
        "shop": "ECA",
        "href": "https://eshop.eca.ir/%D8%A2%D8%AF%D8%A7%D9%BE%D8%AA%D9%88%D8%B1-%D9%87%D8%A7%DB%8C-%D8%B9%D9%85%D9%88%D9%85%DB%8C/19829-%D8%A2%D8%AF%D8%A7%D9%BE%D8%AA%D9%88%D8%B1-12-%D9%88%D9%84%D8%AA-5-%D8%A2%D9%85%D9%BE%D8%B1-%D8%A8%DB%8C%D9%86-%D8%B1%D8%A7%D9%87%DB%8C-12v-5a-%D9%85%D8%B1%D8%BA%D9%88%D8%A8-%D9%85%DB%8C%DA%A9%D8%B3.html",
        "indirect": true
      },
      {
        "name": "مبدل کاهنده LM2596 برای خط ۵ ولت",
        "qty": 1,
        "price": 159831,
        "unit": "عدد",
        "shop": "ایده الکترونیک",
        "href": "https://shop.ideaelec.com/product/lm2596-dc-dc-module/",
        "indirect": false
      }
    ]
  },
  {
    "group": "حسگر و سیم‌کشی",
    "lines": [
      {
        "name": "کلید حدی Mech Endstop v1.4",
        "qty": 2,
        "price": 255000,
        "unit": "عدد",
        "shop": "کافه ربات",
        "href": "https://thecaferobot.com/store/mech-endstop-v1-2",
        "indirect": false
      },
      {
        "name": "جامپر ماده به ماده ۲۰ سانتی‌متری",
        "qty": 1,
        "price": 245000,
        "unit": "بسته ۴۰ رشته",
        "shop": "ECA",
        "href": "https://eshop.eca.ir/%D8%AC%D8%A7%D9%85%D9%BE%D8%B1-%D9%88-%D8%B3%DB%8C%D9%85-%D8%AC%D8%A7%D9%85%D9%BE%D8%B1/2169-%D8%B3%DB%8C%D9%85-%D8%AC%D8%A7%D9%85%D9%BE%D8%B1-%D9%85%D8%A7%D8%AF%D9%87-%D8%A8%D9%87-%D9%85%D8%A7%D8%AF%D9%87-20cm-%D9%81%D9%84%D8%AA-40-%D8%B1%D8%B4%D8%AA%D9%87.html",
        "indirect": false
      },
      {
        "name": "کابل موتور ۶ به ۴ پین در صورت تطابق سوکت",
        "qty": 2,
        "price": 188000,
        "unit": "عدد",
        "shop": "ECA",
        "href": "https://eshop.eca.ir/%D8%A7%D8%B3%D8%AA%D9%BE-%D9%85%D9%88%D8%AA%D9%88%D8%B1/17218-%D8%B3%DB%8C%D9%85-%D8%AA%D8%A8%D8%AF%DB%8C%D9%84-6-%D8%A8%D9%87-4-%D9%BE%DB%8C%D9%86-%D8%A7%D8%B3%D8%AA%D9%BE-%D9%85%D9%88%D8%AA%D9%88%D8%B1-%DB%8C%DA%A9-%D9%85%D8%AA%D8%B1%DB%8C.html",
        "indirect": false
      }
    ]
  },
  {
    "group": "توقف و حفاظت",
    "lines": [
      {
        "name": "شستی فرمان توقف قفل‌شو XB2-BS542",
        "qty": 1,
        "price": 204000,
        "unit": "عدد",
        "shop": "دیجیتال فارمز",
        "href": "https://digital-farms.com/product/%D9%82%D8%A7%D8%B1%DA%86%DB%8C-%D9%82%D9%81%D9%84-%D8%B4%D9%88-xb2-bs542/",
        "indirect": true
      },
      {
        "name": "جافیوزی بین‌راهی ۵×۲۰",
        "qty": 1,
        "price": 27750,
        "unit": "عدد",
        "shop": "ECA",
        "href": "https://eshop.eca.ir/%D8%AC%D8%A7-%D9%81%DB%8C%D9%88%D8%B2%DB%8C-/21870-%D8%AC%D8%A7%D9%81%DB%8C%D9%88%D8%B2-%D8%A8%DB%8C%D9%86-%D8%B1%D8%A7%D9%87%DB%8C-%DA%A9%D9%88%DA%86%DA%A9-5x20.html",
        "indirect": false
      },
      {
        "name": "فیوز ۵ آمپر ۵×۲۰ پیشنهادی",
        "qty": 1,
        "price": 4594,
        "unit": "عدد",
        "shop": "ECA",
        "href": "https://eshop.eca.ir/%D9%81%DB%8C%D9%88%D8%B2-%D8%B4%DB%8C%D8%B4%D9%87-%D8%A7%DB%8C/1202-%D9%81%DB%8C%D9%88%D8%B2-%D8%B4%DB%8C%D8%B4%D9%87-%D8%A7%DB%8C-5a-250v-%D8%B3%D8%A7%DB%8C%D8%B2-5x20.html",
        "indirect": false
      }
    ]
  },
  {
    "group": "ساخت سفارشی",
    "lines": [
      {
        "name": "چاپ پایه موتور، کشنده و بست تسمه",
        "qty": 1,
        "price": null,
        "unit": "سفارش",
        "shop": "فرمینو",
        "href": "https://formino-3d.ir/calculator",
        "indirect": false
      }
    ]
  }
];
const format = (n: number) => new Intl.NumberFormat('fa-IR').format(n);
const parts = groups.flatMap(group => group.lines);
const priced = parts.filter(part => part.price !== null);
const subtotal = priced.reduce((value, part) => value + part.qty * (part.price ?? 0), 0);
const custom = [2_000_000, 5_000_000];
const budget = custom.map(extra => Math.ceil((subtotal + extra) * 1.2 / 100000) / 10);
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
export default function ProjectRealityPage() {
 return <main className={s.root+' '+r.root} dir="rtl" lang="fa">
  <header className={s.header}><div className={s.headerInner}>
   <Link href="/" className={s.brand} aria-label="صفحه اصلی AIS"><img src="/logo.svg" width={32} height={32} alt=""/><span>AIS</span></Link>
   <nav className={s.nav} aria-label="ناوبری پروژه"><Link href="/physical-ai#project-reality">آزمایشگاه Physical AI</Link><a href="#design">طراحی</a><a href="#roadmap">نقشه راه</a><a href="#bom">خرید قطعات</a><a href="#campaign">کمپین</a></nav>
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
    <div className={s.actions}><a className={s.primary} href="#roadmap">نقشه راه توسعه ↓</a><a className={r.outline} href="#bom">لینک خرید و قیمت</a></div>
    <p className={s.small}>وضعیت: طراحی مفهومی؛ ساخت و آزمون هنوز انجام نشده است.</p>
   </div><figure className={r.heroImage}><img src="/images/project-reality-robot.webp" alt="رندر مفهومی ربات نویسنده با محورهای کارتزین و قلم واقعی" width={1672} height={941} fetchPriority="high"/><figcaption>رندر مفهومی؛ نه نقشه مهندسی یا محصول ساخته‌شده.</figcaption></figure></div>
   <div className={r.metrics}><div><span>نسخه پیشنهادی</span><strong dir="ltr">MVP · A3</strong></div><div><span>زمان تا نمونه آزمایشی</span><strong>۴ هفته</strong></div><div><span>بودجه ساخت با ذخیره ریسک</span><strong>{format(budget[0])} تا {format(budget[1])} میلیون تومان</strong></div></div>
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
   <div className={s.sectionHead}><h2>خرید قطعات و هزینه ساخت</h2><p>برای یک ربات رومیزی سایز <bdi dir="ltr">A3</bdi> با سه واگن چرخ‌دار. قیمت‌ها به تومان و مربوط به بررسی ۱۸ دسامبر ۲۰۲۶ هستند. پیش از سفارش، قیمت و موجودی را در فروشگاه بررسی کنید.</p></div>
   <div className={r.budget}>
    <div><span>جمع {format(priced.length)} قلم قیمت‌دار</span><strong>{format(subtotal)}</strong><small>تومان، بدون ارسال</small></div>
    <div><span>ساخت سفارشی و متعلقات</span><strong>{format(custom[0])} تا {format(custom[1])}</strong><small>تومان، برآورد اولیه</small></div>
    <div className={r.total}><span>بودجه پیشنهادی با ۲۰٪ ذخیره</span><strong>{format(budget[0])} تا {format(budget[1])} میلیون</strong><small>تومان، گرد شده به بالا</small></div>
   </div>
   <p className={r.legend}>برای دیدن محصول، نام فروشگاه را انتخاب کنید. «نیازمند تأیید» یعنی قیمت از نتیجه جست‌وجو آمده و مشاهده مستقیم صفحه ممکن نشد. این مبالغ در جمع لحاظ شده‌اند.</p>
   <div className={r.bomWrap}><table className={r.bom}>
    <thead><tr><th>قطعه و تعداد</th><th>قیمت واحد (تومان)</th><th>جمع (تومان)</th><th>فروشگاه</th></tr></thead>
    {groups.map(({group,lines})=><tbody key={group}>
     {lines.map(({name,qty,unit,price,shop,href,indirect},index)=><tr key={name}>
      <th scope="row">{index===0 && <small className={r.group}>{group}</small>}<BidiRuns>{name}</BidiRuns><small className={r.quantity}>{format(qty)} {unit}</small></th>
      <td data-label="قیمت واحد">{price===null?'استعلام':format(price)}{indirect && <small className={r.check}>نیازمند تأیید</small>}</td>
      <td data-label="جمع">{price===null?'طبق نقشه':format(price*qty)}</td>
      <td data-label={price===null?'سفارش':'خرید'}><a href={href} target="_blank" rel="noopener noreferrer" aria-label={shop+'، '+name}><bdi>{shop}</bdi> ↗</a></td>
     </tr>)}
    </tbody>)}
    <tfoot><tr><th scope="row" colSpan={2}>جمع اقلام قیمت‌دار (تومان)</th><td colSpan={2}>{format(subtotal)}</td></tr></tfoot>
   </table></div>
   <div className={s.notice}><b>پیش از خرید</b><p>تعدادها پیشنهادی‌اند. طول برش، ابعاد صفحات، مهار تسمه و فاصله چرخ‌ها را با نقشه نهایی تطبیق دهید. سوکت موتور، جریان و خنک‌کاری درایور، ولتاژ حسگر و همراه بودن هیت‌سینک را از فروشنده بپرسید. شستی فقط برای فرمان توقف است. مدار قطع توان و انتخاب فیوز به تأیید فنی نیاز دارند.</p></div>
   <div className={r.costNotes}><div className={s.panel}><h3>نسخه بعدی: بازخورد تصویری</h3><p>دوربین USB، پایه و نورپردازی ساده: حدود ۱٫۵ تا ۳ میلیون تومان بودجه افزوده پیشنهادی، پیش از ذخیره ریسک. استفاده از لپ‌تاپ موجود؛ نیازمند استعلام جداگانه.</p></div><div className={s.panel}><h3>چه چیزهایی در بودجه نیست؟</h3><p>دستمزد مهندسی و توسعه نرم‌افزار، خرید کامپیوتر و ابزار کارگاه، حمل، هزینه کمپین و تولید انبوه. هزینه‌ها بر حسب تغییرات بازار و انتخاب قطعات تغییر می‌کنند.</p></div></div>
   <details className={r.references}><summary>مبنای محاسبه و موارد نیازمند استعلام</summary><p>قیمت‌های ریالی را بر ۱۰ تقسیم کرده‌ایم. جمع هر ردیف حاصل ضرب قیمت واحد در تعداد است. قیمت پروفیل و تسمه برای هر متر محاسبه شده است. قیمت‌های فروشگاهی به‌صورت خودکار تغییر نمی‌کنند.</p><p>برای چهار سفارش برش و چاپ، پیچ‌ها، اسپیسرهای ثابت، فنر، قلم، سیم قدرت، سوکت‌ها، مدار قطع و متعلقات نصب، در مجموع ۲ تا ۵ میلیون تومان به‌طور موقت کنار گذاشته‌ایم. قیمت نهایی به فایل طراحی، جنس، وزن و پیشنهاد سازنده بستگی دارد. ذخیره ۲۰ درصدی روی مجموع قطعات و این برآورد اعمال می‌شود.</p></details>
  </div></section>
  <section id="campaign" className={r.campaign}><div className={s.wrap}><div className={r.campaignGrid}><div><p className={r.campaignLabel}>از یک ربات تا گفت‌وگویی اجتماعی</p><h2>تعریف شما از واقعیت چیست؟</h2><p>هدف پروژه جایگزین‌کردن تلاش دانش‌آموز یا پنهان‌کردن تقلب نیست؛ هدف بازنگری در سنجش یادگیری است.</p></div><div className={r.campaignSteps}><div><BidiText as="strong">Physical AI</BidiText><p>نمایش نوشتن با قلم واقعی در محیط کنترل‌شده.</p></div><div><BidiText as="strong">Project Reality</BidiText><p>مقایسه نمونه‌های مجاز و گفت‌وگو با معلمان و دانشجویان درباره معیارهای یادگیری.</p></div><div><BidiText as="strong">LearnOpen</BidiText><p>معرفی مسیر آموزشی پیشنهادی مبتنی بر فهم مفهومی، تفکر انتقادی و تسلط واقعی.</p><bdi lang="en" dir="ltr">Learning for everyone.</bdi></div></div></div><div className={s.actions}><Link href="/physical-ai#participate" className={s.primary}>مشارکت در پژوهش</Link><Link href="/research" className={s.secondary}>برنامه‌های پژوهشی AIS</Link></div></div></section>
  <footer className={s.footer}><div className={s.wrap}><Link href="/" className={s.footerBrand}>AIS<span>Artificial Intelligence for Society</span></Link><Link href="/physical-ai">Physical AI Lab</Link><Link href="/docs">مستندات</Link></div></footer>
 </main>;
}
