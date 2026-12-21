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
  phone: "0555 00 00 00",   // رقم الهاتف كما يظهر في الموقع
  whatsapp: "213555000000",   // رقم واتساب بالصيغة الدولية بدون + وبدون صفر في البداية (مثال الجزائر: 213555000000)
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
  doctorPhoto: "",   // صورة الطبيب: رابط أو مسار ملف (اتركها "" لإظهار مكان فارغ)

  // ───────── الأقسام والأرقام ─────────
  sections: ["services", "work", "doctor", "reviews", "book", "faq"],   // ترتيب الأقسام. احذف اسم قسم لإخفائه: services, work, doctor, reviews, book, faq
  facts: [   // أرقام الواجهة: [الرقم, الرمز]. أسماؤها في T تحت factLabels
    [12, "+"],
    [4000, "+"],
    [100, "%"],
  ],

  // ───────── أعمالنا (قبل / بعد) ─────────
  cases: [   // بطاقات قبل/بعد بنفس ترتيب T.works. للصور الحقيقية أضف photoBefore و photoAfter (رابط) معاً داخل الحالة
    {skin:"#f0c9a8", lip:"#c9606a", before:{c:"#cdb465"}, after:{c:"#ffffff"}},
    {skin:"#d9a07a", lip:"#b0505a", before:{c:"#f1eddc", gap:3, rot:[-8, 6, -12, 0, 0, 10, -6, 9], dy:[4, -3, 6, 0, 0, -4, 5, -2]}, after:{c:"#ffffff"}},
    {skin:"#8d5a3b", lip:"#7a3340", before:{c:"#efe9d6", miss:[2]}, after:{c:"#ffffff"}},
    {skin:"#e6b48e", lip:"#c4575f", before:{c:"#e8e2cc", short:[3, 4], rot:[0, 0, 0, 5, -5, 0, 0, 0]}, after:{c:"#ffffff"}},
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
    h1: "ابتسامة سليمة، بدون ألم وبدون مفاجآت في الفاتورة",   // العنوان الرئيسي الكبير
    sub: "عيادة أسنان في قلب الجزائر العاصمة. نشرح لك التشخيص والتكلفة قبل أي علاج، ونحترم موعدك.",   // الجملة التوضيحية تحت العنوان
    factLabels: ["سنة خبرة", "مريض عولج", "أدوات معقمة"],   // وصف الأرقام الثلاثة (بنفس ترتيب facts)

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
    works: [   // عنوان ووصف كل بطاقة: [العنوان, الوصف] بنفس ترتيب cases
      ["تبييض الأسنان", "ابتسامة أفتح بدرجات في جلسة واحدة."],
      ["تقويم الأسنان", "أسنان متراصة ومنتظمة بعد العلاج."],
      ["زرع الأسنان", "تعويض سن مفقود بنتيجة طبيعية."],
      ["ترميم الأسنان", "إعادة شكل الأسنان المتآكلة وطولها."],
    ],

    // ───────── الطبيب ─────────
    doc: {   // بيانات الطبيب: الاسم، النبذة، الشهادات (points)، نص مكان الصورة
      name: "الدكتور كريم بن علي",
      bio: "جراح أسنان خريج كلية الطب بالجزائر، متخصص في زرع الأسنان وتجميل الابتسامة، ويتابع تكوينات دورية لتحديث تقنياته.",
      points: ["دكتوراه في طب وجراحة الأسنان", "شهادة تخصص في زرع الأسنان", "عضو في المجلس الوطني لآداب الطب"],
      photo: "ضع صورة الطبيب هنا",
    },

    // ───────── آراء المرضى ─────────
    revLead: "استبدل هذه الآراء بتقييمات حقيقية بعد موافقة أصحابها.",   // جملة تحت عنوان الآراء
    reviews: [   // كل رأي: [النص, الاسم والحي]
      ["علاج بدون ألم، والطبيب شرح لي كل خطوة قبل أن يبدأ.", "أمين، الجزائر الوسطى"],
      ["احترام تام للمواعيد ونظافة ممتازة.", "سارة، حسين داي"],
      ["ابني كان يخاف من الطبيب، وخرج يطلب الرجوع.", "نورة، بئر مراد رايس"],
    ],

    // ───────── الحجز والأوقات ─────────
    bookLead: "املأ النموذج وسيصلنا طلبك على واتساب. نؤكد الموعد بالهاتف في أقرب وقت.",   // جملة تحت عنوان الحجز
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
    h1: "Un sourire en bonne santé, sans douleur et sans mauvaise surprise",   // العنوان الرئيسي الكبير
    sub: "Cabinet dentaire au cœur d’Alger. Nous vous expliquons le diagnostic et le coût avant tout soin, et nous respectons votre heure de rendez-vous.",   // الجملة التوضيحية تحت العنوان
    factLabels: ["ans d’expérience", "patients soignés", "instruments stérilisés"],   // وصف الأرقام الثلاثة (بنفس ترتيب facts)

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
    works: [   // عنوان ووصف كل بطاقة: [العنوان, الوصف] بنفس ترتيب cases
      ["Blanchiment", "Un sourire plus clair de plusieurs teintes en une séance."],
      ["Orthodontie", "Des dents alignées après traitement."],
      ["Implant dentaire", "Une dent manquante remplacée, résultat naturel."],
      ["Restauration", "Forme et longueur des dents retrouvées."],
    ],

    // ───────── الطبيب ─────────
    doc: {   // بيانات الطبيب: الاسم، النبذة، الشهادات (points)، نص مكان الصورة
      name: "Dr Karim Benali",
      bio: "Chirurgien-dentiste diplômé de la faculté de médecine d’Alger, spécialisé en implantologie et esthétique du sourire. Il suit des formations régulières pour actualiser ses techniques.",
      points: ["Doctorat en chirurgie dentaire", "Certificat de spécialité en implantologie", "Membre du Conseil national de déontologie médicale"],
      photo: "Ajoutez la photo du praticien",
    },

    // ───────── آراء المرضى ─────────
    revLead: "Remplacez ces avis par de vrais témoignages, avec l’accord des patients.",   // جملة تحت عنوان الآراء
    reviews: [   // كل رأي: [النص, الاسم والحي]
      ["Soin sans douleur, et le docteur m’a expliqué chaque étape avant de commencer.", "Amine, Alger-Centre"],
      ["Horaires respectés et hygiène irréprochable.", "Sara, Hussein Dey"],
      ["Mon fils avait peur du dentiste et il a demandé à revenir.", "Noura, Bir Mourad Raïs"],
    ],

    // ───────── الحجز والأوقات ─────────
    bookLead: "Remplissez le formulaire : votre demande nous arrive sur WhatsApp. Nous confirmons le rendez-vous par téléphone rapidement.",   // جملة تحت عنوان الحجز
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
    h1: "A healthy smile, with no pain and no billing surprises",   // العنوان الرئيسي الكبير
    sub: "A dental clinic in the heart of Algiers. We explain the diagnosis and the cost before any treatment, and we respect your appointment time.",   // الجملة التوضيحية تحت العنوان
    factLabels: ["years of experience", "patients treated", "sterilized instruments"],   // وصف الأرقام الثلاثة (بنفس ترتيب facts)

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
    works: [   // عنوان ووصف كل بطاقة: [العنوان, الوصف] بنفس ترتيب cases
      ["Teeth whitening", "Several shades brighter in a single session."],
      ["Orthodontics", "Straight, well-aligned teeth after treatment."],
      ["Dental implant", "A missing tooth replaced with a natural result."],
      ["Restoration", "Worn teeth rebuilt to their natural shape."],
    ],

    // ───────── الطبيب ─────────
    doc: {   // بيانات الطبيب: الاسم، النبذة، الشهادات (points)، نص مكان الصورة
      name: "Dr. Karim Benali",
      bio: "A dental surgeon trained at the Algiers faculty of medicine, specialized in implants and smile design. He takes regular courses to keep his techniques up to date.",
      points: ["Doctorate in dental surgery", "Specialty certificate in implantology", "Member of the National Medical Ethics Council"],
      photo: "Add the dentist’s photo here",
    },

    // ───────── آراء المرضى ─────────
    revLead: "Replace these with real reviews, with the patients’ permission.",   // جملة تحت عنوان الآراء
    reviews: [   // كل رأي: [النص, الاسم والحي]
      ["Painless treatment, and the dentist explained every step before starting.", "Amine, Algiers Centre"],
      ["Always on time and spotless.", "Sara, Hussein Dey"],
      ["My son was afraid of dentists and asked to come back.", "Noura, Bir Mourad Raïs"],
    ],

    // ───────── الحجز والأوقات ─────────
    bookLead: "Fill in the form and your request reaches us on WhatsApp. We confirm the appointment by phone shortly after.",   // جملة تحت عنوان الحجز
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


/* ############################################################
   ###  المحرك (ENGINE): لا تعدّل أي شيء من هذا السطر إلى النهاية  ###
   ############################################################ */

/* ===================== ENGINE: no need to edit below ===================== */
(function(){const c=CONFIG.colors||{},d={accent:"#1f8f8b",ink:"#0e3b43",accentDark:"#4cc5bf",inkDark:"#cdeae6"};
for(const k in d)c[k]=c[k]||d[k];
const s=document.createElement("style");
s.textContent=`:root{--accent:${c.accent};--ink:${c.ink}}@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--accent:${c.accentDark};--ink:${c.inkDark}}}:root[data-theme="dark"]{--accent:${c.accentDark};--ink:${c.inkDark}}`;
document.head.appendChild(s);
const m=document.querySelector('meta[name=theme-color]');if(m)m.content=c.accent})();
const {useState,useEffect,useRef}=React, html=htm.bind(React.createElement);
const reduced=()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const TEL="tel:+"+CONFIG.whatsapp, WA="https://wa.me/"+CONFIG.whatsapp;
function useInView(){
  const r=useRef(null),[v,setV]=useState(false);
  useEffect(()=>{const el=r.current;if(!el)return;
    if(!("IntersectionObserver" in window)||reduced()){setV(true);return}
    const o=new IntersectionObserver(([e])=>{if(e.isIntersecting){setV(true);o.disconnect()}},{threshold:.15});
    o.observe(el);return()=>o.disconnect()},[]);
  return [r,v];
}
function Reveal({i=0,tag="div",className="",children}){
  const [r,v]=useInView();
  return html`<${tag} ref=${r} className=${"reveal "+(v?"in ":"")+className} style=${{"--d":i*.08+"s"}}>${children}<//>`;
}
function Count({to,sym}){
  const [r,v]=useInView(),[n,setN]=useState(0);
  useEffect(()=>{if(!v)return;if(reduced()){setN(to);return}
    let s=null,id;const f=ts=>{s=s||ts;const p=Math.min((ts-s)/1400,1);setN(Math.round(to*(1-Math.pow(1-p,3))));if(p<1)id=requestAnimationFrame(f)};
    id=requestAnimationFrame(f);return()=>cancelAnimationFrame(id)},[v]);
  return html`<b ref=${r} dir="ltr" style=${{display:"inline-block"}}>${sym==="%"?n+sym:sym+n}</b>`;
}
function Sec({id,alt,title,lead,children}){
  return html`<section id=${id} className=${alt?"alt":""}><div className="wrap">
    <${Reveal}><h2>${title}</h2>${lead&&html`<p className="lead">${lead}</p>`}<//>${children}</div></section>`;
}
function Header({t,lang,setLang}){
  const [open,setOpen]=useState(false),[sc,setSc]=useState(false),[prog,setProg]=useState(0);
  useEffect(()=>{let q=false;const f=()=>{if(q)return;q=true;requestAnimationFrame(()=>{
      const h=document.documentElement,m=h.scrollHeight-h.clientHeight;
      setSc(h.scrollTop>10);setProg(m>0?h.scrollTop/m:0);q=false})};
    f();window.addEventListener("scroll",f,{passive:true});return()=>window.removeEventListener("scroll",f)},[]);
  const links=CONFIG.sections.map(id=>html`<a key=${id} href=${"#"+id} onClick=${()=>setOpen(false)}>${t.nav[id]}</a>`);
  return html`<header className=${"hd"+(sc?" sc":"")}>
    <div className="wrap nav">
      <a className="logo" href="#top">${t.brand}</a>
      <ul className="links">${CONFIG.sections.map(id=>html`<li key=${id}><a href=${"#"+id}>${t.nav[id]}</a></li>`)}</ul>
      <div className="lang" role="group" aria-label="Language">${Object.keys(T).map(k=>html`<button key=${k} aria-pressed=${k===lang} onClick=${()=>setLang(k)}>${k==="ar"?"ع":k.toUpperCase()}</button>`)}</div>
      <a className="btn" href=${TEL}>${t.call}</a>
      <button className=${"burger"+(open?" open":"")} aria-label=${t.menu} aria-expanded=${open} onClick=${()=>setOpen(!open)}><i></i><i></i><i></i></button>
    </div>
    <nav className=${"mp"+(open?" open":"")}>${links}<a className="btn" href=${TEL}>${t.call}</a></nav>
    <div className="prog" style=${{transform:`scaleX(${prog})`}}></div>
  </header>`;
}
function Hero({t}){
  return html`<section className="hero" id="top"><div className="wrap">
    <h1>${t.h1}</h1><p>${t.sub}</p>
    <div className="cta"><a className="btn" href="#book">${t.book}</a><a className="btn wa" href=${WA} target="_blank" rel="noopener">${t.whatsapp}</a></div>
    <div className="facts">${CONFIG.facts.map((f,i)=>html`<div key=${i}><${Count} to=${f[0]} sym=${f[1]}/>${t.factLabels[i]}</div>`)}</div>
  </div></section>`;
}

/* ---- Before/after: illustrated smile (used when no real photos are given) ---- */
const OPEN="M70 130 Q200 40 330 130 Q200 220 70 130Z";
function smileSVG(c,after,id){
  const s=after?c.after:c.before,col=s.c||"#fff",rot=s.rot||[],dy=s.dy||[],miss=s.miss||[],sh=s.short||[];
  let u="",l="";
  for(let i=0;i<8;i++){
    if(miss.includes(i))continue;
    const d=Math.abs(i-3.5),g=s.gap!=null?(i<s.gap?-5:5):0,x=84+34*i+g,y=74+d*d*1.6+(dy[i]||0),h=(sh.includes(i)?40:58)-d;
    u+=`<rect x="${x-16}" y="${y}" width="32" height="${h}" rx="13" fill="${col}" stroke="#0003" transform="rotate(${rot[i]||0} ${x} ${y+h/2})"/>`;
    if(s.braces)u+=`<rect x="${x-6}" y="${y+h/2-6}" width="12" height="12" rx="2" fill="#c9d1d6" stroke="#6b7780"/>`;
  }
  for(let i=0;i<8;i++){const d=Math.abs(i-3.5);l+=`<rect x="${88+32*i-14}" y="${134+d*d*1.4}" width="28" height="60" rx="11" fill="${col}" stroke="#0003"/>`}
  return `<svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><clipPath id="m${id}"><path d="${OPEN}"/></clipPath><radialGradient id="g${id}"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset="1" stop-color="#000" stop-opacity=".2"/></radialGradient></defs><rect width="400" height="250" fill="${c.skin}"/><rect width="400" height="250" fill="url(#g${id})"/><path d="${OPEN}" fill="#4a1018"/><g clip-path="url(#m${id})">${u}${l}</g><path d="${OPEN}" fill="none" stroke="${c.lip}" stroke-width="26" stroke-linejoin="round"/></svg>`;
}
function Compare({c,i,t}){
  const [p,setP]=useState(50),[dn,setDn]=useState(false),ref=useRef(null),drag=useRef(false);
  const clamp=v=>Math.max(0,Math.min(100,v));
  const mv=x=>{const r=ref.current.getBoundingClientRect();setP(clamp((x-r.left)/r.width*100))};
  const key=e=>{const d={ArrowLeft:-5,ArrowRight:5}[e.key];
    if(d){e.preventDefault();setP(v=>clamp(v+d));setDn(true)}else if(e.key==="Home")setP(0);else if(e.key==="End")setP(100)};
  const real=c.photoBefore&&c.photoAfter;
  const shot=a=>real?html`<img src=${a?c.photoAfter:c.photoBefore} alt="" draggable="false"/>`:html`<div className="shot" dangerouslySetInnerHTML=${{__html:smileSVG(c,a,i)}}/>`;
  return html`<div ref=${ref} className=${"cmp"+(dn?" touched":"")}
    onPointerDown=${e=>{ref.current.setPointerCapture(e.pointerId);drag.current=true;setDn(true);mv(e.clientX)}}
    onPointerMove=${e=>{if(drag.current)mv(e.clientX)}}
    onPointerUp=${()=>{drag.current=false}} onPointerCancel=${()=>{drag.current=false}}>
    ${shot(true)}
    <div className="top" style=${{clipPath:`inset(0 ${100-p}% 0 0)`}}>${shot(false)}</div>
    <span className="tag b" style=${{opacity:p>14?1:0}}>${t.before}</span>
    <span className="tag a" style=${{opacity:p<86?1:0}}>${t.after}</span>
    ${!dn&&html`<span className="hint">${t.drag}</span>`}
    <div className="bar" style=${{left:p+"%"}} role="slider" tabIndex="0" aria-label=${t.drag} aria-valuemin="0" aria-valuemax="100" aria-valuenow=${Math.round(p)} onKeyDown=${key}><span className="grip">‹ ›</span></div>
  </div>`;
}
const Blocks={
  work:({t,alt})=>html`<${Sec} id="work" alt=${alt} title=${t.nav.work} lead=${t.workLead}>
    <div className="grid wgrid">${(CONFIG.cases||[]).map((c,i)=>{const w=t.works[i]||["",""];return html`<${Reveal} key=${i} i=${i} className="wcard"><${Compare} c=${c} i=${i} t=${t}/><div className="cap"><h3>${w[0]}</h3><p>${w[1]}</p></div><//>`})}</div><//>`,
  services:({t,alt})=>html`<${Sec} id="services" alt=${alt} title=${t.nav.services} lead=${t.svcLead}>
    <div className="grid">${t.services.map((s,i)=>html`<${Reveal} key=${i} i=${i} className="card"><h3>${s[0]}</h3><p>${s[1]}</p><//>`)}</div><//>`,
  doctor:({t,alt})=>html`<${Sec} id="doctor" alt=${alt} title=${t.doc.name}>
    <${Reveal} className="doc"><div className="photo">${CONFIG.doctorPhoto?html`<img src=${CONFIG.doctorPhoto} alt=${t.doc.name}/>`:t.doc.photo}</div>
    <div><p className="lead" style=${{marginBottom:0}}>${t.doc.bio}</p><ul>${t.doc.points.map((p,i)=>html`<li key=${i}>${p}</li>`)}</ul></div><//><//>`,
  reviews:({t,alt})=>html`<${Sec} id="reviews" alt=${alt} title=${t.nav.reviews} lead=${t.revLead}>
    <div className="grid">${t.reviews.map((r,i)=>html`<${Reveal} key=${i} i=${i} className="card"><p style=${{color:"var(--text)",marginBottom:10}}>${r[0]}</p><small style=${{color:"var(--muted)",fontWeight:600}}>${r[1]}</small><//>`)}</div><//>`,
  book:({t,alt})=>{
    const f=t.form,m=t.msg;
    const send=e=>{e.preventDefault();const d=new FormData(e.target);
      const text=`${m[0]}\n${m[1]}: ${d.get("name")}\n${m[2]}: ${d.get("phone")}\n${m[3]}: ${d.get("service")}\n${m[4]}: ${d.get("day")||m[6]}\n${m[5]}: ${d.get("note")||"-"}`;
      window.open(WA+"?text="+encodeURIComponent(text),"_blank","noopener")};
    return html`<section id="book" className=${alt?"alt":""}><div className="wrap book">
      <${Reveal}><h2>${t.book}</h2><p className="lead">${t.bookLead}</p>
        <form onSubmit=${send}>
          <label>${f.name}<input name="name" required autoComplete="name"/></label>
          <label>${f.phone}<input name="phone" type="tel" inputMode="tel" required autoComplete="tel"/></label>
          <label>${f.service}<select name="service">${t.services.map((s,i)=>html`<option key=${i}>${s[0]}</option>`)}</select></label>
          <label>${f.day}<input name="day" type="date"/></label>
          <label>${f.note}<textarea name="note" rows="2"></textarea></label>
          <button className="btn wa" type="submit">${f.send}</button>
        </form><//>
      <${Reveal} i=${2}><h2>${t.hoursTitle}</h2>
        <table className="hours"><tbody>${t.hours.map((h,i)=>html`<tr key=${i}><td>${h[0]}</td><td>${h[1]}</td></tr>`)}</tbody></table>
        <p style=${{margin:"18px 0 12px"}}>${t.address}, ${t.city}</p>
        <a className="btn ghost" target="_blank" rel="noopener" href=${"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(CONFIG.mapQuery)}>${t.map}</a><//>
    </div></section>`},
  faq:({t,alt})=>html`<${Sec} id="faq" alt=${alt} title=${t.nav.faq} lead=${t.faqLead}>
    <div style=${{maxWidth:720}}>${t.faq.map((q,i)=>html`<${Reveal} key=${i} i=${i}><details><summary>${q[0]}</summary><p>${q[1]}</p></details><//>`)}</div><//>`
};
function App(){
  const init=()=>{let s=null;try{s=localStorage.getItem("lang")}catch(e){}
    const n=(navigator.language||"").slice(0,2);return T[s]?s:(T[n]&&!s?n:CONFIG.defaultLang)};
  const [lang,setLang]=useState(init),t=T[lang];
  useEffect(()=>{
    document.documentElement.lang=lang;document.documentElement.dir=t.dir;
    document.title=t.brand+" | "+t.city;
    try{localStorage.setItem("lang",lang)}catch(e){}
    let ld=document.getElementById("ld");if(!ld){ld=document.createElement("script");ld.type="application/ld+json";ld.id="ld";document.head.appendChild(ld)}
    ld.textContent=JSON.stringify({"@context":"https://schema.org","@type":"Dentist",name:t.brand,telephone:"+"+CONFIG.whatsapp,email:CONFIG.email,address:{"@type":"PostalAddress",streetAddress:t.address,addressLocality:t.city,addressCountry:"DZ"}});
  },[lang]);
  return html`<${React.Fragment}>
    <${Header} t=${t} lang=${lang} setLang=${setLang}/>
    <main><${Hero} t=${t}/>${CONFIG.sections.map((id,i)=>{const B=Blocks[id];return html`<${B} key=${id} t=${t} alt=${i%2===0}/>`})}</main>
    <footer><div className="wrap">
      <div><b>${t.brand}</b><br/>${t.address}, ${t.city}</div>
      <div><a href=${TEL}>${CONFIG.phone}</a><br/><a href=${"mailto:"+CONFIG.email}>${CONFIG.email}</a></div>
      <div><a href=${CONFIG.facebook} target="_blank" rel="noopener">Facebook</a><br/><a href=${CONFIG.instagram} target="_blank" rel="noopener">Instagram</a></div>
    </div></footer>
    <div className="fab"><a href=${WA} target="_blank" rel="noopener" style=${{background:"var(--wa)"}} aria-label=${t.whatsapp}>✆</a><a href=${TEL} style=${{background:"var(--accent)",color:"var(--accent-ink)"}} aria-label=${t.call}>☎</a></div>
  <//>`;
}
ReactDOM.createRoot(document.getElementById("root")).render(html`<${App}/>`);

/* ===================== VISUAL EFFECTS ===================== */
/* enhance.js — loaded AFTER script.js. Delete this file + its <script> tag to revert. */
(()=>{
const root=document.documentElement,
  rm=matchMedia("(prefers-reduced-motion: reduce)").matches,
  fine=matchMedia("(pointer: fine)").matches,
  vt=fn=>document.startViewTransition&&!rm?document.startViewTransition(fn):fn();

/* 1) Theme toggle (light/dark), remembered */
try{const s=localStorage.getItem("theme");if(s)root.dataset.theme=s}catch(e){}
const tt=document.createElement("button");
tt.className="tt";tt.type="button";tt.textContent="◐";tt.setAttribute("aria-label","Theme");
tt.onclick=()=>{
  const dark=root.dataset.theme?root.dataset.theme==="dark":matchMedia("(prefers-color-scheme: dark)").matches;
  const n=dark?"light":"dark";
  vt(()=>{root.dataset.theme=n});
  try{localStorage.setItem("theme",n)}catch(e){}
};
document.body.appendChild(tt);

/* 2) Smooth cross-fade when switching language (RTL <-> LTR) */
document.addEventListener("click",e=>{
  if(e.target.closest(".lang button"))vt(()=>new Promise(r=>setTimeout(r,80)));
},true);

/* 3) Pointer effects: card spotlight + 3D tilt, magnetic buttons */
if(fine&&!rm){
  document.addEventListener("pointermove",e=>{
    const c=e.target.closest(".card,details");
    if(c){
      const r=c.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
      c.style.setProperty("--mx",x+"px");c.style.setProperty("--my",y+"px");
      if(c.classList.contains("card")){
        c.classList.add("tilt");
        c.style.setProperty("--ry",(x/r.width-.5)*10+"deg");
        c.style.setProperty("--rx",(.5-y/r.height)*10+"deg");
        c.style.setProperty("--lift","-4px");
      }
    }
    const b=e.target.closest(".btn");
    if(b){
      const r=b.getBoundingClientRect();
      b.style.setProperty("--tx",(e.clientX-r.left-r.width/2)*.2+"px");
      b.style.setProperty("--ty",(e.clientY-r.top-r.height/2)*.3+"px");
    }
  });
  document.addEventListener("pointerout",e=>{
    const c=e.target.closest(".card");
    if(c&&!c.contains(e.relatedTarget))["--rx","--ry","--lift"].forEach(p=>c.style.removeProperty(p));
    const b=e.target.closest(".btn");
    if(b&&!b.contains(e.relatedTarget)){b.style.removeProperty("--tx");b.style.removeProperty("--ty")}
  });
}

/* 4) Particle network (canvas), paused when the tab is hidden */
if(!rm){
  const cv=document.createElement("canvas");
  cv.className="fx";cv.setAttribute("aria-hidden","true");document.body.prepend(cv);
  const x=cv.getContext("2d");
  let W,H,D,P=[],col="#1f8f8b",tick=0,run=true;
  const size=()=>{
    D=Math.min(devicePixelRatio||1,2);
    W=cv.width=innerWidth*D;H=cv.height=innerHeight*D;
    const n=Math.min(70,Math.round(innerWidth/18));
    P=Array.from({length:n},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35*D,vy:(Math.random()-.5)*.35*D,r:(Math.random()*1.6+.6)*D}));
  };
  const frame=()=>{
    if(!run)return;
    if(tick++%30===0)col=getComputedStyle(root).getPropertyValue("--accent").trim()||col;
    x.clearRect(0,0,W,H);x.fillStyle=x.strokeStyle=col;
    const L=140*D;
    for(let i=0;i<P.length;i++){
      const p=P[i];p.x+=p.vx;p.y+=p.vy;
      if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
      x.globalAlpha=.5;x.beginPath();x.arc(p.x,p.y,p.r,0,6.283);x.fill();
      for(let j=i+1;j<P.length;j++){
        const q=P[j],d=Math.hypot(p.x-q.x,p.y-q.y);
        if(d<L){x.globalAlpha=(1-d/L)*.22;x.lineWidth=D;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke()}
      }
    }
    requestAnimationFrame(frame);
  };
  size();addEventListener("resize",size);
  document.addEventListener("visibilitychange",()=>{run=!document.hidden;if(run)frame()});
  frame();
}

/* 5) After React renders: floating tooth in hero + scroll-spy for the nav */
const TOOTH=`<svg class="tooth" viewBox="0 0 64 64" aria-hidden="true">
<defs><linearGradient id="tg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#e6f4f2"/><stop offset="1" style="stop-color:color-mix(in oklab,var(--accent) 40%,white)"/></linearGradient></defs>
<path d="M32 6c-8 0-12 3-18 3-6 0-8 6-8 12 0 8 4 12 5 22 1 8 3 22 9 22 5 0 4-16 12-16s7 16 12 16c6 0 8-14 9-22 1-10 5-14 5-22 0-6-2-12-8-12-6 0-10-3-18-3z" fill="url(#tg)" style="stroke:var(--accent)" stroke-opacity=".35" stroke-width="1"/>
<path d="M17 16c3-3 7-3 10-2" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".9"/>
<path class="sp" d="M54 8l1.6 4.4L60 14l-4.4 1.6L54 20l-1.6-4.4L48 14l4.4-1.6z" style="fill:var(--accent)"/>
<path class="sp" d="M8 36l1.2 3.2L12.4 40.4 9.2 41.6 8 44.8 6.8 41.6 3.6 40.4 6.8 39.2z" style="fill:var(--accent)"/>
<path class="sp" d="M50 40l1 2.6 2.6 1-2.6 1-1 2.6-1-2.6-2.6-1 2.6-1z" fill="#fff"/></svg>`;
const ready=()=>{
  const w=document.querySelector(".hero .wrap");
  if(!w)return requestAnimationFrame(ready);
  w.insertAdjacentHTML("beforeend",TOOTH);
  const io=new IntersectionObserver(es=>es.forEach(e=>{
    if(!e.isIntersecting)return;
    document.querySelectorAll(".links a").forEach(a=>a.toggleAttribute("aria-current",a.getAttribute("href")==="#"+e.target.id));
  }),{rootMargin:"-45% 0px -50% 0px"});
  document.querySelectorAll("main section[id]").forEach(s=>io.observe(s));
};
ready();
})();

