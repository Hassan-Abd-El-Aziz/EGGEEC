(function() {
  'use strict';

  const html = document.documentElement;
  const savedLang = localStorage.getItem('eggeec-lang') || 'ar';
  let currentLang = savedLang;

  const translations = {
    'الرئيسية': 'Home',
    'من نحن': 'About Us',
    'خدماتنا': 'Services',
    'منتجاتنا': 'Products',
    'مشاريعنا': 'Projects',
    'الوظائف': 'Careers',
    'المدونة': 'Blog',
    'الأسئلة الشائعة': 'FAQ',
    'تواصل معنا': 'Contact Us',
    'عرض سعر': 'Get Quote',
    'اقرأ المزيد': 'Read More',
    'اكتشف المزيد': 'Discover More',
    'العودة للرئيسية': 'Back to Home',
    'الكل': 'All',
    'تركيب': 'Installation',
    'صيانة': 'Maintenance',
    'ضمان': 'Warranty',
    'أسعار': 'Pricing',
    'بحث': 'Search',
    'إرسال': 'Send',
    'الاسم': 'Name',
    'البريد الإلكتروني': 'Email',
    'الهاتف': 'Phone',
    'الرسالة': 'Message',
    'الموضوع': 'Subject',
    'إرسال الطلب': 'Submit Request',
    'تحميل': 'Download',
    'المزيد': 'More',
    'السابق': 'Previous',
    'التالي': 'Next',
    'شارع التحرير، القاهرة، مصر': 'Tahrir Street, Cairo, Egypt',
    'السبت - الخميس: 9ص - 6م': 'Sat - Thu: 9 AM - 6 PM',
    'جاهز لاختيار المصعد الأمثل؟': 'Ready to Choose the Perfect Elevator?',
    'تواصل معنا واحصل على استشارة مجانية': 'Contact us for a free consultation',
    'اطلب عرض سعر مجاني': 'Get a Free Quote',
    'جاهز لرفع مستوى منشأتك؟': 'Ready to Elevate Your Facility?',
    'احصل على استشارة مجانية وعرض سعر مخصص': 'Get a free consultation and custom quote',
    'لم تجد إجابة؟': 'Did not find an answer?',
    'كيف يمكنني الحصول على عرض سعر؟': 'How can I get a quote?',
    'يمكنك ملء نموذج عرض السعر على موقعنا أو الاتصال بنا مباشرة': 'You can fill out the quote form on our site or contact us directly',
    'ما هي المعايير الأمنية المتبعة؟': 'What safety standards are followed?',
    'نلتزم بمعايير السلامة المصرية والدولية ISO 9001 و CE': 'We comply with Egyptian and international safety standards ISO 9001 and CE',
    'هل تقدمون خدمة الطوارئ؟': 'Do you provide emergency service?',
    'نعم، فريق طوارئ متاح على مدار الساعة (24/7)': 'Yes, an emergency team is available 24/7',
    'هل المصاعد آمنة لكبار السن والأطفال؟': 'Are elevators safe for elderly and children?',
    'جميع مصاعدنا مجهزة بأنظمة أمان متطورة': 'All our elevators are equipped with advanced safety systems',
    'كيف أختار المصعد المناسب لمنزلي؟': 'How do I choose the right elevator for my home?',
    'نقوم بزيارة الموقع وتقييم الاحتياجات ثم نوصي بالحل الأمثل': 'We visit the site and assess needs, then recommend the ideal solution',
    'هل يمكن تحديث مصاعد قديمة؟': 'Can old elevators be upgraded?',
    'نعم، نقدم خدمات تحديث وتجديد شاملة للمصاعد القديمة': 'Yes, we provide comprehensive upgrade and renovation services',
    'ما هي تكلفة الصيانة السنوية؟': 'What is the annual maintenance cost?',
    'تبدأ من 3,000 جنيه مصري سنوياً للمصاعد السكنية': 'Starting from 3,000 EGP per year for residential elevators',
    'هل تقدمون خدمة الصيانة بعد البيع؟': 'Do you provide after-sales maintenance?',
    'ما هي فترة الضمان؟': 'What is the warranty period?',
    'كم تستغرق عملية التركيب؟': 'How long does installation take?',
    'تختلف المدة حسب نوع المصعد وعدد الطوابق، لكن عادة ما تستغرق من 4 إلى 8 أسابيع': 'Duration varies by elevator type and floors, usually 4 to 8 weeks',
    'ما هي أنواع المصاعد المتوفرة لديكم؟': 'What types of elevators do you provide?',
    'نوفر جميع أنواع المصاعد: مصاعد الركاب، البانورامية، الطبية/المستشفيات، المنزلية/الفلل، البضائع، والسيارات، بالإضافة إلى السلالم الكهربائية المتحركة': 'We provide all types: passenger, panorama, medical/hospital, home/villa, freight, cars, plus moving walkways',
    'كم تكلفة تركيب مصعد جديد؟': 'How much does a new elevator installation cost?',
    'تختلف التكلفة حسب نوع المصعد وعدد الطوابق والمواصفات المطلوبة': 'Cost varies by type, floors, and specifications',
    'خدماتنا المتميزة': 'Our Distinguished Services',
    'حلول متكاملة لجميع احتياجاتك': 'Integrated solutions for all your needs',
    'نوفر مجموعة شاملة من الخدمات الاحترافية': 'We provide a comprehensive range of professional services',
    'منتجاتنا': 'Our Products',
    'مصاعد وسلالم على أعلى مستوى': 'World-class elevators and escalators',
    'نقدم مجموعة متنوعة من المصاعد والسلالم الكهربائية': 'We offer a variety of elevators and escalators',
    'مشاريعنا': 'Our Projects',
    'معرض أعمالنا المميزة': 'Showcase of our distinguished work',
    'نفخر بمجموعة من المشاريع': 'We are proud of our projects',
    'آراء العملاء': 'Customer Reviews',
    'ماذا يقول عملاؤنا': 'What our clients say',
    'شهادات الجودة': 'Quality Certifications',
    'معتمدون من الجهات العالمية': 'Certified by international bodies',
    'حاصلون على جميع شهادات الجودة والاعتماد': 'We have all quality certifications',
    'أحدث المقالات والأخبار': 'Latest Articles and News',
    'تابع آخر الأخبار والنصائح': 'Follow the latest news and tips',
    'لماذا نحن': 'Why Us',
    'لماذا تختار مصر الخليج？': 'Why Choose EGGEEC?',
    'نلتزم بأعلى معايير الجودة والاحترافية': 'We commit to the highest quality and professionalism',
    'مراحل العمل': 'Work Process',
    'كيف نعمل؟': 'How We Work?',
    'نتبع منهجية واضحة ومنظمة': 'We follow a clear and organized methodology',
    'الاستشارة والاستطلاع': 'Consultation and Survey',
    'التصميم والتخطيط': 'Design and Planning',
    'التنفيذ والتركيب': 'Implementation and Installation',
    'التشغيل والصيانة': 'Operation and Maintenance',
    'جودة عالمية': 'World Quality',
    'سرعة التنفيذ': 'Fast Implementation',
    'ضمان شامل': 'Comprehensive Warranty',
    'دعم متواصل': 'Continuous Support',
    'تاريخنا': 'Our History',
    'رحلة تمتد لأكثر من 20 عاماً': 'A journey spanning over 20 years',
    'بدأت رحلتنا عام 2005': 'Our journey began in 2005',
    'رؤيتنا ورسالتنا': 'Vision and Mission',
    'القيم التي توجه عملنا': 'Values that guide our work',
    'رؤيتنا': 'Our Vision',
    'رسالتنا': 'Our Mission',
    'قيمنا': 'Our Values',
    'الجودة، النزاهة، الابتكار، العميل أولاً': 'Quality, Integrity, Innovation, Client First',
    'كلمة المدير': 'Director\'s Message',
    'رؤية القيادة نحو مستقبل أفضل': 'Leadership vision for a better future',
    'منذ تأسيس الشركة عام 2005': 'Since the company was founded in 2005',
    'لم نكن مجرد مزودي مصاعد، بل كنا شركاء في نجاح عملائنا': 'We were not just elevator providers, but partners in our clients\' success',
    'المدير العام - مصر الخليج للمصاعد': 'General Manager - EGGEEC',
    'مشروع منجز': 'Completed Projects',
    'عميل راضٍ': 'Satisfied Clients',
    'سنة خبرة': 'Years of Experience',
    'فني متخصص': 'Specialized Technicians'
  };

  function setDir(lang) {
    html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    html.setAttribute('lang', lang);
  }

  function translateTextNodes(lang) {
    if (lang === 'ar') return;
    
    const skipSelectors = '[data-ar][data-en], .no-translate, script, style, code, pre';
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function(node) {
        if (node.parentElement.matches(skipSelectors)) {
          return NodeFilter.FILTER_REJECT;
        }
        const text = node.textContent.trim();
        if (!text || /^[\d\s\W]+$/.test(text)) {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    }, false);
    
    const nodesToTranslate = [];
    
    while (walker.nextNode()) {
      const node = walker.currentNode;
      const text = node.textContent.trim();
      if (translations[text]) {
        nodesToTranslate.push({ node: node, translation: translations[text] });
      }
    }
    
    nodesToTranslate.forEach(function(item) {
      item.node.textContent = item.translation;
    });
  }

  function updateTexts(lang) {
    document.querySelectorAll('[data-ar][data-en]').forEach(function(el) {
      var text = lang === 'ar' ? el.getAttribute('data-ar') : el.getAttribute('data-en');
      if (text) el.textContent = text;
    });

    document.querySelectorAll('.lang-ar').forEach(function(el) {
      el.style.display = lang === 'ar' ? '' : 'none';
    });
    document.querySelectorAll('.lang-en').forEach(function(el) {
      el.style.display = lang === 'en' ? '' : 'none';
    });

    document.querySelectorAll('.lang-toggle').forEach(function(btn) {
      btn.textContent = lang === 'ar' ? 'EN' : 'عربي';
    });

    translateTextNodes(lang);
  }

  function applyLang(lang) {
    currentLang = lang;
    setDir(lang);
    updateTexts(lang);
    localStorage.setItem('eggeec-lang', lang);
  }

  function toggleLang() {
    var next = currentLang === 'ar' ? 'en' : 'ar';
    applyLang(next);
  }

  applyLang(savedLang);

  window.switchLang = toggleLang;
  window.EGGEEC = {
    toggleLang: toggleLang,
    getLang: function() { return currentLang; },
    applyLang: applyLang
  };
})();
