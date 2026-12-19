/* Arabic / English switching.
   English lives in the HTML (good for search engines and no-JS visitors).
   Arabic lives here and is swapped in for every element with data-i18n="key".
   Attributes use data-i18n-attr="aria-label:key;placeholder:key". */
(function () {
  'use strict';

  // Strings that are only ever set from JavaScript, in both languages.
  const ui = {
    en: {
      themeToDark: 'Switch to dark mode',
      themeToLight: 'Switch to light mode',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
      pauseAnim: 'Pause animation',
      resumeAnim: 'Resume animation',
      copy: 'Copy',
      copied: 'Copied ✓',
      sending: 'Sending…',
      sent: 'Thank you — your message is on its way. I will reply by email.',
      sendErr: 'Something went wrong. Please email me directly instead.',
      enlarge: 'Enlarge image: ',
      stars: 'stars',
      langLabel: 'اقرأ الموقع بالعربية',
      langText: 'ع',
      title: 'Sara Aljaddou — Software Developer'
    },
    ar: {
      themeToDark: 'التبديل إلى الوضع الداكن',
      themeToLight: 'التبديل إلى الوضع الفاتح',
      menuOpen: 'فتح القائمة',
      menuClose: 'إغلاق القائمة',
      pauseAnim: 'إيقاف الحركة',
      resumeAnim: 'تشغيل الحركة',
      copy: 'نسخ',
      copied: 'تم النسخ ✓',
      sending: 'جارٍ الإرسال…',
      sent: 'شكرًا لك، وصلتني رسالتك وسأرد عليك عبر البريد.',
      sendErr: 'حدث خطأ ما، راسلني مباشرة عبر البريد الإلكتروني.',
      enlarge: 'تكبير الصورة: ',
      stars: 'نجوم',
      langLabel: 'Read in English',
      langText: 'EN',
      title: 'ساره الجدوع — مطوّرة برمجيات'
    }
  };

  const ar = {
    skip: 'انتقل إلى المحتوى',
    navLabel: 'القائمة الرئيسية',
    navProjects: 'المشاريع',
    navAbout: 'نبذة',
    navExperience: 'الخبرات',
    navSkills: 'المهارات',
    navCerts: 'الشهادات',
    navContact: 'تواصل',
    themeToDark: ui.ar.themeToDark,
    menuOpen: ui.ar.menuOpen,

    heroEyebrow: 'الرياض، السعودية · مطوّرة برمجيات',
    heroTag: 'أبني <strong>أنظمة ذكاء اصطناعي ثنائية اللغة</strong> تفهم السؤال بالعربية وتجد إجابته في مستند إنجليزي، إضافة إلى تطبيقات الجوال ولوحات المتابعة التي يستخدمها الناس للوصول إليها.',
    ctaProjects: 'استعرض المشاريع',
    ctaCv: 'تحميل السيرة الذاتية',
    ctaContact: 'تواصل معي',
    demoQuery: 'الاستعلام',
    demoCaption: 'إعادة عرض لاستعلام حقيقي في NEXA: السؤال العربي يضع سياسة الإجازات الإنجليزية في المرتبة الأولى، متقدمةً على المستند العربي الذي لا يجمعه بالسؤال سوى اللغة.',
    scrollCue: 'انتقل إلى المشاريع',

    projLabel: 'أعمال مختارة',
    projTitle: 'مشاريع بنيتها وقِستُ نتائجها',
    jumpLabel: 'انتقل إلى مشروع',
    idxNexa: 'بحث عربي–إنجليزي مع موافقة بشرية على الإجراءات الحساسة',
    idxNexaMeta: 'مشروع مستقل · Recall@1: من 0.38 إلى 0.92',
    idxPres: 'التحقق من الوجه والموقع لتسجيل حضور المتدربين',
    idxPresMeta: 'مشروع التخرج · Flutter · نسخة تجريبية مباشرة',
    idxPsauName: 'المساعد الطلابي لجامعة الأمير سطام',
    idxPsau: 'مساعد ثنائي اللغة للإجابة عن أنظمة الجامعة',
    idxPsauMeta: 'مساهمة في الاسترجاع · 80 مستندًا مصدريًا',
    idxIecName: 'منصة نادي الابتكار وريادة الأعمال',
    idxIec: 'تسجيل في الفعاليات وورش العمل، مصمم للجوال أولًا',
    idxIecMeta: 'قائدة تقنية · منصة قيد التشغيل',

    nexaBadge: '★ مميز · مشروع مستقل',
    nexaTitle: 'NEXA — وكيل عمليات مؤسسي ثنائي اللغة',
    nexaDesc: 'بنيت نظام بحث في السياسات بالعربية والإنجليزية وقيّمته، وطوّرت مسار موافقة للإجراءات الحساسة. رفعت إعادة الترتيب مقياس Recall@1 من 0.38 إلى 0.92 في التقييم أدناه. وتتحقق طبقة الأدوات من الهوية والصلاحيات قبل تنفيذ أي طلب.',
    kIn: 'المدخل',
    kProc: 'المعالجة',
    kOut: 'المخرج',
    nexaIn: 'سؤال بالعربية أو الإنجليزية، أو طلب لتغيير حالة مشروع',
    nexaProc: 'استرجاع دلالي متعدد اللغات مع إعادة ترتيب بنموذج cross-encoder، وطبقة أدوات محددة الأنواع مع فحص للأدوار وبوابة موافقة بشرية',
    nexaOut: 'إجابة موثقة بالمصدر عبر اللغتين، أو تغيير معتمد يُسجَّل مع أثره التدقيقي',
    nexaCaption: 'الاسترجاع عبر اللغات · 12 مستندًا و24 سؤالًا، والإجابة دائمًا بلغة غير لغة السؤال',
    thPipeline: 'المسار',
    hintHigher: 'الأعلى أفضل',
    thBias: 'الانحياز للغة نفسها <span class="hint">0.50 = محايد</span>',
    rowDense: 'استرجاع دلالي فقط',
    rowRerank: 'استرجاع دلالي + إعادة ترتيب',
    nexaNote: 'كان Recall@5 في الاسترجاع الدلالي وحده 0.92 أصلًا؛ أي أن المستند الصحيح كان يُعثر عليه لكنه لا يأتي أولًا. وإعادة الترتيب هي ما سدّ هذه الفجوة.',
    nexaShot: 'سؤال عربي يعيد مصدرًا إنجليزيًا',
    nexaStatus: 'الاسترجاع والمصادقة وطبقة الأدوات ومسار الموافقة مبنية ومقيسة ومغطاة بـ 71 اختبارًا. أما وكيل LangGraph الذي ينسّق الأدوات فمواصفاته جاهزة وتطويره جارٍ. جميع البيانات في المستودع اصطناعية.',
    stackLabel: 'التقنيات المستخدمة',
    lnkArch: 'قرارات المعمارية ↗',
    lnkEval: 'تقييم الاسترجاع ↗',

    presBadge: '★ مميز · مشروع التخرج',
    presTitle: 'PresenSee — نظام ذكي لتتبع الحضور',
    presDesc: 'يفتح المتدرب التطبيق وينظر إلى جواله، فيُتحقق من حضوره ويُسجَّل قبل أن يجلس، بلا كشوف توقيع ولا تحضير يدوي. يتأكد PresenSee من هوية الشخص ومكانه في اللحظة نفسها، ثم يحوّل ذلك إلى صورة حيّة يتصرف بناءً عليها المشرف: من حضر، ومن لديه عذر، ومن يحتاج متابعة.',
    presIn: 'وجه المتدرب + موقعه الجغرافي المباشر',
    presProc: 'تحقق من الوجه بنموذج MLFaceNet مع التحقق من الموقع، ومصادقة ومزامنة لحظية عبر Firebase',
    presOut: 'لوحة متابعة للمشرف بتحليلات لحظية وتقارير تلقائية',
    presApp: 'تطبيق المتدرب',
    prevScreens: 'الشاشات السابقة',
    nextScreens: 'الشاشات التالية',
    presDash: 'لوحة المشرف',
    lnkDemo: 'النسخة التجريبية ↗',

    psauBadge: 'مشروع جماعي · الاسترجاع',
    psauTitle: 'مساعد محادثة ثنائي اللغة — المساعد الطلابي لجامعة الأمير سطام',
    psauDesc: 'يسأل الطلاب الأسئلة نفسها كل فصل عن القبول والأنظمة والخطط الدراسية والمواعيد، وإجاباتها مدفونة في مستندات لا يقرؤها أحد. يجيب هذا المساعد عنها بالعربية أو الإنجليزية مستندًا إلى 80 مستندًا جامعيًا، لتكون كل إجابة مبنية على نظام فعلي. بنيناه فريقًا من أربعة، وعملتُ على جانب الاسترجاع.',
    psauIn: 'سؤال الطالب بالعربية أو الإنجليزية',
    psauProc: 'استرجاع هجين: بحث BM25 بالكلمات مدموج مع تمثيلات دلالية متعددة اللغات في FAISS عبر Reciprocal Rank Fusion',
    psauOut: 'إجابة موثقة بمصدرها، مولّدة بتعليمات صارمة تقصرها على السياق المسترجَع',
    psauF1: 'مقياس MRR للاسترجاع العربي، بعد توحيد صيغ الأسئلة وإضافة مسرد أكاديمي ثنائي اللغة',
    psauF2: 'Recall@3 في اللغتين؛ أي أن المصدر الصحيح يصل إلى النموذج دائمًا',
    psauF3: 'لإجابة موثقة، عبر Llama 3.3 70B على منصة Groq',
    psauShots: 'واجهة المحادثة المبنية بـ Streamlit',
    psauNote: 'كان الاسترجاع العربي هو الجزء الأصعب: مطابقة الطريقة التي يصوغ بها الطالب سؤاله مع الصياغة الرسمية في مستند النظام.',

    idxDataName: "هندسة بيانات التجارة الإلكترونية",
    idxData: "مسار للتحقق من جودة البيانات وتحليل المبيعات",
    idxDataMeta: "أكاديمية سدايا · 541,909 سجل",
    dataBadge: "أكاديمية سدايا · مشروع تدريبي",
    dataTitle: "مسار جودة بيانات مبيعات التجارة الإلكترونية وتحليلها",
    dataDesc: "بنيتُ مسار معالجة بيانات دفعية ضمن برنامج هندسة البيانات الحديثة لأنظمة الذكاء الاصطناعي في أكاديمية سدايا. استخدمت بيانات معاملات تجارية حقيقية وطبّقت أربع قواعد للتحقق من اكتمال البيانات وصحة الأسعار وعدم التكرار، وفصلت السجلات الموثوقة عن المرفوضة قبل التحليل.",
    dataIn: "مجموعة بيانات UCI Online Retail · 541,909 سجل معاملة خام",
    dataProc: "استيعاب البيانات عبر Apache Spark والتحقق من جودتها وتصنيفها إلى مقبولة ومرفوضة",
    dataOut: "بيانات موثوقة في Delta Lake، وسجلات معزولة مع أسباب الرفض، وتحليلات المبيعات",
    dataF1: "سجل معاملة خام تمت معالجته",
    dataF2: "سجل موثوق اجتاز فحوصات الجودة",
    dataF3: "سجل مرفوض تم عزله",
    dataNote: "اكتشف المسار 5,268 سجلًا مكررًا، وجهّز 392,692 سجل مبيعات إيجابية للتحليل حسب الدولة والمنتج والشهر.",
    dataArch: "معمارية مسار البيانات ↗",

    iecBadge: 'قائدة تقنية · قيد التشغيل',
    iecTitle: 'منصة نادي الابتكار وريادة الأعمال',
    iecPeriod: 'جامعة الملك سعود · 2025 – الآن',
    iecDesc: 'كانت فعاليات النادي وورشه متفرقة بين المنشورات ومجموعات المحادثة. قدتُ التطوير التقني للمنصة الرسمية التي جمعتها في مكان واحد، وبنيناها بـ Flutter Web بتصميم يبدأ من الجوال لأن معظم الطلاب يدخلون منه. المنصة تعمل الآن وتتيح التسجيل في الفعاليات والورش، وأخبار النادي، وموارد ريادة الأعمال.',
    iecIn: 'فعاليات النادي وورشه وموارد ريادة الأعمال',
    iecProc: 'تطبيق Flutter Web متجاوب، بنيته وقدته بصفتي القائدة التقنية',
    iecOut: 'منصة تعمل فعليًا على الجوال والجهاز اللوحي والكمبيوتر',
    iecDevices: 'المنصة نفسها على الجوال والكمبيوتر',
    lnkSite: 'زيارة الموقع ↗',

    aboutLabel: 'نبذة',
    aboutTitle: 'أبني أنظمة تجيبك باللغة التي سألت بها.',
    aboutP1: 'خريجة <strong>علوم حاسب (2026)</strong> من جامعة الأمير سطام بن عبدالعزيز. يقع عملي حيث يلتقي الاسترجاع ونماذج اللغة وقيود المنتجات الحقيقية، وخصوصًا الأنظمة العربية التي ما زالت أدواتها محدودة.',
    aboutP2: 'معظم ما أبنيه يأخذ شكل مسار: شيء يدخل، ويعالجه نموذج أو خدمة، ثم يخرج قرارًا أو إجابة أو لوحة متابعة يتصرف بناءً عليها أحد. لهذا عرضت المشاريع أعلاه بهذه الطريقة، لأنها بُنيت هكذا.',
    stat1: 'Recall@1 عبر اللغتين بعد إعادة الترتيب، ارتفاعًا من 0.38',
    stat2: 'Recall@3 بالعربية والإنجليزية في المساعد الطلابي',
    stat3: 'شهادات من NVIDIA وسدايا وAWS وغيرها',
    stat4num: 'الرابع',
    stat4: 'المركز في هاكاثون سطامثون 2026',

    expLabel: 'الخبرات والإنجازات',
    expTitle: 'محطاتي',
    exp1Role: 'تدريب تعاوني — مكتب إدارة المشاريع المؤسسي',
    exp1Org: 'تحكم',
    exp1Date: 'يونيو – أغسطس 2026',
    exp1Where: 'مكتب إدارة المشاريع المؤسسي (EPMO)، الرياض.',
    exp1a: 'أتمتة تقارير المشاريع الدورية باستخدام Python وPower Automate، بتجميع البيانات من عدة مصادر والتحقق منها، مما وفّر أربع ساعات من العمل اليدوي أسبوعيًا.',
    exp1b: 'بناء لوحة Power BI وصيانتها لمتابعة أداء المشاريع وجداولها الزمنية ومخرجاتها، لتحل محل دورة التقارير اليدوية بالكامل.',
    exp1c: 'دعم الفريق التقني في الأدوات الرقمية، والمشاركة في اجتماعات المتطلبات، وحل مشكلات التقارير.',
    exp2Role: 'هاكاثون سطامثون',
    exp2Medal: '🏆 المركز الرابع',
    exp2Desc: 'نافسنا فرقًا جامعية وحققنا المركز الرابع، ببناء نموذج أولي يعمل وعرضه تحت ضغط الوقت.',
    exp3Role: 'هاكاثون الابتكار الرقمي',
    exp3Org: 'مشاركة',
    exp3Desc: 'شاركت في تحدٍّ مكثف للابتكار، وتعاونّا على بناء نموذج أولي سريع من الفكرة حتى العرض.',

    skillsLabel: 'المهارات',
    skillsTitle: 'الأدوات التي أعمل بها',
    skillsRow1: 'اللغات والأدوات الأساسية',
    skillsRow2: 'أدوات الذكاء الاصطناعي والخوادم والبيانات',

    certLabel: 'الشهادات',
    certTitle: 'التطوير المهني',
    certFilter: 'تصفية الشهادات',
    fAll: 'الكل',
    fAi: 'الذكاء الاصطناعي',
    fGpu: 'الحوسبة بالمعالجات الرسومية',
    fEng: 'الهندسة',
    c1: 'أساسيات الحوسبة المسرَّعة باستخدام CUDA Python',
    c1m: 'شهادة كفاءة · سبتمبر 2026',
    c2: 'مدخل إلى الحوسبة المسرَّعة باستخدام CUDA C++ الحديثة',
    c2m: 'شهادة كفاءة · سبتمبر 2026',
    c3: 'فن ضغط النماذج اللغوية الكبيرة: التقليم والتقطير والتكميم',
    c3m: 'شهادة كفاءة · أكتوبر 2026',
    c4: 'مقدمة في نشر مسارات RAG للإنتاج على نطاق واسع',
    c4m: 'أكتوبر 2026',
    c5: 'هندسة البيانات الحديثة لأنظمة الذكاء الاصطناعي',
    c5m: 'شهادة إنجاز · أكتوبر 2026',
    c6: 'تصميم وتطوير البرمجيات الفضائية',
    c6m: 'أكاديمية الفضاء · أكتوبر 2026',
    c7: 'برنامج AWS AI Practitioner',
    c7m: 'الذكاء الاصطناعي التوليدي، وأساسيات تعلم الآلة، والذكاء الاصطناعي المسؤول · 2026',
    c8: 'برنامج تدريب Raspberry Pi',
    c8m: 'الأنظمة المدمجة والأتمتة · 2025',
    viewCert: 'عرض الشهادة ↗',
    issSpace: 'وكالة الفضاء السعودية',
    issAws: 'الأكاديمية الرقمية السعودية × AWS',
    issTuwaiq: 'أكاديمية طويق',

    contactLabel: 'تواصل',
    contactTitle: 'لنبنِ شيئًا معًا.',
    contactLead: 'منفتحة على فرص الذكاء الاصطناعي والبرمجيات، والتعاون، والمشكلات المثيرة للاهتمام، وخصوصًا ما يبدأ من اللغة العربية. البريد الإلكتروني أسرع طريقة للتواصل معي.',
    fName: 'اسمك',
    fEmail: 'بريدك الإلكتروني',
    fMsg: 'رسالتك',
    fSend: 'إرسال الرسالة',
    copy: ui.ar.copy,
    footer: '© 2026 ساره الجدوع. صُنع بعناية.',
    toTop: 'العودة للأعلى ↑',
    closePreview: 'إغلاق المعاينة'
  };

  const original = new Map(); // element -> English innerHTML
  let lang = document.documentElement.lang === 'ar' ? 'ar' : 'en';

  function apply(next) {
    lang = next === 'ar' ? 'ar' : 'en';
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-i18n]').forEach(el => {
      if (!original.has(el)) original.set(el, el.innerHTML);
      const key = el.dataset.i18n;
      el.innerHTML = lang === 'ar' && ar[key] != null ? ar[key] : original.get(el);
    });

    document.querySelectorAll('[data-i18n-attr]').forEach(el => {
      el.dataset.i18nAttr.split(';').forEach(pair => {
        const [attr, key] = pair.split(':').map(s => s.trim());
        if (!attr || !key) return;
        const id = attr;
        if (!el._i18nOrig) el._i18nOrig = {};
        if (!(id in el._i18nOrig)) el._i18nOrig[id] = el.getAttribute(attr);
        el.setAttribute(attr, lang === 'ar' && ar[key] != null ? ar[key] : el._i18nOrig[id]);
      });
    });

    document.title = ui[lang].title;
    const toggle = document.getElementById('langToggle');
    if (toggle) {
      toggle.textContent = ui[lang].langText;
      toggle.setAttribute('aria-label', ui[lang].langLabel);
      toggle.lang = lang === 'ar' ? 'en' : 'ar';
    }
    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
  }

  window.I18N = {
    get lang() { return lang; },
    t: key => (ui[lang] && ui[lang][key]) || ui.en[key] || key,
    set: apply
  };

  // Only swap text on load when the visitor already chose Arabic.
  if (lang === 'ar') apply('ar');
  else {
    const toggle = document.getElementById('langToggle');
    if (toggle) { toggle.textContent = ui.en.langText; toggle.setAttribute('aria-label', ui.en.langLabel); }
  }
})();
