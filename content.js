// Shared content layer: bilingual defaults + localStorage overrides (used by the site and the admin panel).
var C = (function () {
  var D = {
 "en": {
  "siteTitle": "Omar Ahmed Silva | Graphic Designer & Visual Artist",
  "footerTagline": "Designing visions, creating impact.",
  "footerCopyright": "© 2026 Omar Ahmed Silva. All rights reserved.",
  "heroTitle": "Omar Ahmed Silva",
  "heroSubtitle": "Senior Graphic Designer | Branding | Visual Identity | Print & Digital Design",
  "heroBtn": "Explore My Universe",
  "aboutTitle": "About Me",
  "siteBio": "Senior Graphic Designer with 8+ years of experience delivering branding systems, social media campaigns, print production, packaging, and motion graphics. Skilled in Adobe Creative Suite, photo retouching, and short-form video editing, with a track record of keeping visual identity consistent across digital and print channels. Experienced working with clients and brands in real estate, beauty and healthcare, education, and film and TV production.",
  "skillsTitle": "Skills & Expertise",
  "toolsTitle": "Software",
  "designSkillsTitle": "Design Skills",
  "portfolioTitle": "Selected Works",
  "testimonialsTitle": "What Clients Say",
  "contactTitle": "Let's Create",
  "contactSubtitle": "Ready to build something extraordinary? Let's bring your vision to life.",
  "siteLocation": "Giza, Egypt",
  "siteEmail": "omarahmedhassan971@gmail.com",
  "sitePhone": "+20 112 154 7436",
  "cvLink": "Omar-Ahmed-Silva-CV.pdf",
  "introEnabled": "1",
  "bgIntensity": "30"
 },
 "ar": {
  "siteTitle": "عمر أحمد سيلفا | مصمم جرافيك وفنان بصري",
  "footerTagline": "نصمّم الرؤى ونصنع الأثر.",
  "footerCopyright": "© 2026 عمر أحمد سيلفا. جميع الحقوق محفوظة.",
  "heroTitle": "عمر أحمد سيلفا",
  "heroSubtitle": "مصمم جرافيك أول | بناء العلامات التجارية | الهوية البصرية | التصميم المطبوع والرقمي",
  "heroBtn": "استكشف عالمي",
  "aboutTitle": "من أنا",
  "siteBio": "مصمم جرافيك سينيور بخبرة تزيد عن 8 سنوات في تقديم أنظمة الهوية البصرية وحملات السوشيال ميديا والإنتاج المطبعي وتصميم العبوات والموشن جرافيك. متمكن من حزمة Adobe Creative Suite وتعديل الصور والريتاتش ومونتاج الفيديوهات القصيرة، مع سجل ثابت في الحفاظ على اتساق الهوية البصرية عبر القنوات الرقمية والمطبوعة. عملت مع عملاء وعلامات تجارية في مجالات العقارات والتجميل والرعاية الصحية والتعليم وإنتاج الأفلام والتلفزيون.",
  "skillsTitle": "المهارات والخبرات",
  "toolsTitle": "البرامج",
  "designSkillsTitle": "مهارات التصميم",
  "portfolioTitle": "أعمال مختارة",
  "testimonialsTitle": "آراء العملاء",
  "contactTitle": "لنصنع معًا",
  "contactSubtitle": "جاهز لبناء شيء استثنائي؟ دعنا نحوّل رؤيتك إلى واقع.",
  "siteLocation": "الجيزة، مصر"
 }
};
  var UI = {
 "en": {
  "nav_home": "Home",
  "nav_info": "About",
  "nav_skills": "Skills",
  "nav_work": "Work",
  "nav_testimonials": "Testimonials",
  "nav_contact": "Contact",
  "lang_switch": "العربية",
  "cv_btn": "Download CV",
  "filter_all": "All Works",
  "filter_branding": "Brand Identity",
  "filter_social": "Social Media",
  "filter_packaging": "Packaging",
  "filter_video": "Video & Motion",
  "label_email": "Email",
  "label_phone": "Phone",
  "label_location": "Location",
  "ph_name": "Your Name",
  "ph_email": "Your Email",
  "ph_subject": "Subject",
  "ph_message": "Tell me about your project...",
  "btn_send": "Send Message",
  "f_home": "Home",
  "f_about": "About",
  "f_work": "Work",
  "f_contact": "Contact",
  "toast_sent": "Your email app is opening with the message ready to send.",
  "empty_cat": "No projects in this category yet. Check back soon!",
  "back_top": "Back to top",
  "loading": "Loading...",
  "close": "Close",
  "skip": "Click to skip",
  "filter_earlier": "Earlier Work",
  "filter_carousel": "Carousel",
  "badge_old": "Earlier work",
  "empty_carousel": "Carousel posts will be added here soon."
 },
 "ar": {
  "nav_home": "الرئيسية",
  "nav_info": "من أنا",
  "nav_skills": "المهارات",
  "nav_work": "الأعمال",
  "nav_testimonials": "آراء العملاء",
  "nav_contact": "تواصل",
  "lang_switch": "EN",
  "cv_btn": "تحميل السيرة الذاتية",
  "filter_all": "كل الأعمال",
  "filter_branding": "الهوية البصرية",
  "filter_social": "سوشيال ميديا",
  "filter_packaging": "التغليف",
  "filter_video": "فيديو وموشن",
  "label_email": "البريد الإلكتروني",
  "label_phone": "الهاتف",
  "label_location": "الموقع",
  "ph_name": "اسمك",
  "ph_email": "بريدك الإلكتروني",
  "ph_subject": "الموضوع",
  "ph_message": "حدّثني عن مشروعك...",
  "btn_send": "إرسال الرسالة",
  "f_home": "الرئيسية",
  "f_about": "من أنا",
  "f_work": "الأعمال",
  "f_contact": "تواصل",
  "toast_sent": "جاري فتح تطبيق البريد برسالتك جاهزة للإرسال.",
  "empty_cat": "لا توجد مشاريع في هذا القسم حاليًا. ترقّب الجديد قريبًا!",
  "back_top": "العودة للأعلى",
  "loading": "جارٍ التحميل...",
  "close": "إغلاق",
  "skip": "اضغط للتخطي",
  "filter_earlier": "أعمال سابقة",
  "filter_carousel": "كروسيل",
  "badge_old": "شغل سابق",
  "empty_carousel": "تصميمات الكروسيل ستُضاف هنا قريبًا."
 }
};
  var DL = {
 "skillsList": {
  "en": [
   {
    "name": "Branding & Visual Identity",
    "percent": 95
   },
   {
    "name": "Social Media Design",
    "percent": 92
   },
   {
    "name": "Print Design & Production",
    "percent": 90
   },
   {
    "name": "Packaging Design",
    "percent": 88
   },
   {
    "name": "Photo Retouching",
    "percent": 90
   },
   {
    "name": "Motion Graphics",
    "percent": 80
   },
   {
    "name": "Creative Direction",
    "percent": 85
   },
   {
    "name": "Photography & Videography",
    "percent": 70
   }
  ],
  "ar": [
   {
    "name": "الهوية البصرية والبراندينج",
    "percent": 95
   },
   {
    "name": "تصميم السوشيال ميديا",
    "percent": 92
   },
   {
    "name": "التصميم والإنتاج المطبعي",
    "percent": 90
   },
   {
    "name": "تصميم العبوات",
    "percent": 88
   },
   {
    "name": "تعديل الصور والريتاتش",
    "percent": 90
   },
   {
    "name": "الموشن جرافيك",
    "percent": 80
   },
   {
    "name": "الإخراج الإبداعي",
    "percent": 85
   },
   {
    "name": "التصوير الفوتوغرافي وتصوير الفيديو",
    "percent": 70
   }
  ]
 },
 "toolsList": {
  "en": [
   {
    "name": "Photoshop",
    "percent": 95
   },
   {
    "name": "Illustrator",
    "percent": 90
   },
   {
    "name": "InDesign",
    "percent": 75
   },
   {
    "name": "Premiere Pro",
    "percent": 70
   },
   {
    "name": "Filmora",
    "percent": 65
   },
   {
    "name": "Microsoft 365",
    "percent": 75
   }
  ],
  "ar": [
   {
    "name": "فوتوشوب",
    "percent": 95
   },
   {
    "name": "إليستريتور",
    "percent": 90
   },
   {
    "name": "إن ديزاين",
    "percent": 75
   },
   {
    "name": "بريمير برو",
    "percent": 70
   },
   {
    "name": "فيلمورا",
    "percent": 65
   },
   {
    "name": "مايكروسوفت 365",
    "percent": 75
   }
  ]
 },
 "testimonialsList": {
  "en": [
   {
    "name": "Sarah Johnson",
    "title": "CEO",
    "company": "TechVentures",
    "text": "Omar delivered an exceptional brand identity that perfectly captured our vision. His attention to detail is unmatched."
   },
   {
    "name": "Ahmed Hassan",
    "title": "COO",
    "company": "PharmaCorp",
    "text": "The 3D visualization of our facility was beyond our expectations. Truly professional work from start to finish."
   },
   {
    "name": "Lina Chen",
    "title": "Creative Director",
    "company": "StudioX",
    "text": "Incredible typography work! Omar has a unique ability to blend modern design with classic elegance."
   }
  ],
  "ar": [
   {
    "name": "سارة جونسون",
    "title": "الرئيسة التنفيذية",
    "company": "TechVentures",
    "text": "قدّم عمر هوية بصرية استثنائية جسّدت رؤيتنا تمامًا، واهتمامه بالتفاصيل لا يُضاهى."
   },
   {
    "name": "أحمد حسن",
    "title": "مدير العمليات",
    "company": "PharmaCorp",
    "text": "التصور ثلاثي الأبعاد لمنشأتنا فاق توقعاتنا. عمل احترافي حقًا من البداية للنهاية."
   },
   {
    "name": "لينا تشين",
    "title": "المدير الإبداعي",
    "company": "StudioX",
    "text": "عمل تايبوغرافي مذهل! لدى عمر قدرة فريدة على المزج بين التصميم الحديث والأناقة الكلاسيكية."
   }
  ]
 },
 "heroSocials": {
  "en": [
   {
    "platform": "facebook",
    "url": "https://www.facebook.com/"
   },
   {
    "platform": "whatsapp",
    "url": "https://wa.me/201121547436"
   },
   {
    "platform": "instagram",
    "url": "https://www.instagram.com/"
   },
   {
    "platform": "behance",
    "url": "https://www.behance.net/"
   },
   {
    "platform": "linkedin",
    "url": "https://www.linkedin.com/"
   }
  ]
 }
};
  var DP = [
 {
  "id": 1,
  "title": "Special Capital Solutions",
  "title_ar": "Special Capital Solutions",
  "category": "branding",
  "desc": "Brand identity for a capital and trading firm: logo system, stationery and signage.",
  "desc_ar": "هوية بصرية لشركة استثمار وتجارة: نظام الشعار والمطبوعات واللافتات.",
  "image": "works/p17.jpg",
  "images": [
   "works/scs/pg-001.jpg",
   "works/scs/pg-002.jpg",
   "works/scs/pg-003.jpg",
   "works/scs/pg-004.jpg",
   "works/scs/pg-005.jpg",
   "works/scs/pg-006.jpg",
   "works/scs/pg-007.jpg",
   "works/scs/pg-008.jpg",
   "works/scs/pg-009.jpg",
   "works/scs/pg-010.jpg",
   "works/scs/pg-011.jpg",
   "works/scs/pg-012.jpg",
   "works/scs/pg-013.jpg",
   "works/scs/pg-014.jpg",
   "works/scs/pg-015.jpg",
   "works/scs/pg-016.jpg"
  ]
 },
 {
  "id": 2,
  "title": "Arab Fertilizers Association (AFA 2026)",
  "title_ar": "الاتحاد العربي للأسمدة (AFA 2026)",
  "category": "branding",
  "desc": "Visual identity and creative concept proposal: logo variations, palette and brand applications.",
  "desc_ar": "هوية بصرية ومقترح مفهوم إبداعي: تنويعات الشعار والألوان وتطبيقات الهوية.",
  "image": "works/p49.jpg",
  "images": [
   "works/afa/pg-050.jpg"
  ]
 },
 {
  "id": 3,
  "title": "RUKN Logo",
  "title_ar": "شعار رُكن (RUKN)",
  "category": "branding",
  "desc": "Logo marks in Arabic and Latin, shown in color and mono versions.",
  "desc_ar": "علامات شعار بالعربية واللاتينية بنسخ ملوّنة وأحادية اللون.",
  "image": "works/p73.jpg",
  "images": [
   "works/rukn/pg-074.jpg",
   "works/rukn/pg-075.jpg",
   "works/rukn/pg-076.jpg",
   "works/rukn/pg-077.jpg",
   "works/rukn/pg-078.jpg",
   "works/rukn/pg-079.jpg",
   "works/rukn/pg-080.jpg",
   "works/rukn/pg-081.jpg"
  ]
 },
 {
  "id": 24,
  "title": "Naga Valley",
  "title_ar": "ناجا فالي",
  "category": "social",
  "desc": "Real estate campaign in Arabic and English: lifestyle visuals, offers and launch posts.",
  "desc_ar": "حملة عقارية بالعربية والإنجليزية: صور أسلوب حياة وعروض ومنشورات إطلاق.",
  "image": "works/naga/pg-024.jpg",
  "images": [
   "works/naga/pg-018.jpg",
   "works/naga/pg-019.jpg",
   "works/naga/pg-020.jpg",
   "works/naga/pg-021.jpg",
   "works/naga/pg-022.jpg",
   "works/naga/pg-023.jpg",
   "works/naga/pg-025.jpg",
   "works/naga/pg-026.jpg",
   "works/naga/pg-027.jpg",
   "works/naga/pg-028.jpg",
   "works/naga/pg-029.jpg",
   "works/naga/pg-030.jpg",
   "works/naga/pg-031.jpg",
   "works/naga/pg-032.jpg"
  ]
 },
 {
  "id": 4,
  "title": "PHI Development",
  "title_ar": "PHI Development",
  "category": "social",
  "desc": "Real estate social campaign built around lifestyle visuals and short taglines.",
  "desc_ar": "حملة سوشيال ميديا عقارية قائمة على صور أسلوب الحياة وعبارات قصيرة.",
  "image": "works/p33.jpg",
  "images": [
   "works/phi/pg-034.jpg",
   "works/phi/pg-035.jpg",
   "works/phi/pg-036.jpg",
   "works/phi/pg-037.jpg",
   "works/phi/pg-038.jpg",
   "works/phi/pg-039.jpg",
   "works/phi/pg-040.jpg",
   "works/phi/pg-041.jpg",
   "works/phi/pg-042.jpg",
   "works/phi/pg-043.jpg",
   "works/phi/pg-044.jpg",
   "works/phi/pg-045.jpg",
   "works/phi/pg-046.jpg",
   "works/phi/pg-047.jpg",
   "works/phi/pg-048.jpg"
  ]
 },
 {
  "id": 5,
  "title": "Bitumat Insulation",
  "title_ar": "بيتومات للعزل",
  "category": "social",
  "desc": "Awareness campaign on thermal insulation, plus announcements and team posts.",
  "desc_ar": "حملة توعوية عن العزل الحراري، مع إعلانات ومنشورات للفريق.",
  "image": "works/p57.jpg",
  "images": [
   "works/bitumat/pg-051.jpg",
   "works/bitumat/pg-052.jpg",
   "works/bitumat/pg-053.jpg",
   "works/bitumat/pg-054.jpg",
   "works/bitumat/pg-055.jpg",
   "works/bitumat/pg-056.jpg",
   "works/bitumat/pg-058.jpg",
   "works/bitumat/pg-059.jpg",
   "works/bitumat/pg-060.jpg",
   "works/bitumat/pg-061.jpg",
   "works/bitumat/pg-062.jpg",
   "works/bitumat/pg-063.jpg",
   "works/bitumat/pg-064.jpg",
   "works/bitumat/pg-065.jpg",
   "works/bitumat/pg-066.jpg",
   "works/bitumat/pg-067.jpg",
   "works/bitumat/pg-068.jpg",
   "works/bitumat/pg-069.jpg",
   "works/bitumat/pg-070.jpg",
   "works/bitumat/pg-071.jpg",
   "works/bitumat/pg-072.jpg"
  ]
 },
 {
  "id": 6,
  "title": "InfoSys x Microsoft",
  "title_ar": "InfoSys × Microsoft",
  "category": "social",
  "desc": "Tech campaign for CRM and business systems, with a futuristic look.",
  "desc_ar": "حملة تقنية لأنظمة CRM وإدارة الأعمال بطابع مستقبلي.",
  "image": "works/p89.jpg",
  "images": [
   "works/infosys/pg-082.jpg",
   "works/infosys/pg-083.jpg",
   "works/infosys/pg-084.jpg",
   "works/infosys/pg-085.jpg",
   "works/infosys/pg-086.jpg",
   "works/infosys/pg-087.jpg",
   "works/infosys/pg-088.jpg",
   "works/infosys/pg-090.jpg",
   "works/infosys/pg-092.jpg",
   "works/infosys/pg-094.jpg",
   "works/infosys/pg-096.jpg",
   "works/infosys/pg-098.jpg",
   "works/infosys/pg-100.jpg",
   "works/infosys/pg-102.jpg",
   "works/infosys/pg-104.jpg",
   "works/infosys/pg-106.jpg",
   "works/infosys/pg-108.jpg",
   "works/infosys/pg-110.jpg",
   "works/infosys/pg-112.jpg",
   "works/infosys/pg-114.jpg"
  ]
 },
 {
  "id": 7,
  "title": "NeoGamerz",
  "title_ar": "NeoGamerz للألعاب",
  "category": "social",
  "desc": "Social campaign for a gaming brand: neon visuals, tips, event posts and sign-up guides.",
  "desc_ar": "حملة سوشيال لعلامة ألعاب: صور نيون ونصائح ومنشورات مناسبات ودليل التسجيل.",
  "image": "works/p121.jpg",
  "images": [
   "works/neogamerz/pg-119.jpg",
   "works/neogamerz/pg-120.jpg",
   "works/neogamerz/pg-122.jpg",
   "works/neogamerz/pg-123.jpg",
   "works/neogamerz/pg-124.jpg",
   "works/neogamerz/pg-125.jpg",
   "works/neogamerz/pg-126.jpg",
   "works/neogamerz/pg-127.jpg",
   "works/neogamerz/pg-128.jpg",
   "works/neogamerz/pg-129.jpg",
   "works/neogamerz/pg-131.jpg",
   "works/neogamerz/pg-133.jpg",
   "works/neogamerz/pg-134.jpg",
   "works/neogamerz/pg-135.jpg",
   "works/neogamerz/pg-136.jpg",
   "works/neogamerz/pg-138.jpg",
   "works/neogamerz/pg-140.jpg",
   "works/neogamerz/pg-141.jpg",
   "works/neogamerz/pg-b2-001.jpg",
   "works/neogamerz/pg-b2-061.jpg"
  ],
  "rev": 7
 },
 {
  "id": 8,
  "title": "Medical Clinic Content",
  "title_ar": "محتوى عيادة طبية",
  "category": "social",
  "desc": "Social media content for a medical clinic: clean, trustworthy and easy to read.",
  "desc_ar": "محتوى سوشيال ميديا لعيادة طبية: نظيف وموثوق وسهل القراءة.",
  "image": "works/p145.jpg",
  "images": [
   "works/clinic/pg-142.jpg",
   "works/clinic/pg-143.jpg",
   "works/clinic/pg-144.jpg",
   "works/clinic/pg-146.jpg",
   "works/clinic/pg-147.jpg",
   "works/clinic/pg-148.jpg",
   "works/clinic/pg-149.jpg",
   "works/clinic/pg-150.jpg",
   "works/clinic/pg-151.jpg",
   "works/clinic/pg-152.jpg",
   "works/clinic/pg-153.jpg"
  ]
 },
 {
  "id": 9,
  "title": "Beautify Hair Care",
  "title_ar": "Beautify للعناية بالشعر",
  "category": "social",
  "desc": "Product campaign for a hair care brand with a warm, premium feel.",
  "desc_ar": "حملة منتجات لعلامة عناية بالشعر بإحساس دافئ وفاخر.",
  "image": "works/p204.jpg",
  "images": [
   "works/beautify/pg-157.jpg",
   "works/beautify/pg-159.jpg",
   "works/beautify/pg-161.jpg",
   "works/beautify/pg-162.jpg",
   "works/beautify/pg-164.jpg",
   "works/beautify/pg-165.jpg",
   "works/beautify/pg-168.jpg",
   "works/beautify/pg-171.jpg",
   "works/beautify/pg-174.jpg",
   "works/beautify/pg-175.jpg",
   "works/beautify/pg-178.jpg",
   "works/beautify/pg-185.jpg",
   "works/beautify/pg-191.jpg",
   "works/beautify/pg-193.jpg",
   "works/beautify/pg-200.jpg",
   "works/beautify/pg-205.jpg"
  ]
 },
 {
  "id": 25,
  "title": "Bliss of Earth",
  "title_ar": "Bliss of Earth",
  "category": "social",
  "desc": "Product posts for a natural oils and foods brand.",
  "desc_ar": "منشورات منتجات لعلامة زيوت وأغذية طبيعية.",
  "image": "works/natural/pg-115.jpg",
  "images": [
   "works/natural/pg-116.jpg",
   "works/natural/pg-117.jpg",
   "works/natural/pg-118.jpg"
  ],
  "rev": 7
 },
 {
  "id": 26,
  "title": "Jewelry Brand Content",
  "title_ar": "محتوى علامة مجوهرات",
  "category": "social",
  "desc": "Elegant jewelry visuals with a luxury mood.",
  "desc_ar": "تصاميم مجوهرات أنيقة بطابع فاخر.",
  "image": "works/jewelry/pg-154.jpg",
  "images": [
   "works/jewelry/pg-155.jpg",
   "works/jewelry/pg-156.jpg"
  ]
 },
 {
  "id": 27,
  "title": "IG.ME IT Solutions Offers",
  "title_ar": "عروض IG.ME للحلول التقنية",
  "category": "social",
  "desc": "Clear price-offer designs for networking and server hardware.",
  "desc_ar": "تصاميم عروض أسعار واضحة لمعدات الشبكات والسيرفرات.",
  "image": "works/igme/pg-218.jpg",
  "images": [
   "works/igme/pg-217.jpg",
   "works/igme/pg-219.jpg",
   "works/igme/pg-220.jpg",
   "works/igme/pg-221.jpg",
   "works/igme/pg-222.jpg",
   "works/igme/pg-223.jpg",
   "works/igme/pg-224.jpg"
  ]
 },
 {
  "id": 28,
  "title": "Zero Tech Security",
  "title_ar": "زيرو تك للأمن",
  "category": "social",
  "desc": "Security and surveillance product ads with a bold dark look.",
  "desc_ar": "إعلانات منتجات أمن ومراقبة بطابع داكن جريء.",
  "image": "works/zerotech/pg-215.jpg",
  "images": [
   "works/zerotech/pg-216.jpg"
  ]
 },
 {
  "id": 29,
  "title": "Food & Beverage Ads",
  "title_ar": "إعلانات أغذية ومشروبات",
  "category": "social",
  "desc": "Colorful product ads for jams, drinks and desserts.",
  "desc_ar": "إعلانات منتجات ملوّنة للمربى والمشروبات والحلويات.",
  "image": "works/fnb/pg-235.jpg",
  "images": [
   "works/fnb/pg-236.jpg",
   "works/fnb/pg-237.jpg",
   "works/fnb/pg-238.jpg",
   "works/fnb/pg-239.jpg"
  ]
 },
 {
  "id": 30,
  "title": "Magazine & Event Banners",
  "title_ar": "بانرات مجلة وفعاليات",
  "category": "social",
  "desc": "Wide banners for a media magazine and its event.",
  "desc_ar": "بانرات عريضة لمجلة إعلامية وفعاليتها.",
  "image": "works/magazine/pg-206.jpg",
  "images": [
   "works/magazine/pg-207.jpg",
   "works/magazine/pg-208.jpg"
  ]
 },
 {
  "id": 10,
  "title": "XO Restaurant Ads",
  "title_ar": "إعلانات مطعم XO",
  "category": "social",
  "desc": "Food ads, offers and menu designs for a restaurant, with caricature characters and bold Arabic headlines.",
  "desc_ar": "إعلانات وعروض وتصميمات منيو لمطعم بشخصيات كاريكاتيرية وعناوين عربية قوية.",
  "image": "works/p225.jpg",
  "images": [
   "works/xo/pg-226.jpg",
   "works/xo/pg-227.jpg",
   "works/xo/pg-228.jpg",
   "works/xo/pg-229.jpg",
   "works/xo/pg-230.jpg",
   "works/xo/pg-231.jpg",
   "works/xo/pg-232.jpg",
   "works/xo/menu-72.jpg",
   "works/xo/menu-82.jpg",
   "works/xo/menu-83.jpg"
  ],
  "rev": 7
 },
 {
  "id": 11,
  "title": "Ethiopian Airlines x Egypt Offer",
  "title_ar": "الخطوط الإثيوبية × عرض مصر",
  "category": "social",
  "desc": "Travel offer design with a bright illustrated suitcase concept.",
  "desc_ar": "تصميم عرض سفر بفكرة حقيبة سفر مرسومة زاهية.",
  "image": "works/p233.jpg",
  "images": [
   "works/ethiopian/pg-234.jpg"
  ]
 },
 {
  "id": 12,
  "title": "Supplement Packaging",
  "title_ar": "تغليف مكملات غذائية",
  "category": "packaging",
  "desc": "Packaging dielines and graphics for a range of supplement boxes, production-ready.",
  "desc_ar": "تصميم علب مكملات غذائية بمقاسات القص لمجموعة منتجات، جاهزة للطباعة.",
  "image": "works/p211.jpg",
  "images": [
   "works/packaging/pg-209.jpg",
   "works/packaging/pg-210.jpg",
   "works/packaging/pg-212.jpg",
   "works/packaging/pg-213.jpg"
  ]
 },
 {
  "id": 31,
  "title": "Chicken Crepe",
  "title_ar": "تشيكن كريب",
  "category": "social",
  "desc": "Social posts for a crepe and fried chicken restaurant: offers, seasonal ideas and delivery posts.",
  "desc_ar": "منشورات سوشيال لمطعم كريب ودجاج مقلي: عروض وأفكار موسمية ومنشورات التوصيل.",
  "image": "works/earlier/chickencrepe/pg-04.jpg",
  "old": true,
  "images": [
   "works/earlier/chickencrepe/pg-01.jpg",
   "works/earlier/chickencrepe/pg-10.jpg",
   "works/earlier/chickencrepe/pg-12.jpg",
   "works/earlier/chickencrepe/pg-13.jpg",
   "works/earlier/chickencrepe/pg-15.jpg",
   "works/earlier/chickencrepe/pg-21.jpg",
   "works/earlier/chickencrepe/pg-23.jpg",
   "works/earlier/chickencrepe/pg-28.jpg",
   "works/earlier/chickencrepe/pg-30.jpg"
  ]
 },
 {
  "id": 32,
  "title": "Pamborina Patisserie",
  "title_ar": "بامبورينا باتيسري",
  "category": "social",
  "desc": "Social media designs for a patisserie: desserts, offers and campaign ideas.",
  "desc_ar": "تصاميم سوشيال ميديا لباتيسري: حلويات وعروض وأفكار حملات.",
  "image": "works/earlier/pamborina/pg-07.jpg",
  "old": true,
  "images": [
   "works/earlier/pamborina/pg-02.jpg",
   "works/earlier/pamborina/pg-03.jpg",
   "works/earlier/pamborina/pg-16.jpg",
   "works/earlier/pamborina/pg-20.jpg",
   "works/earlier/pamborina/pg-25.jpg",
   "works/earlier/pamborina/pg-27.jpg",
   "works/earlier/pamborina/pg-29.jpg",
   "works/earlier/pamborina/pg-36.jpg"
  ]
 },
 {
  "id": 33,
  "title": "Moltina",
  "title_ar": "مولتينا",
  "category": "social",
  "desc": "Posts for a patisserie and coffee brand.",
  "desc_ar": "منشورات لعلامة باتيسري وقهوة.",
  "image": "works/earlier/moltina/pg-24.jpg",
  "old": true,
  "images": [
   "works/earlier/moltina/pg-32.jpg"
  ]
 },
 {
  "id": 34,
  "title": "Qashta Cream",
  "title_ar": "قشطة كريم",
  "category": "social",
  "desc": "Posts and a seasonal banner for a sweets brand.",
  "desc_ar": "منشورات وبانر موسمي لعلامة حلويات.",
  "image": "works/earlier/qashta/pg-17.jpg",
  "old": true,
  "images": [
   "works/earlier/qashta/pg-26.jpg",
   "works/earlier/qashta/pg-33.jpg"
  ]
 },
 {
  "id": 35,
  "title": "Logos & Identities",
  "title_ar": "شعارات وهويات",
  "category": "branding",
  "desc": "A collection of logos for different businesses: automotive, education, food, travel and chemistry tutoring.",
  "desc_ar": "مجموعة شعارات لأنشطة مختلفة: سيارات وتعليم وأغذية وسفر وتدريس كيمياء.",
  "image": "works/earlier/logos/pg-35.jpg",
  "old": true,
  "images": [
   "works/earlier/logos/pg-05.jpg",
   "works/earlier/logos/pg-06.jpg",
   "works/earlier/logos/pg-09.jpg",
   "works/earlier/logos/pg-11.jpg",
   "works/earlier/logos/pg-14.jpg",
   "works/earlier/logos/pg-31.jpg",
   "works/earlier/logos/pg-37.jpg"
  ]
 },
 {
  "id": 36,
  "title": "Sultan Effendi Coffee Box",
  "title_ar": "علبة قهوة سلطان أفندي",
  "category": "packaging",
  "desc": "Coffee box packaging design shown on a mockup.",
  "desc_ar": "تصميم علبة قهوة معروض على موك أب.",
  "image": "works/earlier/sultan/pg-18.jpg",
  "old": true
 },
 {
  "id": 37,
  "title": "Residential Tower",
  "title_ar": "برج سكني",
  "category": "social",
  "desc": "Real estate posts for a residential tower, in Arabic and English.",
  "desc_ar": "منشورات عقارية لبرج سكني بالعربية والإنجليزية.",
  "image": "works/earlier/tower/pg-22.jpg",
  "old": true,
  "images": [
   "works/earlier/tower/pg-19.jpg"
  ]
 },
 {
  "id": 38,
  "title": "Black & White Glassware Ad",
  "title_ar": "إعلان أدوات زجاجية",
  "category": "social",
  "desc": "Product ad for glassware with price and item details.",
  "desc_ar": "إعلان منتج لأدوات زجاجية مع السعر وتفاصيل الصنف.",
  "image": "works/earlier/glassware/pg-34.jpg",
  "old": true
 },
 {
  "id": 39,
  "title": "Nails Lounge",
  "title_ar": "نيلز لاونج",
  "category": "social",
  "desc": "Skin-care post for a nails and beauty spa, with watercolor accents.",
  "desc_ar": "منشور عناية بالبشرة لمركز أظافر وتجميل بلمسات ألوان مائية.",
  "image": "works/nails/nails-lounge.jpg",
  "rev": 7
 },
 {
  "id": 40,
  "title": "Raylab, World Radiography Day",
  "title_ar": "رايلاب، اليوم العالمي للأشعة",
  "category": "social",
  "desc": "Awareness-day post for a medical imaging group, with a superhero doctor concept.",
  "desc_ar": "منشور مناسبة توعوية لمجموعة أشعة تشخيصية بفكرة الطبيب البطل.",
  "image": "works/raylab/radiography.jpg",
  "rev": 7
 },
 {
  "id": 41,
  "title": "Car Wash Branding",
  "title_ar": "هوية مغسلة سيارات",
  "category": "branding",
  "desc": "Logo and signage artwork for car wash and car care brands.",
  "desc_ar": "شعار وتصميم لافتات لعلامات غسيل وعناية بالسيارات.",
  "image": "works/carwash/dush-wash.jpg",
  "rev": 7,
  "images": [
   "works/carwash/car-wash-station.jpg"
  ]
 },
 {
  "id": 42,
  "title": "Amur Living Logo",
  "title_ar": "شعار Amur Living",
  "category": "branding",
  "desc": "Golden logo for a real estate company on a black background.",
  "desc_ar": "شعار ذهبي لشركة عقارات على خلفية سوداء.",
  "image": "works/amur/amur-living.jpg",
  "rev": 7
 },
 {
  "id": 43,
  "title": "Parking Wayfinding Sign",
  "title_ar": "لافتة إرشاد مواقف",
  "category": "branding",
  "desc": "Bilingual Arabic and English parking sign design.",
  "desc_ar": "تصميم لافتة مواقف سيارات بالعربية والإنجليزية.",
  "image": "works/sign/parking-sign.jpg",
  "rev": 7
 },
 {
  "id": 44,
  "title": "Cherry Body Care Label",
  "title_ar": "ليبل عناية بالجسم Cherry",
  "category": "packaging",
  "desc": "Product label for a body scrub, in soft pink tones.",
  "desc_ar": "تصميم ليبل لمنتج مقشر للجسم بدرجات وردية ناعمة.",
  "image": "works/cherry/cherry-label.jpg",
  "rev": 7
 },
 {
  "id": 14,
  "title": "Beautify, Hair Mask Reel",
  "title_ar": "Beautify، ريل ماسك الشعر",
  "category": "video",
  "desc": "Vertical reel for a hair care product line, with moving Arabic typography.",
  "desc_ar": "ريل عمودي لخط منتجات عناية بالشعر بتايبوغرافي عربي متحرك.",
  "image": "works/video/v01.jpg",
  "video": "works/video/v01.mp4"
 },
 {
  "id": 15,
  "title": "Beautify, Festive Character Ad",
  "title_ar": "Beautify، إعلان احتفالي بشخصية",
  "category": "video",
  "desc": "Animated festive ad with a character at the bathroom mirror.",
  "desc_ar": "إعلان احتفالي متحرك بشخصية أمام مرآة الحمام.",
  "image": "works/video/v02.jpg",
  "video": "works/video/v02.mp4"
 },
 {
  "id": 16,
  "title": "XO, Burger Reel",
  "title_ar": "XO، ريل البرجر",
  "category": "video",
  "desc": "Fast-cut food reel showing burger preparation, edited for social media.",
  "desc_ar": "ريل طعام سريع القطع لتحضير البرجر، مونتاج مخصص للسوشيال ميديا.",
  "image": "works/video/v03.jpg",
  "video": "works/video/v03.mp4"
 },
 {
  "id": 17,
  "title": "XO, Fries & Burger",
  "title_ar": "XO، بطاطس وبرجر",
  "category": "video",
  "desc": "Close, energetic food shots with a clean cut rhythm.",
  "desc_ar": "لقطات طعام قريبة ونابضة بإيقاع مونتاج نظيف.",
  "image": "works/video/v04.jpg",
  "video": "works/video/v04.mp4"
 },
 {
  "id": 18,
  "title": "XO, Super Crunchy",
  "title_ar": "XO، سوبر كرانشي",
  "category": "video",
  "desc": "Appetite-driven reel focused on texture and crunch.",
  "desc_ar": "ريل يفتح الشهية ويركّز على القوام والمقرمش.",
  "image": "works/video/v05.jpg",
  "video": "works/video/v05.mp4"
 },
 {
  "id": 19,
  "title": "XO, Burger Close-up",
  "title_ar": "XO، لقطة قريبة للبرجر",
  "category": "video",
  "desc": "Short product reel for a burger offer.",
  "desc_ar": "ريل منتج قصير لعرض برجر.",
  "image": "works/video/v06.jpg",
  "video": "works/video/v06.mp4"
 },
 {
  "id": 20,
  "title": "Beautify, Big Sale Offer",
  "title_ar": "Beautify، عرض Big Sale",
  "category": "video",
  "desc": "Animated sale ad with the offer price and product reveal.",
  "desc_ar": "إعلان متحرك للعرض مع كشف السعر والمنتج.",
  "image": "works/video/v07.jpg",
  "video": "works/video/v07.mp4"
 },
 {
  "id": 21,
  "title": "Infinity Corp, National Day",
  "title_ar": "Infinity Corp، اليوم الوطني",
  "category": "video",
  "desc": "Cinematic motion piece with flag and battlefield scene.",
  "desc_ar": "فيديو موشن سينمائي بعلم ومشهد ملحمي.",
  "image": "works/video/v08.jpg",
  "video": "works/video/v08.mp4"
 },
 {
  "id": 22,
  "title": "Infinity Corp, SEO Services",
  "title_ar": "Infinity Corp، خدمات SEO",
  "category": "video",
  "desc": "Animated text explainer for digital marketing services.",
  "desc_ar": "فيديو نصوص متحركة يشرح خدمات التسويق الرقمي.",
  "image": "works/video/v09.jpg",
  "video": "works/video/v09.mp4"
 },
 {
  "id": 23,
  "title": "Neo Gamerz, Voucher Promo",
  "title_ar": "Neo Gamerz، برومو القسائم",
  "category": "video",
  "desc": "Neon promo for a game voucher platform.",
  "desc_ar": "برومو بنيون لمنصة قسائم ألعاب.",
  "image": "works/video/v10.jpg",
  "video": "works/video/v10.mp4"
 },
 {
  "id": 45,
  "title": "InfoSys, Animated Post",
  "title_ar": "InfoSys، منشور متحرك",
  "category": "video",
  "desc": "Animated social post for a CRM campaign, with moving icons on a light blue background.",
  "desc_ar": "منشور متحرك لحملة CRM بأيقونات متحركة على خلفية زرقاء فاتحة.",
  "image": "works/video/v11.jpg",
  "video": "works/video/v11.mp4",
  "rev": 7
 },
 {
  "id": 46,
  "title": "Bliss of Earth, Natural Oil Post",
  "title_ar": "Bliss of Earth، منشور زيوت طبيعية",
  "category": "video",
  "desc": "Animated product post showing natural oils sliding in one by one.",
  "desc_ar": "منشور منتج متحرك تظهر فيه الزيوت الطبيعية واحدة تلو الأخرى.",
  "image": "works/video/v12.jpg",
  "video": "works/video/v12.mp4",
  "rev": 7
 }
];
  var LS = { skillsList: ['name', 'percent'], toolsList: ['name', 'percent'], testimonialsList: ['name', 'title', 'company', 'text'], heroSocials: ['platform', 'url'] };
  var OLD = ['+20 123 456 7890', 'Cairo, Egypt', 'omar@silva.com'];
  var PUB = (typeof window !== 'undefined' && window.PUBLISHED) || null;
  var LOCAL_ONLY = { lang: 1, adminSeeded: 1, portfolioVer: 1, adminSeen: 1 };
  var LOCALMODE = (function () { try { return parseInt(sessionStorage.getItem('authUntil') || '0', 10) > Date.now() || localStorage.getItem('adminSeen') === '1'; } catch (e) { return false; } })();
  function ST(k) {
    try {
      if (LOCALMODE || LOCAL_ONLY[k]) return localStorage.getItem(k);
      return (PUB && PUB[k] !== undefined && PUB[k] !== null) ? String(PUB[k]) : null;
    } catch (e) { return null; }
  }
  // First time the admin opens on a browser: start from what is already published
  if (LOCALMODE) {
    try {
      if (!localStorage.getItem('adminSeeded') && PUB) {
        Object.keys(PUB).forEach(function (k) { if (localStorage.getItem(k) === null) localStorage.setItem(k, String(PUB[k])); });
        if (PUB.portfolioProjects) localStorage.setItem('portfolioVer', '7');
      }
      localStorage.setItem('adminSeeded', '1');
    } catch (e) {}
  }
  function SET(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }
  function DEL(k) { try { localStorage.removeItem(k); } catch (e) {} }
  function lang() { return ST('lang') === 'ar' ? 'ar' : 'en'; }
  function sk(k, l) { return l === 'ar' ? k + '_ar' : k; }
  function clean(v) { return (v === null || v === undefined || v === '' || OLD.indexOf(v) > -1) ? null : v; }
  function raw(k, l) {
    l = l || 'en';
    var v = clean(ST(sk(k, l)));
    if (v !== null) return v;
    return (D[l] && D[l][k] !== undefined) ? D[l][k] : '';
  }
  function get(k, l) {
    l = l || lang();
    var v = clean(ST(sk(k, l)));
    if (v !== null) return v;
    if (D[l] && D[l][k] !== undefined) return D[l][k];
    return raw(k, 'en');
  }
  function listRaw(k, l) {
    var v = ST(sk(k, l));
    if (v) { try { var a = JSON.parse(v); if (Array.isArray(a) && a.length) return a; } catch (e) {} }
    return (DL[k] && DL[k][l]) ? DL[k][l] : [];
  }
  function list(k, l) {
    l = l || lang();
    var a = listRaw(k, l);
    return (a.length || l === 'en') ? a : listRaw(k, 'en');
  }
  function listToText(k, l) {
    return listRaw(k, l || 'en').map(function (o) { return LS[k].map(function (f) { return o[f]; }).join('|'); }).join('\n');
  }
  function textToList(k, text) {
    var F = LS[k];
    return text.split('\n').map(function (s) { return s.trim(); }).filter(Boolean).map(function (line) {
      var p = line.split('|').map(function (s) { return s.trim(); }), o = {};
      F.forEach(function (f, i) {
        var val = (i === F.length - 1) ? p.slice(i).join('|') : (p[i] || '');
        o[f] = f === 'percent' ? Math.max(0, Math.min(100, parseInt(val, 10) || 0)) : val;
      });
      return o;
    }).filter(function (o) { return o[F[0]]; });
  }
  function t(k, l) { l = l || lang(); return (UI[l] && UI[l][k]) || UI.en[k] || k; }
  function applyI18n(root) {
    root = root || document;
    [].forEach.call(root.querySelectorAll('[data-i18n]'), function (e) { e.textContent = t(e.getAttribute('data-i18n')); });
    [].forEach.call(root.querySelectorAll('[data-i18n-ph]'), function (e) { e.setAttribute('placeholder', t(e.getAttribute('data-i18n-ph'))); });
    [].forEach.call(root.querySelectorAll('[data-i18n-aria]'), function (e) { e.setAttribute('aria-label', t(e.getAttribute('data-i18n-aria'))); });
  }
  function setLang(l) {
    SET('lang', l === 'ar' ? 'ar' : 'en');
    var h = document.documentElement;
    h.lang = lang(); h.dir = lang() === 'ar' ? 'rtl' : 'ltr';
  }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function projects() {
    var saved = null;
    try { saved = JSON.parse(ST('portfolioProjects')); } catch (e) {}
    if (!Array.isArray(saved)) saved = clone(DP);
    var byId = {}; DP.forEach(function (p) { byId[p.id] = p; });
    if (LOCALMODE) {
      var mock = function (p) { return String(p.image).indexOf('unsplash.com') > -1; };
      if (saved.some(mock)) saved = clone(DP).concat(saved.filter(function (p) { return !mock(p); }));
      if (ST('portfolioVer') !== '7') {
        var have = {}; saved.forEach(function (p) { have[p.id] = 1; });
        DP.forEach(function (p) { if (!have[p.id]) saved.push(clone(p)); });
        saved.forEach(function (p) {
          var d = byId[p.id];
          if (d && d.rev && (p.rev || 0) < d.rev) { ['title', 'title_ar', 'desc', 'desc_ar', 'image', 'images', 'video'].forEach(function (k) { if (d[k] !== undefined) p[k] = clone(d[k]); }); p.rev = d.rev; }
        });
        SET('portfolioVer', '7');
      }
    }
    saved.forEach(function (p) {
      var d = byId[p.id];
      if (!d) return;
      if (!p.title_ar) { p.title_ar = d.title_ar; p.desc_ar = d.desc_ar; }
      if (!p.images && d.images) p.images = d.images.slice();
      if (d.old && p.old === undefined) p.old = true;
    });
    if (LOCALMODE) SET('portfolioProjects', JSON.stringify(saved));
    return saved;
  }
  function saveProjects(a) { return SET('portfolioProjects', JSON.stringify(a)); }
  // Intro / background photo
  function photoUrl() { return ST('introPhoto') || 'bg-2003.jpg'; }
  function applyLook() {
    var r = document.documentElement.style;
    var p = ST('introPhoto');
    r.setProperty('--bg-photo', 'url("' + (p || 'bg-2003.jpg') + '")');
    var n = parseInt(get('bgIntensity', 'en'), 10); if (isNaN(n)) n = 30;
    r.setProperty('--bg-op', String(Math.max(0, Math.min(100, n)) / 100));
  }
  // Downscale an uploaded image so it fits in localStorage
  function readImage(file, max, cb) {
    var fr = new FileReader();
    fr.onload = function () {
      var img = new Image();
      img.onload = function () {
        var s = Math.min(1, max / Math.max(img.width, img.height));
        var c = document.createElement('canvas'); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        cb(c.toDataURL('image/jpeg', 0.82));
      };
      img.src = fr.result;
    };
    fr.readAsDataURL(file);
  }
  return { PUB: PUB, LOCALMODE: LOCALMODE, D: D, UI: UI, DP: DP, lang: lang, get: get, raw: raw, list: list, listRaw: listRaw, listToText: listToText, textToList: textToList,
    t: t, applyI18n: applyI18n, setLang: setLang, projects: projects, saveProjects: saveProjects, ST: ST, SET: SET, DEL: DEL, sk: sk,
    photoUrl: photoUrl, applyLook: applyLook, readImage: readImage };
})();
C.setLang(C.lang());
C.applyLook();
