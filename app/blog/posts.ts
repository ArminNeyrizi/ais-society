export type Language = 'fa' | 'en';
export const post = {
  slug: 'markov-chains',
  date: '2026-12-18',
  videoId: 'KZeIEiBrT_w',
  videoTitle: 'The Strange Math That Predicts (Almost) Anything',
  fa: {
    title: 'ریاضیِ پیش‌بینی: از زنجیره مارکوف تا هوش مصنوعی',
    summary: 'چگونه شمارش حروف یک اثر ادبی به ایده‌ای بنیادی در احتمال رسید؟ داستان مارکوف را بخوانید، ویدیو را ببینید و خودتان با احتمال‌ها آزمایش کنید.',
    category: 'ریاضیات و هوش مصنوعی',
    date: '۲۷ آذر ۱۴۰۵', reading: '۷ دقیقه مطالعه',
    intro: 'آیا برای پیش‌بینی آینده باید تمام گذشته را بدانیم؟ تصور کنید آب‌وهوای فردا به آب‌وهوای امروز وابسته است. همین فرض کوچک می‌تواند یک مدل احتمالاتی از دنیای متغیر بسازد.',
    sections: [
      { id: 'history', title: 'از یک اختلاف علمی تا یک کشف بزرگ', paragraphs: ['در آغاز قرن بیستم، آندری مارکوف و پاول نکراسوف درباره نقش استقلال رویدادها در نظریه احتمال اختلاف داشتند. مارکوف نشان داد که در شرایط مشخص، حتی رویدادهای وابسته نیز می‌توانند نظم آماری داشته باشند. قانون اعداد بزرگ به ما می‌گوید چرا میانگین‌های بلندمدت می‌توانند پایدار شوند؛ استقلال تنها یکی از مفروضات رایج برای اثبات چنین نتیجه‌ای است.', 'مارکوف در پژوهش سال ۱۹۱۳ خود، ۲۰ هزار حرف از رمان منظوم یوگنی آنگین اثر پوشکین را بررسی کرد. او به جای معنا، توالی حروف صدادار و بی‌صدا را شمرد و احتمال ظهور هر نوع حرف پس از نوع دیگر را مقایسه کرد. این نمونه ملموس، پیوند میان احتمال و ساختار متن را نشان داد.'] },
      { id: 'principle', title: 'زنجیره مارکوف دقیقاً چیست؟', paragraphs: ['در یک زنجیره مارکوف مرتبه اول، اگر حالت فعلی را بدانیم، دانستن حالت‌های پیشین اطلاعات اضافی برای توزیع احتمال حالت بعدی فراهم نمی‌کند. این فرض درباره مدل است، نه ادعایی درباره همه پدیده‌های واقعی.', 'برای یک مدل دوحالته آب‌وهوا، کافی است احتمال آفتابی بودن فردا به شرط آفتابی بودن امروز و احتمال بارانی بودن فردا به شرط بارانی بودن امروز را تعیین کنیم. بقیه احتمال‌ها از مکمل آن‌ها به دست می‌آیند. در مثال زیر اگر احتمال ماندن در آفتاب ۸۰٪ و در باران ۶۰٪ باشد، سهم بلندمدت آفتاب دو سوم خواهد بود؛ نه اینکه مسیر دقیق روزهای آینده قابل پیش‌بینی باشد.'] },
      { id: 'applications', title: 'سه کاربرد فراتر از کتاب‌های درسی', paragraphs: ['در PageRank، حرکت تصادفی فرضی میان صفحات وب به تعیین توزیع اهمیت آن‌ها کمک می‌کند. در روش‌های Monte Carlo مبتنی بر زنجیره مارکوف، نمونه‌گیری وابسته امکان تقریب توزیع‌های پیچیده را فراهم می‌کند.', 'در مدل‌های زبانی کلاسیک، مدل n-gram احتمال کلمه یا توکن بعدی را با توجه به زمینه کوتاه تخمین می‌زند. حاصل، الگویی ساده برای تولید متن است؛ اما مدل‌های زبانی مدرن مبتنی بر Transformer می‌توانند از زمینه بسیار طولانی‌تر استفاده کنند و صرفاً یک زنجیره دوحالته یا مدل مرتبه اول نیستند.'] },
      { id: 'research', title: 'چرا این موضوع برای AIS مهم است؟', paragraphs: ['از یادگیری تقویتی تا مدل‌سازی علمی و عامل‌های هوشمند، نمایش حالت، عدم قطعیت و تصمیم‌گیری در محیط‌های متغیر مفاهیم مشترکی هستند. یک مدل کوچک و قابل‌فهم، نقطه شروع خوبی برای آزمایش فرضیه‌ها و ارزیابی مدل‌های پیچیده‌تر است.', 'برای یک پروژه آموزشی، می‌توان مدل‌های ساده تولید متن فارسی را با داده مجاز ساخت، کیفیت پیش‌بینی را سنجید و اثر طول زمینه را مقایسه کرد. چنین آزمایش‌هایی به ایجاد شهود علمی کمک می‌کنند، بدون آنکه پیچیدگی مدل‌های بزرگ را پنهان کنند.'] },
    ],
  },
  en: {
    title: 'The mathematics of prediction: from Markov chains to AI',
    summary: 'How did counting letters in a novel inspire a foundational idea in probability? Explore Markov’s story, watch the video and experiment with a real stochastic model.',
    category: 'Mathematics & AI',
    date: 'December 18, 2026', reading: '7 min read',
    intro: 'Do we need to know the entire past to predict the future? Imagine tomorrow’s weather depends on today’s weather. This small assumption can become a probabilistic model of a changing world.',
    sections: [
      { id: 'history', title: 'From a scientific disagreement to a discovery', paragraphs: ['In the early twentieth century, Andrey Markov and Pavel Nekrasov disagreed about the role of independence in probability. Markov showed that under appropriate conditions, dependent events can display statistical regularity too. Laws of large numbers explain why long-run averages can stabilize; independence is one common assumption, not the only possible setting.', 'In a 1913 study, Markov examined 20,000 letters from Alexander Pushkin’s verse novel Eugene Onegin. Instead of studying meaning, he counted sequences of vowels and consonants to estimate conditional probabilities. This tangible example connected probability to the structure of text.'] },
      { id: 'principle', title: 'What exactly is a Markov chain?', paragraphs: ['In a first-order Markov chain, once the present state is known, earlier states add no information to the probability distribution of the next state. This is an assumption about a model, not a claim about every real-world phenomenon.', 'For a two-state weather model, specify the chances that a sunny day stays sunny and that a rainy day stays rainy. Their complements determine the remaining transition probabilities. With 80% sunny persistence and 60% rainy persistence, the long-run sunny share is two thirds; this does not predict the exact sequence of future days.'] },
      { id: 'applications', title: 'Three applications beyond textbooks', paragraphs: ['PageRank models a hypothetical random walk between web pages to help determine their relative importance. Markov chain Monte Carlo methods use dependent sampling to approximate complex probability distributions.', 'Classical n-gram language models predict the next word or token from a short preceding context. Modern Transformer language models draw on much longer contexts and are not simply first-order or two-state Markov chains.'] },
      { id: 'research', title: 'Why it matters to AIS', paragraphs: ['From reinforcement learning to scientific modeling and AI agents, state representation, uncertainty and decisions in changing environments are shared concepts. A small, interpretable model is a starting point for testing hypotheses and evaluating more complex systems.', 'An educational project could train simple Persian text predictors on permitted data, compare prediction quality and study the effect of context length. Such experiments build scientific intuition without hiding the complexity of large models.'] },
    ],
  },
} as const;

export const references = [
  { title: 'Veritasium — The Strange Math That Predicts (Almost) Anything', url: 'https://www.youtube.com/watch?v=KZeIEiBrT_w' },
  { title: 'A. A. Markov — An Example of Statistical Investigation of the Text Eugene Onegin (1913)', url: 'https://doi.org/10.1017/S0269889706001074' },
  { title: 'Stanford CS224W — PageRank', url: 'https://snap.stanford.edu/class/cs224w-2017/slides/handout-page_rank.pdf' },
  { title: 'Stanford — The Fundamental Theorem of Markov Chains and Stationary Distributions', url: 'https://web.stanford.edu/class/archive/cs/cs265/cs265.1264/Lectures/Lecture14/l14.pdf' },
  { title: 'Vaswani et al. — Attention Is All You Need', url: 'https://arxiv.org/abs/1706.03762' },
  { title: 'Wolfram MathWorld — Law of Large Numbers', url: 'https://mathworld.wolfram.com/LawofLargeNumbers.html' },
] as const;
