(() => {
  'use strict';
  const dictionary = {
  "تنسور استودیو؛ طراحی و توسعه نرم‌افزارهای اختصاصی، محصولات هوشمند و راهکارهای مبتنی بر هوش مصنوعی.": "Tensor Studio: custom software, intelligent products, and AI-powered solutions.",
  "معرفی تنسور استودیو": "Tensor Studio introduction",
  "از ایده، تا یک سیستم زنده.": "From an idea to a living system.",
  "/ ورود به سایت ←": "/ Enter site →",
  "رفتن به محتوای اصلی": "Skip to main content",
  "ناوبری اصلی": "Main navigation",
  "خانه": "Home",
  "درباره ما": "About",
  "بنیان‌گذار": "Founder",
  "خدمات": "Services",
  "فرآیند همکاری": "Our process",
  "پروژه‌ها": "Projects",
  "ارتباط با ما": "Contact",
  "شروع همکاری": "Start a project",
  "باز کردن منو": "Toggle navigation",
  "استودیو مهندسی نرم‌افزار و هوش مصنوعی": "Software & AI engineering studio",
  "حوزه‌های تخصصی ↙": "Our expertise ↘",
  "شروع گفتگو ↙": "Start a conversation ↘",
  "مشهد": "Mashhad",
  "ساعت محلی مشهد": "Local time in Mashhad",
  "ایده، با منطق.": "Ideas, with logic.",
  "آینده، با مهندسی.": "Tomorrow, engineered.",
  "در": "At",
  "، ایده‌های پیچیده را به سیستم‌های روشن و قابل اتکا تبدیل می‌کنیم؛ از معماری نرم‌افزار تا هوش مصنوعی.": ", we turn complex ideas into clear, dependable systems, from software architecture to artificial intelligence.",
  "ساختار فضایی تنسور": "Spatial tensor structure",
  "لایه‌های متصل داده، منطق و هوش مصنوعی در یک معماری هندسی": "Connected layers of data, logic, and AI in a geometric architecture",
  "معماری ماژولار · از داده تا تجربه کاربری": "Modular architecture · from data to experience",
  "نمایش جریان هوشمند ↔": "Show intelligent flow ↔",
  "ساختاری برای رشد": "Built to grow",
  "بک‌اند مقیاس‌پذیر، رابط‌های روشن، توسعه پایدار.": "Scalable backends, clear interfaces, lasting development.",
  "از داده به تصمیم": "From data to decisions",
  "هوش مصنوعی کاربردی، در قلب محصول.": "Applied intelligence at the heart of your product.",
  "یادداشت بنیان‌گذار": "A note from the founder",
  "یک نگاه مهندسی، از ایده تا اجرا.": "An engineering perspective, from idea to delivery.",
  "من سروش هستم؛ بنیان‌گذار و مدیرعامل": "I'm Soroush, Founder & CEO of",
  ". تمرکزم معماری سیستم، توسعه فول‌استک و ساخت محصولات هوشمند است.": ". I focus on system architecture, full-stack development, and intelligent products.",
  "بیشتر درباره بنیان‌گذار ↙": "Meet the founder ↘",
  "خراسان رضوی - مشهد": "Mashhad - Razavi Khorasan",
  "شنبه تا پنجشنبه": "Saturday to Thursday",
  "پیچیدگی در سیستم؛ سادگی در تجربه.": "Complexity in the system. Simplicity in the experience.",
  "مسیرهای مهندسی": "Engineering threads",
  "مسیرهای اصلی کار ما": "Our core engineering threads",
  "بک‌اند و معماری سیستم": "Backend & system architecture",
  "توسعه وب و موبایل": "Web & mobile development",
  "هوش مصنوعی و یادگیری ماشین": "AI & machine learning",
  "زیرساخت، استقرار و رشد": "Infrastructure, deployment & growth",
  "ابزارهایی برای ساخت بهتر": "Tools for building better",
  "فناوری زمانی ارزشمند است که": "Technology matters when it solves",
  "مسئله‌ای واقعی": "a real problem",
  "را حل کند.": ".",
  "Tensor Studio یک مجموعه مهندسی نرم‌افزار و هوش مصنوعی است که با تمرکز بر طراحی اصولی، توسعه مقیاس‌پذیر و حل مسئله، به کسب‌وکارها کمک می‌کند محصولات دیجیتال بهتری بسازند.": "Tensor Studio is a software and AI engineering studio. Through thoughtful design, scalable development, and problem-solving, we help businesses build better digital products.",
  "رویکرد ما صرفاً نوشتن کد نیست. پیش از شروع توسعه، مسئله را بررسی می‌کنیم، معماری مناسب را طراحی می‌کنیم و سپس راهکاری می‌سازیم که در دنیای واقعی قابل استفاده، نگهداری و توسعه باشد.": "Our work starts before the code. We explore the problem, design the right architecture, and build solutions that are useful, maintainable, and ready to grow in the real world.",
  "مهندسی پیش از اجرا": "Engineering before execution",
  "تصمیم‌گیری فنی بر اساس نیاز واقعی محصول": "Technical decisions grounded in real product needs",
  "توسعه‌پذیری بلندمدت": "Long-term scalability",
  "ساخت زیرساختی که همراه کسب‌وکار رشد کند": "Infrastructure that grows with your business",
  "تمرکز بر کیفیت": "A focus on quality",
  "توجه به امنیت، عملکرد و نگهداری": "Attention to security, performance, and maintenance",
  "نگاه محصول‌محور": "A product mindset",
  "تبدیل ایده به تجربه‌ای کاربردی و قابل اعتماد": "Turning ideas into useful, dependable experiences",
  "مشاهده صفحه اختصاصی سروش، بنیان‌گذار Tensor Studio": "Visit Soroush's page, founder of Tensor Studio",
  "آشنایی بیشتر با بنیان‌گذار": "Meet the founder",
  "سروش؛ از": "Soroush: from",
  "ایده تا معماری": "idea to architecture",
  "محصول": "and product",
  "سروش، بنیان‌گذار و مدیرعامل Tensor Studio و TensorHub است. او به‌عنوان مهندس": "Soroush is the Founder & CEO of Tensor Studio and TensorHub. As a",
  "و": "and",
  "بر طراحی معماری سیستم، توسعه نرم‌افزارهای وب و موبایل و ساخت راهکارهای مبتنی بر هوش مصنوعی و یادگیری ماشین تمرکز دارد. هدف او ساخت محصولاتی است که در کنار تجربه کاربری مناسب، از نظر فنی قابل اتکا و توسعه‌پذیر باشند.": "engineer, he focuses on system architecture, web and mobile software, AI, and machine learning. His goal is to create products that combine a good user experience with reliable, extensible engineering.",
  "حوزه‌های تخصصی": "Areas of expertise",
  "رفتن به صفحه اختصاصی بنیان‌گذار Tensor Studio": "Visit the Tensor Studio founder's page",
  "از زیرساخت تا": "From infrastructure to",
  "هوشمندی.": "intelligence.",
  "خدمات ما در کنار یکدیگر قرار می‌گیرند تا محصولی یکپارچه، قابل اعتماد و متناسب با نیاز کسب‌وکار شما ساخته شود.": "Our services work together to create a cohesive, reliable product tailored to your business.",
  "توسعه نرم‌افزار اختصاصی": "Custom software development",
  "طراحی و توسعه وب‌اپلیکیشن‌ها، پنل‌های مدیریتی، سامانه‌های سازمانی و پلتفرم‌های اختصاصی بر اساس نیازهای واقعی کسب‌وکار.": "Web applications, dashboards, enterprise systems, and custom platforms designed around real business needs.",
  "بررسی پروژه": "Discuss your project",
  "توسعه سیستم‌های هوشمند، پردازش داده، مدل‌های پیش‌بینی، اتوماسیون فرآیندها و یکپارچه‌سازی قابلیت‌های AI در محصولات.": "Intelligent systems, data processing, predictive models, process automation, and AI integration for your products.",
  "طراحی API و زیرساخت Backend": "API design & backend infrastructure",
  "طراحی معماری Backend، توسعه REST API، مدیریت پایگاه داده، سیستم‌های احراز هویت و زیرساخت‌های قابل توسعه.": "Backend architecture, REST APIs, database management, authentication, and scalable infrastructure.",
  "توسعه اپلیکیشن و رابط کاربری": "App & interface development",
  "طراحی و پیاده‌سازی رابط‌های کاربری مدرن، داشبوردهای تعاملی و تجربه‌های دیجیتال سازگار با دستگاه‌های مختلف.": "Modern interfaces, interactive dashboards, and digital experiences that work across devices.",
  "DevOps و زیرساخت ابری": "DevOps & cloud infrastructure",
  "کانتینرسازی، استقرار خودکار، مدیریت سرورها، مانیتورینگ و بهینه‌سازی زیرساخت برای پایداری و عملکرد بهتر محصولات.": "Containerization, automated deployment, server management, monitoring, and infrastructure optimization for stable, performant products.",
  "مشاوره فنی و معماری سیستم": "Technical consulting & architecture",
  "تحلیل نیازمندی‌ها، انتخاب تکنولوژی، طراحی معماری نرم‌افزار و بررسی فنی برای تصمیم‌گیری بهتر در مسیر توسعه محصول.": "Requirements analysis, technology selection, software architecture, and technical reviews to guide product development decisions.",
  "یک مسیر شفاف، از": "A clear path, from",
  "ایده تا اجرا.": "idea to delivery.",
  "برای رسیدن به یک محصول موفق، هر مرحله باید هدف مشخصی داشته باشد. فرآیند همکاری ما بر اساس چهار گام اصلی شکل گرفته است.": "Every stage needs a clear purpose. Our collaboration follows four essential steps to build a successful product.",
  "شناخت و تحلیل": "Discovery & analysis",
  "بررسی ایده، شناخت نیازها، تعریف مسئله و مشخص‌کردن محدوده پروژه.": "Explore the idea, understand needs, define the problem, and agree on the scope.",
  "طراحی راهکار": "Solution design",
  "انتخاب تکنولوژی، طراحی معماری و تدوین نقشه راه توسعه.": "Choose the technology, design the architecture, and map out development.",
  "توسعه و ارزیابی": "Development & evaluation",
  "پیاده‌سازی مرحله‌ای، تست قابلیت‌ها و بررسی کیفیت محصول.": "Build iteratively, test features, and assess product quality.",
  "استقرار و پشتیبانی": "Deployment & support",
  "انتشار محصول، پایش عملکرد و آماده‌سازی برای توسعه آینده.": "Launch the product, monitor performance, and prepare for future growth.",
  "ابزار مناسب، برای": "The right tools for",
  "مسئله مناسب.": "the right problem.",
  "انتخاب تکنولوژی در Tensor Studio بر اساس نیاز پروژه، مقیاس مورد انتظار، هزینه نگهداری و کیفیت نهایی انجام می‌شود؛ نه صرفاً بر اساس ترندهای روز.": "At Tensor Studio, we choose technology based on project needs, expected scale, maintenance costs, and quality, rather than the latest trends.",
  "مهندسی در": "Engineering in",
  "عمل.": "practice.",
  "نمونه‌هایی از حوزه‌هایی که می‌توانیم در آن‌ها راهکارهای نرم‌افزاری و هوشمند طراحی و توسعه دهیم.": "Examples of the areas where we can design and build software and intelligent solutions.",
  "همکاری روی پروژه بعدی": "Build your next project with us",
  "پلتفرم‌های مدیریتی و سازمانی": "Business & management platforms",
  "طراحی و توسعه سامانه‌های تحت وب برای مدیریت فرآیندها، کاربران، اطلاعات و عملیات کسب‌وکار در یک محیط یکپارچه.": "Integrated web platforms for managing processes, users, data, and business operations.",
  "سیستم‌های هوشمند و تحلیل داده": "Intelligent systems & data analytics",
  "توسعه راهکارهای مبتنی بر یادگیری ماشین، پردازش اطلاعات و هوشمندسازی فرآیندهای تخصصی.": "Machine learning solutions, information processing, and automation for specialized workflows.",
  "یک ایده داری؟ بیایید": "Have an idea? Let's",
  "درست بسازیمش.": "build it right.",
  "درباره چالش یا ایده‌ات با ما صحبت کن. شاید شروع یک محصول ارزشمند همین‌جا باشد.": "Tell us about your challenge or idea. A valuable product could start here.",
  "درباره پروژه صحبت کنیم": "Let's discuss your project",
  "سوالات": "Frequently asked",
  "متداول.": "questions.",
  "اگر درباره نحوه همکاری، فرآیند توسعه یا خدمات ما سوالی داری، پاسخ بعضی از سوالات رایج را اینجا پیدا می‌کنی.": "Find answers to common questions about collaboration, our development process, and our services.",
  "Tensor Studio چه نوع پروژه‌هایی را انجام می‌دهد؟": "What kinds of projects does Tensor Studio take on?",
  "تمرکز ما بر توسعه نرم‌افزارهای اختصاصی، پلتفرم‌های تحت وب، سیستم‌های Backend، راهکارهای هوش مصنوعی و زیرساخت‌های نرم‌افزاری است. نوع پروژه پس از بررسی نیازمندی‌ها مشخص می‌شود.": "We focus on custom software, web platforms, backend systems, AI solutions, and software infrastructure. We define each project after reviewing its requirements.",
  "آیا امکان توسعه یک محصول از صفر وجود دارد؟": "Can you build a product from scratch?",
  "بله. می‌توانیم از مرحله تحلیل ایده و طراحی معماری شروع کنیم و مراحل طراحی، توسعه، تست و استقرار محصول را تا رسیدن به نسخه قابل استفاده پیش ببریم.": "Yes. We can start with idea analysis and architecture, then move through design, development, testing, and deployment to a usable release.",
  "هزینه و زمان اجرای پروژه چگونه تعیین می‌شود؟": "How are cost and timelines determined?",
  "هزینه و زمان به پیچیدگی پروژه، محدوده امکانات، تکنولوژی‌های مورد نیاز و سطح زیرساخت بستگی دارد. پس از بررسی اولیه، برآورد و پیشنهاد فنی ارائه می‌شود.": "Cost and timelines depend on complexity, scope, technology, and infrastructure needs. After an initial review, we provide an estimate and technical proposal.",
  "آیا پس از تحویل پروژه پشتیبانی ارائه می‌شود؟": "Do you provide support after delivery?",
  "بله. نوع و مدت پشتیبانی بر اساس توافق پروژه تعیین می‌شود. این خدمات می‌تواند شامل رفع اشکال، به‌روزرسانی، پایش عملکرد و توسعه قابلیت‌های جدید باشد.": "Yes. Support scope and duration are agreed for each project. This can include bug fixes, updates, performance monitoring, and new features.",
  "آیا امکان همکاری در بخشی از یک پروژه وجود دارد؟": "Can you collaborate on part of a project?",
  "بله. بسته به نیاز پروژه می‌توانیم در بخش مشخصی مانند Backend، طراحی API، هوش مصنوعی، معماری سیستم یا زیرساخت همکاری کنیم.": "Yes. Depending on your needs, we can contribute to a specific area such as backend development, API design, AI, system architecture, or infrastructure.",
  "چطور می‌توانم درخواست همکاری ثبت کنم؟": "How can I start a collaboration?",
  "برای شروع گفتگو می‌توانی مستقیماً از طریق ایمیل": "Start a conversation by emailing",
  "یا تلگرام": "or messaging us on Telegram at",
  "با ما در ارتباط باش. راه‌های تماس در بخش ارتباط با ما نیز قرار دارند.": ". You can also find these links in the contact section.",
  "بیایید درباره": "Let's talk about",
  "ایده‌ات": "your idea",
  "صحبت کنیم.": ".",
  "برای شروع یک همکاری تازه، مطرح‌کردن ایده یا بررسی یک چالش فنی، از راه‌های ارتباطی زیر مستقیماً با ما در تماس باش. خوشحال می‌شویم درباره مسیر مناسب پروژه‌ات گفتگو کنیم.": "Get in touch directly to explore a new collaboration, share an idea, or discuss a technical challenge. We'd be happy to help find the right path for your project.",
  "راه‌های ارتباطی": "Get in touch",
  "ارسال ایمیل به Tensor Studio": "Email Tensor Studio",
  "ایمیل": "Email",
  "ارتباط با Tensor Studio در تلگرام": "Contact Tensor Studio on Telegram",
  "تلگرام": "Telegram",
  "زمان پاسخ‌گویی": "Response schedule",
  "نشانی": "Location",
  "برای شروع گفتگو، ایمیل بزن یا از طریق تلگرام پیام بده.": "Start a conversation by email or Telegram.",
  "مهندسی نرم‌افزار و هوش مصنوعی برای ساخت محصولات دیجیتال هوشمند، مقیاس‌پذیر و قابل اعتماد.": "Software and AI engineering for intelligent, scalable, and dependable digital products.",
  "دسترسی سریع": "Quick links",
  "شروع گفتگو": "Start a conversation",
  "زمان پاسخ‌گویی: شنبه تا پنجشنبه": "Response schedule: Saturday to Thursday",
  "سوالات متداول": "Frequently asked questions",
  "Tensor Studio. تمامی حقوق محفوظ است.": "Tensor Studio. All rights reserved.",
  "بازگشت به بالا": "Back to top",
  "جریان هوشمند داده · تحلیل و یادگیری ماشین": "Intelligent data flow · analytics & machine learning"
};
  Object.assign(dictionary, window.TensorTranslations || {});
  const root = document.documentElement;
  function read(key, fallback, allowed) {
    try { const value = localStorage.getItem(key); return allowed.includes(value) ? value : fallback; }
    catch { return fallback; }
  }
  function save(key, value) { try { localStorage.setItem(key, value); } catch { /* Storage is optional. */ } }
  let language = read('tensor-language', 'fa', ['fa', 'en']);
  let theme = read('tensor-theme', 'dark', ['dark', 'light']);
  const records = new Map();
  const attributes = new Map();
  const normalize = value => value.replace(/\s+/g, ' ').trim();
  const translate = value => language === 'en' ? (dictionary[normalize(value)] ?? value) : value;

  function apply(scope = document) {
    const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (node.parentElement?.closest('script, style, [data-preferences]')) continue;
      if (!records.has(node) && dictionary[normalize(node.nodeValue)]) records.set(node, node.nodeValue);
    }
    scope.querySelectorAll('[aria-label], [title], [alt], meta[name="description"]').forEach(element => {
      if (attributes.has(element) || element.closest('[data-preferences]')) return;
      const values = {};
      for (const name of ['aria-label', 'title', 'alt', 'content']) {
        const value = element.getAttribute(name);
        if (value && dictionary[normalize(value)]) values[name] = value;
      }
      attributes.set(element, values);
    });
    for (const [text, original] of records) {
      if (text.isConnected) text.nodeValue = language === 'en' ? original.replace(original.trim(), translate(original)) : original;
    }
    for (const [element, values] of attributes) {
      for (const [name, original] of Object.entries(values)) element.setAttribute(name, translate(original));
    }
  }

  function sync() {
    root.setAttribute('data-theme', theme);
    root.lang = language;
    root.dir = language === 'fa' ? 'rtl' : 'ltr';
    document.querySelector('meta[name="theme-color"]').content = getComputedStyle(root).getPropertyValue('--bg').trim();
    document.querySelectorAll('[data-theme-toggle]').forEach(button => {
      button.hidden = false;
      button.textContent = theme === 'dark' ? '☾' : '☀';
      button.setAttribute('aria-pressed', String(theme === 'dark'));
      button.setAttribute('aria-label', language === 'fa' ? 'حالت تاریک' : 'Dark mode');
      button.title = language === 'fa' ? 'تغییر پوسته روشن / تاریک' : 'Switch light / dark theme';
    });
    document.querySelectorAll('[data-language-toggle]').forEach(button => {
      button.hidden = false;
      button.setAttribute('aria-label', language === 'fa' ? 'Switch to English' : 'تغییر زبان به فارسی');
      button.querySelectorAll('[data-language]').forEach(label => label.dataset.active = String(label.dataset.language === language));
    });
  }

  window.TensorUI = { apply, translate };
  sync();
  document.addEventListener('DOMContentLoaded', () => {
    apply(); sync();
    document.querySelectorAll('[data-theme-toggle]').forEach(button => button.addEventListener('click', () => {
      theme = theme === 'dark' ? 'light' : 'dark'; save('tensor-theme', theme); sync();
    }));
    document.querySelectorAll('[data-language-toggle]').forEach(button => button.addEventListener('click', () => {
      language = language === 'fa' ? 'en' : 'fa'; save('tensor-language', language); apply(); sync();
      document.dispatchEvent(new Event('languagechange'));
      requestAnimationFrame(() => window.dispatchEvent(new Event('resize')));
    }));
    document.fonts?.ready.then(() => window.dispatchEvent(new Event('resize')));
  });
})();
