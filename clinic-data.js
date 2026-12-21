/* =====================================================================
   ملف بيانات العيادة: هذا هو الملف الوحيد الذي تعدّله لكل عيادة جديدة
   ---------------------------------------------------------------------
   الخطوات:
   1) انسخ المجلد كاملاً باسم العيادة الجديدة.
   2) عدّل القسم (1) CONFIG: الهاتف، واتساب، الألوان، الأقسام...
   3) عدّل القسم (2) T: النصوص لكل لغة (ar / fr / en).
   قواعد مهمة:
   - غيّر ما بين علامتي الاقتباس "" فقط، ولا تحذف الفواصل أو الأقواس.
   - حافظ على نفس ترتيب العناصر (الخدمات، الآراء، الأسئلة...) في كل اللغات.
   - لحذف لغة: احذف كتلتها كاملة من T فيختفي زرّها تلقائياً.
   - لإخفاء قسم من الموقع: احذف اسمه من sections.
   - لا حاجة لتعديل app.js ولا style.css.
===================================================================== */

/* ============ 1) معلومات العيادة (CONFIG) ============ */
const CONFIG = {
  // ───────── الاتصال والتواصل ─────────
  phone: "0746 28 01 98",   // رقم الهاتف كما يظهر في الموقع
  whatsapp: "213746280198",   // رقم واتساب بالصيغة الدولية بدون + وبدون صفر في البداية (مثال الجزائر: 213555000000)
  email: "contact@exemple.dz",   // البريد الإلكتروني
  mapQuery: "Dentiste Didouche Mourad Alger",   // نص البحث الذي يفتح موقع العيادة في خرائط جوجل (الاسم + المدينة)
  facebook: "https://facebook.com/",   // رابط صفحة فيسبوك
  instagram: "https://instagram.com/",   // رابط صفحة إنستغرام

  // ───────── الهوية البصرية ─────────
  defaultLang: "ar",   // اللغة الافتراضية: ar أو fr أو en
  colors: {   // ألوان العلامة: غيّر هذه القيم الأربع فقط ليتغير لون الموقع كله
    accent: "#1f8f8b",
    ink: "#0e3b43",
    accentDark: "#4cc5bf",
    inkDark: "#cdeae6",
  },
  doctorPhoto: "doctor.jpg",   // صورة الطبيب: رابط أو مسار ملف (اتركها "" لإظهار مكان فارغ)
  heroPhoto: "doctor.jpg",   // صورة الواجهة الرئيسية (اتركها "" ليظهر رسم السن العائم بدلها)

  // ───────── الأقسام والأرقام ─────────
  sections: ["services", "work", "doctor", "reviews", "book", "faq"],   // ترتيب الأقسام. احذف اسم قسم لإخفائه: services, work, doctor, reviews, book, faq
  facts: [   // أرقام الواجهة: [الرقم, الرمز]. أسماؤها في T تحت factLabels
    [12, "+"],
    [4000, "+"],
    [100, "%"],
  ],

  // ───────── أعمالنا (قبل / بعد) ─────────
  cases: [   // بطاقات قبل/بعد بنفس ترتيب T.works. الصور في مجلد img: استبدلها بصور مرضاك الحقيقية (بموافقتهم) بنفس الأسماء. احذف photoBefore و photoAfter لإظهار رسم توضيحي
    {skin:"#f0c9a8", lip:"#c9606a", before:{c:"#cdb465"}, after:{c:"#ffffff"}, photoBefore:"img/case1-before.jpg", photoAfter:"img/case1-after.jpg"},
    {skin:"#d9a07a", lip:"#b0505a", before:{c:"#f1eddc", gap:3, rot:[-8, 6, -12, 0, 0, 10, -6, 9], dy:[4, -3, 6, 0, 0, -4, 5, -2]}, after:{c:"#ffffff"}, photoBefore:"img/case2-before.jpg", photoAfter:"img/case2-after.jpg"},
    {skin:"#8d5a3b", lip:"#7a3340", before:{c:"#efe9d6", miss:[2]}, after:{c:"#ffffff"}, photoBefore:"img/case3-before.jpg", photoAfter:"img/case3-after.jpg"},
    {skin:"#e6b48e", lip:"#c4575f", before:{c:"#e8e2cc", short:[3, 4], rot:[0, 0, 0, 5, -5, 0, 0, 0]}, after:{c:"#ffffff"}, photoBefore:"img/case4-before.jpg", photoAfter:"img/case4-after.jpg"},
  ],
};

/* ============ 2) النصوص لكل لغة (T) ============ */
const T = {
  /* ─────────────── العربية (ar) ─────────────── */
  ar: {
    // ───────── اللغة والعلامة ─────────
    dir: "rtl",   // rtl للعربية و ltr للغات الأخرى
    label: "العربية",   // اسم اللغة في الزر
    brand: "د. كريم بن علي",   // الاسم في الشعار
    city: "الجزائر العاصمة",   // المدينة
    address: "12 شارع ديدوش مراد، الجزائر الوسطى",   // العنوان

    // ───────── القائمة والأزرار ─────────
    nav: {   // عناوين قائمة التنقل
      services: "خدماتنا",
      work: "أعمالنا",
      doctor: "الطبيب",
      reviews: "آراء المرضى",
      book: "الحجز",
      faq: "أسئلة شائعة",
    },
    call: "اتصل الآن",   // زر الاتصال
    menu: "القائمة",   // تسمية زر القائمة (للجوال)
    whatsapp: "واتساب",   // زر واتساب
    book: "احجز موعدك",   // زر الحجز وعنوان قسم الحجز

    // ───────── الواجهة الرئيسية (الهيرو) ─────────
    eyebrow: "عيادة أسنان متكاملة · الجزائر العاصمة",   // شارة صغيرة فوق العنوان الرئيسي
    h1: "ابتسامة سليمة، بدون ألم وبدون مفاجآت في الفاتورة",   // العنوان الرئيسي الكبير
    sub: "عيادة أسنان في قلب الجزائر العاصمة. نشرح لك التشخيص والتكلفة قبل أي علاج، ونحترم موعدك.",   // الجملة التوضيحية تحت العنوان
    factLabels: ["سنة خبرة", "مريض عولج", "أدوات معقمة"],   // وصف الأرقام الثلاثة (بنفس ترتيب facts)

    // ───────── عوامل الثقة (شريط تحت الواجهة الرئيسية) ─────────
    trust: [
      ["تعقيم صارم", "أدوات معقمة وفق بروتوكول واضح."],
      ["سعر واضح", "نشرح التكلفة قبل أي علاج."],
      ["مواعيد دقيقة", "نحترم وقتك ولا نؤخّرك."],
      ["متابعة بعد العلاج", "نطمئن عليك ونجيب عن أسئلتك."],
    ],   // 4 عناصر: [العنوان, الوصف]. اجعلها تعكس واقع العيادة فقط

    // ───────── الخدمات ─────────
    svcLead: "علاج كامل للأسنان في مكان واحد، وخطة علاج واضحة قبل البدء.",   // جملة تحت عنوان الخدمات
    services: [   // كل خدمة: [الاسم, الوصف]. تظهر أيضاً في قائمة الحجز
      ["فحص وتنظيف", "فحص شامل وإزالة الجير وتلميع الأسنان."],
      ["علاج الجذور", "علاج العصب بأجهزة حديثة وبجلسات قليلة."],
      ["زرع الأسنان", "تعويض ثابت للأسنان المفقودة بنتيجة طبيعية."],
      ["تقويم الأسنان", "تقويم معدني أو شفاف حسب حالتك وميزانيتك."],
      ["تبييض الأسنان", "ابتسامة أفتح في جلسة واحدة تحت إشراف الطبيب."],
      ["طب أسنان الأطفال", "فحص ومتابعة بأسلوب هادئ يزيل خوف الصغار."],
    ],

    // ───────── أعمالنا (قبل / بعد) ─────────
    workLead: "حرّك الخط العمودي لمقارنة الحالة قبل العلاج وبعده.",   // جملة تحت عنوان أعمالنا
    before: "قبل",   // تسمية "قبل"
    after: "بعد",   // تسمية "بعد"
    drag: "اسحب للمقارنة",   // عبارة الإرشاد للسحب
    works: [
      ["تبييض الأسنان", "ابتسامة أفتح بدرجات في جلسة واحدة."],
      ["تقويم الأسنان", "تصحيح ازدحام الأسنان وتشوهها بالتقويم."],
      ["زرع الأسنان", "تعويض الأسنان المفقودة بنتيجة طبيعية."],
      ["ترميم الأسنان", "ابتسامة جديدة بإعادة شكل الأسنان المتآكلة."],
    ],   // عنوان ووصف كل بطاقة: [العنوان, الوصف] بنفس ترتيب cases

    // ───────── الطبيب ─────────
    doc: {   // بيانات الطبيب: الاسم، النبذة، الشهادات (points)، نص مكان الصورة
      name: "الدكتور كريم بن علي",
      bio: "جراح أسنان خريج كلية الطب بالجزائر، متخصص في زرع الأسنان وتجميل الابتسامة، ويتابع تكوينات دورية لتحديث تقنياته.",
      points: ["دكتوراه في طب وجراحة الأسنان", "شهادة تخصص في زرع الأسنان", "عضو في المجلس الوطني لآداب الطب"],
      photo: "ضع صورة الطبيب هنا",
    },

    // ───────── آراء المرضى ─────────
    revLead: "ما يقوله مرضانا عن تجربتهم معنا.",   // جملة تحت عنوان الآراء
    reviews: [
      ["كنت متخوفاً من علاج العصب، لكن الطبيب شرح لي كل خطوة وما شعرت بأي ألم. أنصح به بشدة.", "أمين، الجزائر الوسطى"],
      ["عيادة نظيفة ومنظمة، والموعد في وقته تماماً. عرفت السعر قبل أن نبدأ ولم تكن هناك أي مفاجأة.", "سارة، حسين داي"],
      ["ابني كان يرفض دخول عيادة الأسنان، لكنه خرج سعيداً وطلب أن يعود. شكراً على صبركم.", "نورة، بئر مراد رايس"],
    ],   // كل رأي: [النص, الاسم والحي]. هذه آراء تجريبية: استبدلها بآراء مرضاك الحقيقية بموافقتهم

    // ───────── الحجز والأوقات ─────────
    bookLead: "املأ النموذج وسيصلنا طلبك على واتساب. نؤكد الموعد بالهاتف في أقرب وقت.",   // جملة تحت عنوان الحجز
    bookSteps: ["املأ النموذج في دقيقة", "يصلنا طلبك على واتساب", "نؤكد موعدك بالهاتف"],   // خطوات الحجز الثلاث
    form: {   // عناوين حقول نموذج الحجز
      name: "الاسم الكامل",
      phone: "رقم الهاتف",
      service: "نوع الخدمة",
      day: "اليوم المفضل",
      note: "ملاحظات (اختياري)",
      send: "أرسل الطلب عبر واتساب",
    },
    msg: ["مرحباً، أريد حجز موعد.", "الاسم", "الهاتف", "الخدمة", "اليوم", "ملاحظات", "غير محدد"],   // نص رسالة واتساب: لا تغيّر الترتيب (الأول هو التحية)
    hoursTitle: "أوقات العمل",   // عنوان أوقات العمل
    hours: [   // أوقات العمل: [الأيام, الساعات]
      ["السبت إلى الأربعاء", "09:00 - 17:00"],
      ["الخميس", "09:00 - 13:00"],
      ["الجمعة", "مغلق"],
    ],
    map: "افتح الموقع في الخريطة",   // نص زر الخريطة

    // ───────── الأسئلة الشائعة ─────────
    faqLead: "إجابات سريعة قبل زيارتك الأولى.",   // جملة تحت عنوان الأسئلة
    faq: [   // كل سؤال: [السؤال, الجواب]
      ["كم يكلف الفحص الأول؟", "يحدد الطبيب السعر بعد الفحص ويشرح الخطة قبل أي علاج. اتصل بنا لمعرفة سعر الاستشارة."],
      ["هل العلاج مؤلم؟", "نستعمل التخدير الموضعي وتقنيات حديثة تقلل الألم إلى أدنى حد."],
      ["هل تتوفر الاستعجالات؟", "نعم، اتصل بنا في أوقات العمل وسنحاول إيجاد موعد في نفس اليوم."],
      ["ماذا أحضر في الزيارة الأولى؟", "بطاقة التعريف، وصور الأشعة والتحاليل السابقة، وقائمة بأدويتك الحالية."],
    ],
  },

  /* ─────────────── الفرنسية (fr) ─────────────── */
  fr: {
    // ───────── اللغة والعلامة ─────────
    dir: "ltr",   // rtl للعربية و ltr للغات الأخرى
    label: "Français",   // اسم اللغة في الزر
    brand: "Dr Karim Benali",   // الاسم في الشعار
    city: "Alger",   // المدينة
    address: "12 rue Didouche Mourad, Alger-Centre",   // العنوان

    // ───────── القائمة والأزرار ─────────
    nav: {   // عناوين قائمة التنقل
      services: "Soins",
      work: "Réalisations",
      doctor: "Le praticien",
      reviews: "Avis",
      book: "Rendez-vous",
      faq: "Questions",
    },
    call: "Appeler",   // زر الاتصال
    menu: "Menu",   // تسمية زر القائمة (للجوال)
    whatsapp: "WhatsApp",   // زر واتساب
    book: "Prendre rendez-vous",   // زر الحجز وعنوان قسم الحجز

    // ───────── الواجهة الرئيسية (الهيرو) ─────────
    eyebrow: "Cabinet dentaire complet · Alger",   // شارة صغيرة فوق العنوان الرئيسي
    h1: "Un sourire en bonne santé, sans douleur et sans mauvaise surprise",   // العنوان الرئيسي الكبير
    sub: "Cabinet dentaire au cœur d’Alger. Nous vous expliquons le diagnostic et le coût avant tout soin, et nous respectons votre heure de rendez-vous.",   // الجملة التوضيحية تحت العنوان
    factLabels: ["ans d’expérience", "patients soignés", "instruments stérilisés"],   // وصف الأرقام الثلاثة (بنفس ترتيب facts)

    // ───────── عوامل الثقة (شريط تحت الواجهة الرئيسية) ─────────
    trust: [
      ["Stérilisation rigoureuse", "Instruments stérilisés selon un protocole strict."],
      ["Tarif clair", "Le coût est expliqué avant tout soin."],
      ["Rendez-vous respectés", "Nous respectons votre temps."],
      ["Suivi après soin", "Nous prenons de vos nouvelles et répondons à vos questions."],
    ],   // 4 عناصر: [العنوان, الوصف]. اجعلها تعكس واقع العيادة فقط

    // ───────── الخدمات ─────────
    svcLead: "Tous vos soins dentaires au même endroit, avec un plan de traitement clair avant de commencer.",   // جملة تحت عنوان الخدمات
    services: [   // كل خدمة: [الاسم, الوصف]. تظهر أيضاً في قائمة الحجز
      ["Examen et détartrage", "Bilan complet, détartrage et polissage."],
      ["Traitement de canal", "Dévitalisation avec du matériel moderne, en peu de séances."],
      ["Implants dentaires", "Remplacement fixe des dents manquantes, résultat naturel."],
      ["Orthodontie", "Appareils métalliques ou transparents selon votre cas et votre budget."],
      ["Blanchiment", "Un sourire plus clair en une séance, sous contrôle du praticien."],
      ["Dentisterie pédiatrique", "Un suivi tout en douceur pour rassurer les enfants."],
    ],

    // ───────── أعمالنا (قبل / بعد) ─────────
    workLead: "Faites glisser la barre verticale pour comparer l’état avant et après le soin.",   // جملة تحت عنوان أعمالنا
    before: "Avant",   // تسمية "قبل"
    after: "Après",   // تسمية "بعد"
    drag: "Faites glisser pour comparer",   // عبارة الإرشاد للسحب
    works: [
      ["Blanchiment", "Un sourire plus clair de plusieurs teintes en une séance."],
      ["Orthodontie", "Correction des dents chevauchées et mal alignées par appareil."],
      ["Implant dentaire", "Des dents manquantes remplacées, résultat naturel."],
      ["Restauration", "Un nouveau sourire en redonnant forme aux dents usées."],
    ],   // عنوان ووصف كل بطاقة: [العنوان, الوصف] بنفس ترتيب cases

    // ───────── الطبيب ─────────
    doc: {   // بيانات الطبيب: الاسم، النبذة، الشهادات (points)، نص مكان الصورة
      name: "Dr Karim Benali",
      bio: "Chirurgien-dentiste diplômé de la faculté de médecine d’Alger, spécialisé en implantologie et esthétique du sourire. Il suit des formations régulières pour actualiser ses techniques.",
      points: ["Doctorat en chirurgie dentaire", "Certificat de spécialité en implantologie", "Membre du Conseil national de déontologie médicale"],
      photo: "Ajoutez la photo du praticien",
    },

    // ───────── آراء المرضى ─────────
    revLead: "Ce que nos patients disent de leur expérience.",   // جملة تحت عنوان الآراء
    reviews: [
      ["J’avais peur du traitement de canal, mais le docteur m’a expliqué chaque étape et je n’ai ressenti aucune douleur. Je recommande vivement.", "Amine, Alger-Centre"],
      ["Cabinet propre et bien organisé, rendez-vous respecté à la minute. Le tarif m’a été annoncé avant de commencer, sans mauvaise surprise.", "Sara, Hussein Dey"],
      ["Mon fils refusait d’entrer chez le dentiste, il est ressorti content et a demandé à revenir. Merci pour votre patience.", "Noura, Bir Mourad Raïs"],
    ],   // كل رأي: [النص, الاسم والحي]. هذه آراء تجريبية: استبدلها بآراء مرضاك الحقيقية بموافقتهم

    // ───────── الحجز والأوقات ─────────
    bookLead: "Remplissez le formulaire : votre demande nous arrive sur WhatsApp. Nous confirmons le rendez-vous par téléphone rapidement.",   // جملة تحت عنوان الحجز
    bookSteps: ["Remplissez le formulaire en une minute", "Votre demande arrive sur WhatsApp", "Nous confirmons par téléphone"],   // خطوات الحجز الثلاث
    form: {   // عناوين حقول نموذج الحجز
      name: "Nom complet",
      phone: "Téléphone",
      service: "Type de soin",
      day: "Jour souhaité",
      note: "Remarques (facultatif)",
      send: "Envoyer par WhatsApp",
    },
    msg: ["Bonjour, je souhaite prendre rendez-vous.", "Nom", "Téléphone", "Soin", "Jour", "Remarques", "Non précisé"],   // نص رسالة واتساب: لا تغيّر الترتيب (الأول هو التحية)
    hoursTitle: "Horaires d’ouverture",   // عنوان أوقات العمل
    hours: [   // أوقات العمل: [الأيام, الساعات]
      ["Samedi au mercredi", "09:00 - 17:00"],
      ["Jeudi", "09:00 - 13:00"],
      ["Vendredi", "Fermé"],
    ],
    map: "Ouvrir dans la carte",   // نص زر الخريطة

    // ───────── الأسئلة الشائعة ─────────
    faqLead: "Des réponses rapides avant votre première visite.",   // جملة تحت عنوان الأسئلة
    faq: [   // كل سؤال: [السؤال, الجواب]
      ["Combien coûte la première consultation ?", "Le praticien fixe le tarif après l’examen et explique le plan de traitement avant tout soin. Appelez-nous pour connaître le prix de la consultation."],
      ["Les soins sont-ils douloureux ?", "Nous utilisons l’anesthésie locale et des techniques modernes pour limiter la douleur au minimum."],
      ["Prenez-vous les urgences ?", "Oui. Appelez-nous pendant les heures d’ouverture, nous essayons de vous recevoir le jour même."],
      ["Que dois-je apporter lors de ma première visite ?", "Votre pièce d’identité, vos radios et analyses précédentes, et la liste de vos médicaments."],
    ],
  },

  /* ─────────────── الإنجليزية (en) ─────────────── */
  en: {
    // ───────── اللغة والعلامة ─────────
    dir: "ltr",   // rtl للعربية و ltr للغات الأخرى
    label: "English",   // اسم اللغة في الزر
    brand: "Dr. Karim Benali",   // الاسم في الشعار
    city: "Algiers",   // المدينة
    address: "12 Didouche Mourad St, Algiers Centre",   // العنوان

    // ───────── القائمة والأزرار ─────────
    nav: {   // عناوين قائمة التنقل
      services: "Treatments",
      work: "Our work",
      doctor: "Our dentist",
      reviews: "Reviews",
      book: "Booking",
      faq: "FAQ",
    },
    call: "Call now",   // زر الاتصال
    menu: "Menu",   // تسمية زر القائمة (للجوال)
    whatsapp: "WhatsApp",   // زر واتساب
    book: "Book an appointment",   // زر الحجز وعنوان قسم الحجز

    // ───────── الواجهة الرئيسية (الهيرو) ─────────
    eyebrow: "Complete dental care · Algiers",   // شارة صغيرة فوق العنوان الرئيسي
    h1: "A healthy smile, with no pain and no billing surprises",   // العنوان الرئيسي الكبير
    sub: "A dental clinic in the heart of Algiers. We explain the diagnosis and the cost before any treatment, and we respect your appointment time.",   // الجملة التوضيحية تحت العنوان
    factLabels: ["years of experience", "patients treated", "sterilized instruments"],   // وصف الأرقام الثلاثة (بنفس ترتيب facts)

    // ───────── عوامل الثقة (شريط تحت الواجهة الرئيسية) ─────────
    trust: [
      ["Strict sterilization", "Instruments sterilized under a clear protocol."],
      ["Clear pricing", "We explain the cost before any treatment."],
      ["On-time visits", "We respect your time."],
      ["Follow-up care", "We check in and answer your questions."],
    ],   // 4 عناصر: [العنوان, الوصف]. اجعلها تعكس واقع العيادة فقط

    // ───────── الخدمات ─────────
    svcLead: "All your dental care in one place, with a clear treatment plan before we start.",   // جملة تحت عنوان الخدمات
    services: [   // كل خدمة: [الاسم, الوصف]. تظهر أيضاً في قائمة الحجز
      ["Check-up and cleaning", "Full exam, scaling and polishing."],
      ["Root canal treatment", "Modern equipment and as few visits as possible."],
      ["Dental implants", "A fixed replacement for missing teeth with a natural result."],
      ["Orthodontics", "Metal or clear braces to suit your case and budget."],
      ["Teeth whitening", "A brighter smile in one session, supervised by the dentist."],
      ["Children’s dentistry", "Gentle care that helps little ones feel at ease."],
    ],

    // ───────── أعمالنا (قبل / بعد) ─────────
    workLead: "Drag the vertical bar to compare each case before and after treatment.",   // جملة تحت عنوان أعمالنا
    before: "Before",   // تسمية "قبل"
    after: "After",   // تسمية "بعد"
    drag: "Drag to compare",   // عبارة الإرشاد للسحب
    works: [
      ["Teeth whitening", "Several shades brighter in a single session."],
      ["Orthodontics", "Crowded, misaligned teeth corrected with braces."],
      ["Dental implant", "Missing teeth replaced with a natural result."],
      ["Restoration", "A new smile by rebuilding worn teeth."],
    ],   // عنوان ووصف كل بطاقة: [العنوان, الوصف] بنفس ترتيب cases

    // ───────── الطبيب ─────────
    doc: {   // بيانات الطبيب: الاسم، النبذة، الشهادات (points)، نص مكان الصورة
      name: "Dr. Karim Benali",
      bio: "A dental surgeon trained at the Algiers faculty of medicine, specialized in implants and smile design. He takes regular courses to keep his techniques up to date.",
      points: ["Doctorate in dental surgery", "Specialty certificate in implantology", "Member of the National Medical Ethics Council"],
      photo: "Add the dentist’s photo here",
    },

    // ───────── آراء المرضى ─────────
    revLead: "What our patients say about their experience.",   // جملة تحت عنوان الآراء
    reviews: [
      ["I was nervous about my root canal, but the dentist explained every step and I felt no pain. Highly recommended.", "Amine, Algiers Centre"],
      ["A clean, well-run clinic and my appointment started right on time. I was given the price upfront, no surprises.", "Sara, Hussein Dey"],
      ["My son refused to go near a dentist, yet he left happy and asked to come back. Thank you for your patience.", "Noura, Bir Mourad Raïs"],
    ],   // كل رأي: [النص, الاسم والحي]. هذه آراء تجريبية: استبدلها بآراء مرضاك الحقيقية بموافقتهم

    // ───────── الحجز والأوقات ─────────
    bookLead: "Fill in the form and your request reaches us on WhatsApp. We confirm the appointment by phone shortly after.",   // جملة تحت عنوان الحجز
    bookSteps: ["Fill in the form in a minute", "Your request reaches us on WhatsApp", "We confirm by phone"],   // خطوات الحجز الثلاث
    form: {   // عناوين حقول نموذج الحجز
      name: "Full name",
      phone: "Phone number",
      service: "Treatment",
      day: "Preferred day",
      note: "Notes (optional)",
      send: "Send via WhatsApp",
    },
    msg: ["Hello, I would like to book an appointment.", "Name", "Phone", "Treatment", "Day", "Notes", "Not specified"],   // نص رسالة واتساب: لا تغيّر الترتيب (الأول هو التحية)
    hoursTitle: "Opening hours",   // عنوان أوقات العمل
    hours: [   // أوقات العمل: [الأيام, الساعات]
      ["Saturday to Wednesday", "09:00 - 17:00"],
      ["Thursday", "09:00 - 13:00"],
      ["Friday", "Closed"],
    ],
    map: "Open in Maps",   // نص زر الخريطة

    // ───────── الأسئلة الشائعة ─────────
    faqLead: "Quick answers before your first visit.",   // جملة تحت عنوان الأسئلة
    faq: [   // كل سؤال: [السؤال, الجواب]
      ["How much is the first consultation?", "The dentist sets the price after the exam and explains the plan before any treatment. Call us for the consultation fee."],
      ["Is treatment painful?", "We use local anesthesia and modern techniques to keep discomfort to a minimum."],
      ["Do you take emergencies?", "Yes. Call us during opening hours and we will try to see you the same day."],
      ["What should I bring to my first visit?", "Your ID, previous X-rays and test results, and a list of your current medication."],
    ],
  },
};
