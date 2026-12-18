// Planning inputs, not committed capital, actual GPU inventory or achieved milestones.
export const USD_TO_TOMAN = 290_000;
export const GPU_RATE = 4.25;
export const phases = [
  {
    "id": "01",
    "title": "تأسیس و اعتبارسنجی",
    "label": "Foundation",
    "months": 3,
    "peak": "۲–۴",
    "hours": 1200,
    "fte": 6,
    "rate": 2000,
    "infra": 9000,
    "governance": 4000,
    "reserve": 5900,
    "team": "۱ راهبر فنی، ۲ پژوهشگر ML، ۱ مهندس داده، ۱ مهندس محصول، ۱ مسئول عملیات و ایمنی",
    "deliver": [
      "مخزن پژوهش و خطوط داده با منشأ و مجوز ثبت‌شده",
      "بنچمارک پایه ۱٬۰۰۰ نمونه‌ای فارسی، ریاضی و کدنویسی؛ مجموعه ارزیابی ایمنی مجزا",
      "پایلوت مدل آماده با AIS Core و پایپلاین تکرارپذیر"
    ],
    "gate": "بازبینی مستقل بنچمارک، بازتولید نتایج پایه و تأیید دسترسی قانونی به منابع پردازشی.",
    "funding": "Founder / Angel + sponsorship + community"
  },
  {
    "id": "02",
    "title": "آزمایشگاه و مدل تخصصی",
    "label": "Applied AI Lab",
    "months": 9,
    "peak": "۸–۱۶",
    "hours": 10000,
    "fte": 10,
    "rate": 2500,
    "infra": 32500,
    "governance": 15000,
    "reserve": 35000,
    "team": "۱ مدیر فنی، ۴ ML/Research، ۲ داده، ۲ پلتفرم و محصول، ۱ ارزیابی/عملیات",
    "deliver": [
      "مدل ۱ تا ۸ میلیارد پارامتری با وزن باز سازگار با مجوز، متناسب‌سازی‌شده برای فارسی و آموزش",
      "هدف ۱۰۰ هزار نمونه آموزشی دارای مجوز و ۱۰ هزار نمونه آزمون کنترل‌شده",
      "نسخه عمومی محدود، مستندات مدل و دو پایلوت کاربردی"
    ],
    "gate": "بهبود حداقل ۵ واحد درصد در آزمون از پیش تعریف‌شده یا کاهش حداقل ۲۰٪ هزینه با کیفیت هم‌سطح؛ عبور از ارزیابی ایمنی.",
    "funding": "Pre-Seed + corporate pilots"
  },
  {
    "id": "03",
    "title": "پژوهش استدلال",
    "label": "Reasoning Research",
    "months": 12,
    "peak": "۳۲–۶۴",
    "hours": 60000,
    "fte": 20,
    "rate": 4000,
    "infra": 100000,
    "governance": 65000,
    "reserve": 120000,
    "team": "۲ راهبر، ۸ پژوهشگر ML، ۴ داده، ۴ پلتفرم/محصول، ۲ ارزیابی و ایمنی",
    "deliver": [
      "تمرکز بر مدل‌های مجاز ۷ تا ۱۴ میلیارد پارامتری، استدلال ریاضی، کد و پاسخ مستند",
      "ساخت مجموعه هدف ۵۰۰ هزار مسئله و نمونه آموزشی با اعتبارسنجی؛ آزمون مستقل خارج از داده آموزشی",
      "API آزمایشی، سه پایلوت سازمانی و گزارش هزینه، کیفیت و تأخیر"
    ],
    "gate": "تکرارپذیری نتیجه و مقایسه مستقل با مدل‌های هم‌رده؛ شواهد استفاده و پذیرش ایمنی پیش از گسترش.",
    "funding": "Seed + enterprise pilots"
  },
  {
    "id": "04",
    "title": "مدل بنیادی مستقل",
    "label": "Foundation Model",
    "months": 12,
    "peak": "۱۲۸–۲۵۶",
    "hours": 400000,
    "fte": 40,
    "rate": 5500,
    "infra": 600000,
    "governance": 360000,
    "reserve": 700000,
    "team": "۳ راهبر، ۱۶ پژوهشگر، ۷ داده، ۸ زیرساخت، ۴ محصول، ۲ ایمنی",
    "deliver": [
      "آموزش آزمایشی مدل پایه ۳ تا ۷ میلیارد پارامتری از ابتدا، با هدف ۰٫۲ تا ۱ تریلیون توکن دارای مجوز",
      "توکنایزر، چارچوب ارزیابی، ردیابی منشأ داده، ثبت هزینه و گزارش پژوهشی",
      "آزمایش‌های کوچک‌تر برای انتخاب معماری و انتشار مسئولانه پس از بازبینی"
    ],
    "gate": "اثبات مزیت هزینه/کیفیت نسبت به گزینه‌های آماده، ممیزی حقوق داده و ارزیابی مستقل پیش از تخصیص فاز بعد.",
    "funding": "Series A + research partnerships"
  },
  {
    "id": "05",
    "title": "مقیاس‌پذیری پژوهش",
    "label": "Scaled Research",
    "months": 18,
    "peak": "۵۱۲–۱٬۰۲۴",
    "hours": 2000000,
    "fte": 80,
    "rate": 8000,
    "infra": 1800000,
    "governance": 1100000,
    "reserve": 2080000,
    "team": "۵ راهبر، ۳۰ پژوهشگر، ۱۵ داده، ۱۸ زیرساخت، ۶ محصول، ۶ ایمنی و حکمرانی",
    "deliver": [
      "پژوهش مدل‌ پایه ۱۴ تا ۳۲ میلیارد پارامتری با ۱ تا ۳ تریلیون توکن هدف در صورت توجیه علمی",
      "پژوهش چندوجهی، بهره‌وری محاسباتی و ابزارهای ارزیابی مستقل",
      "انتشار مقالات، گزارش‌های کنترل ریسک و نتایج قابل بازتولید"
    ],
    "gate": "توجیه علمی و تجاری افزایش ظرفیت، تست فشار، بررسی خطر و تأیید شورای علمی مستقل.",
    "funding": "Series B + strategic capital"
  },
  {
    "id": "06",
    "title": "پژوهش پیشرفته و AGI",
    "label": "Advanced AI Research",
    "months": 24,
    "peak": "۲٬۰۴۸–۴٬۰۹۶",
    "hours": 15000000,
    "fte": 180,
    "rate": 10000,
    "infra": 12000000,
    "governance": 6000000,
    "reserve": 15050000,
    "team": "۱۰ راهبر، ۶۵ پژوهشگر، ۳۰ داده، ۴۰ زیرساخت، ۱۵ محصول، ۲۰ ایمنی/حکمرانی",
    "deliver": [
      "آزمایشگاه پژوهشی در مقیاس بزرگ؛ مقایسه معماری‌ها و روش‌های بهبود بهره‌وری و تعمیم",
      "مطالعه قابلیت‌های پیشرفته، تعمیم خارج از توزیع، پایایی و ارزیابی‌های مستقل",
      "انتشار کنترل‌شده پژوهش و نتایج پس از تأیید تخصصی؛ بدون وعده ساخت AGI یا برابری با رهبران جهان"
    ],
    "gate": "تأیید مجدد علمی، مالی، حقوقی و ایمنی برای هر افزایش ظرفیت؛ توقف یا تعلیق در صورت نبود توجیه.",
    "funding": "Series C+ + lawful research consortium"
  }
].map(p => {
  const compute = p.hours * GPU_RATE;
  const payroll = p.fte * p.months * p.rate;
  const total = compute + payroll + p.infra + p.governance + p.reserve;
  return { ...p, compute, payroll, total };
});
export const totals = phases.reduce((t,p)=>({
  capital:t.capital+p.total, months:t.months+p.months, hours:t.hours+p.hours,
  compute:t.compute+p.compute,payroll:t.payroll+p.payroll,infra:t.infra+p.infra,
  governance:t.governance+p.governance,reserve:t.reserve+p.reserve
}),{capital:0,months:0,hours:0,compute:0,payroll:0,infra:0,governance:0,reserve:0});
export const fa = (v:number, digits=0) => new Intl.NumberFormat('fa-IR',{maximumFractionDigits:digits}).format(v);
export const usd = (n:number) => '$'+new Intl.NumberFormat('en-US',{maximumFractionDigits:2}).format(n);
export const shortUSD = (n:number) => n>=1e6 ? '$'+(n/1e6).toLocaleString('en-US',{maximumFractionDigits:2})+'M' : '$'+(n/1e3).toLocaleString('en-US',{maximumFractionDigits:1})+'K';
export const bnToman = (dollars:number) => fa(dollars*USD_TO_TOMAN/1e9,2)+' میلیارد تومان';
