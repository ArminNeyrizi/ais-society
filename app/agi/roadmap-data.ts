// All amounts in billion toman at constant Dec 2026 prices. Proposed, not committed.
// One-time deployment and recurring subscriptions are distinct billable deliverables.
export const BILLION = 1_000_000_000;
// Compatibility for the unchanged existing support widget: phase totals are now in billions of toman, not USD.
export const USD_TO_TOMAN = BILLION;
export const fa = (v:number, digits=0) => new Intl.NumberFormat('fa-IR',{maximumFractionDigits:digits}).format(v);
export const bn = (v:number, digits=2) => fa(v,digits)+' میلیارد تومان';
export const phases = [
  { id:'01', title:'تأسیس آزمایشگاه و اعتبارسنجی', label:'Foundation & Research Baseline', months:3, gpu:2, fte:4, payroll:0.97, hardware:0.90, compute:0, infra:0.13, reserve:0.50,
    team:'۱ راهبر پژوهش، ۲ پژوهشگر ML و ۱ مهندس زیرساخت؛ جذب رقابتی از شریف، تهران و سایر دانشگاه‌ها.',
    deliver:['اجرای مدل‌های وزن‌باز ۱ تا ۸ میلیارد پارامتری روی GPU محلی','بازسازی حداقل ۳ آزمایش علمی با ثبت داده، نسخه مدل و هزینه','ارزیابی پایه استدلال، تعمیم و ایمنی روی مسائل خارج از داده آموزشی'],
    gate:'بازتولید نتایج، تأیید روش ارزیابی و دسترسی قانونی به پردازش؛ تصمیم ادامه یا توقف در روز ۹۰.'},
  { id:'02', title:'سیستم هوشمند اختصاصی AIS', label:'AIS Intelligence v1', months:9, gpu:4, fte:6, payroll:4.21, hardware:0.90, compute:1, infra:0.69, reserve:0.70,
    team:'راهبر پژوهش، ۳ پژوهشگر ML/استدلال، ۱ مهندس داده و ۱ مهندس پلتفرم و ارزیابی.',
    deliver:['توسعه مدل بر پایه وزن‌های باز و آموزش کم‌هزینه با PEFT و TRL','پژوهش حافظه، استدلال و سازگاری؛ مدل آزمایشی و ارزیابی مستقل','هدف ۳ مشتری پولی سازمانی و نخستین اشتراک‌های LearnOpen؛ قرارداد و کیفیت قابل سنجش'],
    gate:'بهبود حداقل ۵ واحد درصد در آزمون از پیش ثبت‌شده یا کاهش ۲۰٪ هزینه در کیفیت مشابه؛ عبور از ارزیابی ایمنی و اثبات تقاضای واقعی.'},
  { id:'03', title:'نوآوری در معماری هوش', label:'Novel Intelligence Architecture', months:12, gpu:8, fte:10, payroll:11.52, hardware:1.80, compute:3.40, infra:1.30, reserve:1.98,
    team:'۲ راهبر/پژوهشگر ارشد، ۵ پژوهشگر ML، ۲ مهندس داده و زیرساخت، ۱ مسئول ارزیابی و ایمنی.',
    deliver:['آزمایش معماری‌های جایگزین روی مدل‌های کوچک؛ تعمیم و یادگیری مستمر','مقایسه کنترل‌شده روش‌ها با مدل‌های هم‌رده به ازای هزینه یکسان','حداقل یک نوآوری قابل بازتولید، مقاله یا گزارش فنی و محصولات درآمدزا'],
    gate:'بازتولید بیرونی، شواهد مزیت هزینه/کیفیت، درآمد تکرارشونده و تأیید ارزیابی ریسک.'},
  { id:'04', title:'پژوهش هوش عمومی', label:'General Intelligence Research', months:12, gpu:16, fte:15, payroll:19.44, hardware:3.60, compute:10, infra:3, reserve:3.96,
    team:'۲ راهبر، ۸ پژوهشگر، ۳ مهندس داده/زیرساخت و ۲ مسئول ارزیابی و ایمنی.',
    deliver:['یکپارچه‌سازی نتایج علمی در سیستم پژوهشی پیشرفته','آزمون تعمیم به محیط‌های تازه و مسائل چندحوزه‌ای، مقایسه با عملکرد انسانی','ارزیابی مستقل قابلیت‌ها، کنترل و توقف ایمن؛ انتشار مسئولانه نتایج'],
    gate:'هیچ افزایش مقیاسی بدون توجیه علمی، مالی، حقوقی و تأیید ایمنی مستقل انجام نشود. AGI به هیچ تاریخ یا مبلغی تضمین نمی‌شود.'},
].map(p=>({...p,total:p.payroll+p.hardware+p.compute+p.infra+p.reserve}));
export const totals = phases.reduce((a,p)=>({capital:a.capital+p.total,months:a.months+p.months,payroll:a.payroll+p.payroll,hardware:a.hardware+p.hardware,compute:a.compute+p.compute,infra:a.infra+p.infra,reserve:a.reserve+p.reserve}),{capital:0,months:0,payroll:0,hardware:0,compute:0,infra:0,reserve:0});
export const research = [phases[0].total+phases[1].total, phases[2].total, phases[3].total];
export const budgetKeys = [{key:'payroll',label:'نیروی انسانی',color:'#245dff'},{key:'hardware',label:'خرید سخت‌افزار',color:'#10284d'},{key:'compute',label:'اجاره GPU',color:'#5d92dd'},{key:'infra',label:'داده و زیرساخت',color:'#8ca6ff'},{key:'reserve',label:'ذخیره ریسک',color:'#d2def5'}] as const;
export type RevenueLine = {name:string; price:number; counts:readonly number[]; months:number; margin:number};
export const revenueLines:RevenueLine[] = [
  {name:'AIS Enterprise',price:80_000_000,counts:[3,12,30],months:12,margin:0.65},
  {name:'LearnOpen',price:250_000,counts:[800,3000,9000],months:12,margin:0.75},
  {name:'AIS Private AI',price:700_000_000,counts:[3,8,15],months:1,margin:0.50},
];
// Dedicated marketing/sales overhead (not included in variable fulfilment margins).
export const marketingBudget=[1.2,2.4,4.8] as const;
export const channelShares=[0.45,0.45,0.10] as const;
export const defaultForecast={sales:100,inflation:0,prices:100,delay:1,enterpriseChurn:1,learnerChurn:6} as const;
export function cohortPlan(average:number, churn:number, start:number, launch:number){
  // Paid active customers are the expected month-end, billed for the month.
  // Solve the constant number of new customers per selling month to hit the annual average.
  let existing=start, coeff=0, existingSum=0, coeffSum=0;
  for(let m=0;m<12;m++){
    existing*=1-churn;coeff=coeff*(1-churn)+(m>=launch?1:0);
    existingSum+=existing;coeffSum+=coeff;
  }
  const adds=Math.max(0,(average*12-existingSum)/coeffSum);
  let current=start;
  const active=Array.from({length:12},(_,m)=>{current=current*(1-churn)+(m>=launch?adds:0);return current});
  return {active,newMonthly:adds,newTotal:adds*(12-launch),end:current,average:active.reduce((a,x)=>a+x,0)/12,sellingMonths:12-launch};
}
export function forecast(sales=100,inflation=0,prices=100,delay=1,enterpriseChurn=1,learnerChurn=6){
  const monthsDelay=Math.min(3,Math.max(0,Math.round(delay)));
  let cumulative=0,operatingCumulative=0,peakGap=0,enterpriseStart=0,learnerStart=0;
  const receivables:number[]=Array(monthsDelay).fill(0);
  const monthly:{month:number;revenue:number;receipts:number;expenses:number;cash:number;cumulative:number}[]=[];
  const years=research.map((base,i)=>{
    const launch=i===0?3:0; // 90-day discovery, no paid sales until month four
    const scale=sales/100, priceScale=prices/100;
    const enterprise=cohortPlan(revenueLines[0].counts[i]*scale,enterpriseChurn/100,enterpriseStart,launch);
    const learner=cohortPlan(revenueLines[1].counts[i]*scale,learnerChurn/100,learnerStart,launch);
    enterpriseStart=enterprise.end;learnerStart=learner.end;
    const contracts=revenueLines[2].counts[i]*scale;
    const rd=base*Math.pow(1+inflation/100,i);
    const gtm=marketingBudget[i]*Math.pow(1+inflation/100,i);
    const line=revenueLines.map(p=>({name:p.name, revenue:0,margin:p.margin}));
    let commercial=0,receipts=0,cash=0,revenue=0;
    for(let m=0;m<12;m++){
      const values=[enterprise.active[m]*revenueLines[0].price/BILLION*priceScale,learner.active[m]*revenueLines[1].price/BILLION*priceScale,m>=launch?contracts/(12-launch)*revenueLines[2].price/BILLION*priceScale:0];
      values.forEach((v,j)=>line[j].revenue+=v);
      const booked=values.reduce((a,v)=>a+v,0);
      const variable=values.reduce((a,v,j)=>a+v*(1-revenueLines[j].margin),0);
      const b2b=values[0]+values[2];
      const collected=values[1]+(monthsDelay?receivables.shift()!:b2b);
      if(monthsDelay)receivables.push(b2b);
      const expenses=variable+(rd+gtm)/12;
      const netCash=collected-expenses;
      revenue+=booked;receipts+=collected;commercial+=variable;cash+=netCash;
      cumulative+=netCash;peakGap=Math.max(peakGap,-cumulative);
      monthly.push({month:i*12+m+1,revenue:booked,receipts:collected,expenses,cash:netCash,cumulative});
    }
    const expenses=rd+gtm+commercial,net=revenue-expenses;
    operatingCumulative+=net;
    return {year:i+1,line,revenue,commercial,gtm,rd,expenses,net,receipts,cash,cumulative,operatingCumulative,enterprise,learner,contracts,sellingMonths:12-launch};
  });
  const revenue=years.reduce((a,y)=>a+y.revenue,0),expenses=years.reduce((a,y)=>a+y.expenses,0);
  const receipts=years.reduce((a,y)=>a+y.receipts,0);
  const contribution=years.reduce((a,y)=>a+y.revenue-y.commercial,0);
  const fixedCosts=years.reduce((a,y)=>a+y.rd+y.gtm,0);
  // At the same mix and contribution margin; break-even sales factor is independent of current sales volume.
  const baseContribution=revenueLines.reduce((a,p)=>a+p.counts.reduce((x,n)=>x+n,0)*p.price*p.months/BILLION*p.margin*(prices/100),0);
  return {years,monthly,revenue,receipts,expenses,net:revenue-expenses,roi:expenses?(revenue-expenses)/expenses*100:0,peakGap,cumulative,receivables:revenue-receipts,contribution,fixedCosts,breakEvenSales:baseContribution?fixedCosts/baseContribution*100:Infinity};
}
export const funnelRates={enterprise:[0.12,0.60,0.45,0.60],learner:[0.12,0.50,0.12],private:0.25} as const;
export function funnel(target:number,rates:readonly number[]){
  // Expected volume at each stage, reverse-calculated from required paid acquisitions.
  let required=target;const values=[target];
  for(let i=rates.length-1;i>=0;i--){required/=Math.max(0.001,rates[i]);values.unshift(required)}
  return values;
}
export function unitEconomics(budget:number,newCustomers:number,price:number,margin:number,churn:number){
  const cac=newCustomers>0?budget*BILLION/newCustomers:null;
  const contribution=price*margin;
  const ltv=churn>0?contribution/churn:null;
  return {cac,contribution,ltv,payback:cac===null||contribution===0?null:cac/contribution,ltvCac:cac&&ltv?ltv/cac:null};
}
export function equityReturn(investment:number,equity:number,exitValue:number,dilution:number,years:number){
  const finalStake=equity*(1-dilution/100);
  const proceeds=exitValue*finalStake/100;
  const moic=proceeds/investment;
  return {finalStake,proceeds,profit:proceeds-investment,moic,roi:(moic-1)*100,annualized:(Math.pow(moic,1/years)-1)*100};
}
export const markets=[
  {name:'AIS Enterprise',tag:'اولویت تجاری · B2B SaaS',stage:'فاز ۱ و ۲',price:'۸۰ میلیون تومان / ماه',focus:'دستیار دانش و عملیات برای صنعت، EPC و ساختمان',detail:'جست‌وجوی مستندات فنی با استناد، کنترل نسخه و موعد مدارک، استخراج تعهدات و تولید پیش‌نویس گزارش با بازبینی انسانی. فروش اشتراک سازمانی؛ پایلوت ۳۰روزه پولی قبل از قرارداد سالانه.',proof:'ارزش را با کاهش زمان جست‌وجو، ساعات کار دستی، خطای مدارک و نرخ تمدید اندازه می‌گیریم.',competitors:[{name:'Microsoft 365 Copilot',url:'https://www.microsoft.com/en-us/copilot/pricing/enterprise',note:'اشتراک سازمانی و کنترل اطلاعات؛ مرجع مدل SaaS'},{name:'آیوند',url:'https://www.aivand.com/fa/services/chatbot',note:'راهکارهای AI سازمانی و اتصال به منابع داخلی'},{name:'رایاچت',url:'https://rayachat.net/pricing',note:'اشتراک و قیمت وابسته به مصرف'}]},
  {name:'LearnOpen',tag:'درآمد تکرارشونده · EdTech',stage:'فاز ۱ و ۲',price:'۲۵۰ هزار تومان / ماه',focus:'معلم خصوصی AI و یادگیری تعاملی فارسی',detail:'مسیر شخصی‌سازی‌شده، بانک سؤال، تصحیح مرحله‌ای، آزمون و بازخورد. پلن رایگان محدود، اشتراک دانشجو و امکان مجوز دانشگاهی پس از اعتبارسنجی.',proof:'قیمت باید با آزمون پرداخت واقعی، نرخ تبدیل و ماندگاری ماهانه اعتبارسنجی شود؛ سقف مصرف AI برای کنترل هزینه.',competitors:[{name:'Khanmigo',url:'https://support.khanacademy.org/hc/en-us/articles/25921448458893-What-features-are-available-in-the-Learner-Parent-and-Teacher-Khanmigo-subscription-plans',note:'معلم خصوصی AI اشتراکی؛ طرح فردی در آمریکا'},{name:'Brilliant',url:'https://brilliant.org/subscribe/',note:'یادگیری تعاملی و اشتراک Premium'},{name:'فرادرس',url:'https://faradars.org/',note:'مرجع داخلی آموزش آنلاین و فروش دسترسی آموزشی'}]},
  {name:'AIS Private AI',tag:'قرارداد سازمانی · Deployment',stage:'فاز ۲',price:'۷۰۰ میلیون تومان / استقرار',focus:'هوش مصنوعی اختصاصی در زیرساخت مشتری',detail:'استقرار مدل وزن‌باز سازگار با مجوز، اتصال دانش سازمان، کنترل دسترسی، ارزیابی، آموزش و تحویل. قالب‌های تکرارپذیر و پشتیبانی جداگانه؛ سخت‌افزار مشتری یا هزینه پردازشی در قرارداد مشخص می‌شود.',proof:'قرارداد مرحله‌ای با پیش‌پرداخت و معیار پذیرش؛ هزینه اجرا جدا از اشتراک و بدون شمارش دوباره.',competitors:[{name:'Cohere Private Deployment',url:'https://docs.cohere.com/docs/private-deployment-overview',note:'استقرار مدل در محیط کنترل‌شده سازمان'},{name:'آیوند',url:'https://www.aivand.com/fa/blog/enterprise-chatbot-cost-guide',note:'مدل قیمت‌گذاری راهکارهای اختصاصی در ایران'}]},
  {name:'AIS API & Compute',tag:'فرصت مشروط · Usage-based',stage:'پس از اثبات تقاضا',price:'اعتبار مصرف · قیمت پس از پایلوت',focus:'API مدل‌های باز و پردازش به‌ازای مصرف',detail:'فروش دسترسی مدل، Embedding، OCR یا پردازش دسته‌ای با سقف هزینه و قیمت بر اساس توکن/درخواست؛ بدون خرید زودهنگام GPU.',proof:'فقط پس از اثبات حاشیه مثبت به ازای هر درخواست، دسترسی قانونی به ظرفیت و پیش‌خرید مشتری وارد پیش‌بینی می‌شود.',competitors:[{name:'Together AI',url:'https://www.together.ai/pricing',note:'قیمت‌گذاری استنتاج به‌ازای توکن'},{name:'ابر فردوسی',url:'https://ferdowsi.cloud/fa/services/gpu',note:'اجاره GPU و منابع پردازشی در ایران'}]},
  {name:'AIS Coding & Workflow',tag:'فرصت مشروط · SaaS',stage:'پس از اثبات محصول پایه',price:'اشتراک تیمی / اعتبار اجرا',focus:'اتوماسیون کارهای نرم‌افزاری و گردش‌کارهای مجاز',detail:'تحلیل مستندات و issue، پیشنهاد تغییر، تست و بازبینی انسانی؛ تمرکز بر تیم‌های نرم‌افزاری با الزامات محرمانگی.',proof:'ارزش را با زمان حل مسئله همراه تست و رضایت تیم اندازه‌گیری می‌کنیم؛ دسترسی‌ها محدود و قابل بازبینی.',competitors:[{name:'OpenHands',url:'https://github.com/OpenHands/OpenHands',note:'چارچوب باز عامل‌های مهندسی نرم‌افزار'},{name:'GitHub Copilot',url:'https://github.com/features/copilot',note:'دستیار توسعه نرم‌افزار و اشتراک تیمی'}]},
  {name:'Physical AI',tag:'فرصت مشروط · Hardware',stage:'بعد از پایلوت فیزیکی',price:'فروش/اجاره + نگهداری',focus:'ربات‌های کوچک و ابزارهای اتوماسیون مهندسی',detail:'شروع با Project Reality: نمونه کم‌هزینه و یک مسئله واقعی قابل سنجش؛ سپس پیش‌فروش یا قرارداد پایلوت قبل از تولید.',proof:'فقط در صورت تأیید ایمنی، هزینه ساخت، کیفیت و سفارش واقعی؛ درآمد در پیش‌بینی پایه صفر است.',competitors:[{name:'Universal Robots',url:'https://www.universal-robots.com/applications/',note:'کاربردهای اتوماسیون صنعتی و ربات‌های همکار'},{name:'Project Reality (AIS)',url:'/project-reality',note:'مسیر داخلی نمونه‌سازی'}]},
];
export const stack=[['مدل‌های پایه','Qwen · DeepSeek · OLMo'],['آموزش و داده','PyTorch · Hugging Face · PEFT · TRL · Axolotl'],['آموزش توزیع‌شده','FSDP · DeepSpeed · verl · OpenRLHF'],['استنتاج','vLLM · SGLang'],['عامل و حافظه','LangGraph · OpenHands · PostgreSQL · Qdrant'],['آزمایش و ارزیابی','MLflow · DVC · lm-evaluation-harness']];
export const benchmarks=[['تعمیم و سازگاری','ARC-AGI-2/3؛ محیط‌های دیده‌نشده'],['استدلال','GPQA و مسائل جدید ریاضی'],['کدنویسی','SWE-bench و تست مستقل'],['یادگیری مستمر','حفظ توانمندی‌های قبلی و یادگیری مهارت تازه'],['بهره‌وری','کیفیت به ازای GPU-hour و هزینه'],['ایمنی','کنترل دسترسی، توقف، ارزیابی مستقل']];
export const sources=[
  ['IranTalent | حقوق کارشناس علوم داده و AI، ۱۴۰۵','https://salary.irantalent.com/salary-report/data-science-ai-expert-salary/'],
  ['IranTalent | حقوق مدیر علوم داده و AI، ۱۴۰۵','https://salary.irantalent.com/salary-report/data-science-ai-manager-salary/'],
  ['قیمت نمونه GPU ابری به تومان (هلرا)','https://helra.ir/pricing'],
  ['ابر فردوسی | سرور GPU','https://ferdowsi.cloud/fa/services/gpu'],
  ['قیمت RTX 5090 در بازار ایران','https://kiyandaria.com/cat/gigabyte-graphics-card'],
  ['نمونه قیمت RTX 3090 استوک؛ نیازمند استعلام','https://telemetr.io/fa/channels/1770253325-testobazi/posts?cursor=IIwB'],
  ['Ai2 | OLMo؛ مدل، داده و کد باز','https://allenai.org/olmo2'],
  ['DeepSeek-V3 Technical Report','https://arxiv.org/abs/2412.19437'],
  ['ARC-AGI-3 benchmark','https://arcprize.org/arc-agi/3'],
  ['مجوز و وزن‌های DeepSeek-R1','https://github.com/deepseek-ai/DeepSeek-R1'],
  ['فرابورس | مرجع بررسی تأمین مالی جمعی','https://www.ifb.ir/'],
  ['BIS | الزامات کنترل صادرات ایران','https://media.bis.gov/licensing/country-guidance/iran-export-controls']
];
