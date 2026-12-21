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
