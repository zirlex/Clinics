/* ============ 1) CLINIC DATA (same for all languages) ============ */
const CONFIG = {
  defaultLang: "ar",
  phone: "0555 00 00 00",
  whatsapp: "213555000000",          // international format, no + and no leading 0
  email: "contact@exemple.dz",
  mapQuery: "Dentiste Didouche Mourad Alger",
  facebook: "https://facebook.com/",
  instagram: "https://instagram.com/",
  doctorPhoto: "",                   // paste a data: URI, or a path when hosted on your own server
  sections: ["services", "doctor", "reviews", "book", "faq"],   // reorder or remove sections here
  facts: [[12, "+"], [4000, "+"], [100, "%"]]                   // [number, symbol]; labels are in T
};

/* ============ 2) TEXT PER LANGUAGE (keep the same order in ar / fr / en) ============ */
const T = {
ar: { dir:"rtl", label:"العربية", brand:"د. كريم بن علي", city:"الجزائر العاصمة",
  address:"12 شارع ديدوش مراد، الجزائر الوسطى",
  nav:{services:"خدماتنا",doctor:"الطبيب",reviews:"آراء المرضى",book:"الحجز",faq:"أسئلة شائعة"},
  call:"اتصل الآن", menu:"القائمة", whatsapp:"واتساب", book:"احجز موعدك",
  h1:"ابتسامة سليمة، بدون ألم وبدون مفاجآت في الفاتورة",
  sub:"عيادة أسنان في قلب الجزائر العاصمة. نشرح لك التشخيص والتكلفة قبل أي علاج، ونحترم موعدك.",
  factLabels:["سنة خبرة","مريض عولج","أدوات معقمة"],
  svcLead:"علاج كامل للأسنان في مكان واحد، وخطة علاج واضحة قبل البدء.",
  services:[["فحص وتنظيف","فحص شامل وإزالة الجير وتلميع الأسنان."],["علاج الجذور","علاج العصب بأجهزة حديثة وبجلسات قليلة."],["زرع الأسنان","تعويض ثابت للأسنان المفقودة بنتيجة طبيعية."],["تقويم الأسنان","تقويم معدني أو شفاف حسب حالتك وميزانيتك."],["تبييض الأسنان","ابتسامة أفتح في جلسة واحدة تحت إشراف الطبيب."],["طب أسنان الأطفال","فحص ومتابعة بأسلوب هادئ يزيل خوف الصغار."]],
  doc:{name:"الدكتور كريم بن علي",bio:"جراح أسنان خريج كلية الطب بالجزائر، متخصص في زرع الأسنان وتجميل الابتسامة، ويتابع تكوينات دورية لتحديث تقنياته.",points:["دكتوراه في طب وجراحة الأسنان","شهادة تخصص في زرع الأسنان","عضو في المجلس الوطني لآداب الطب"],photo:"ضع صورة الطبيب هنا"},
  revLead:"استبدل هذه الآراء بتقييمات حقيقية بعد موافقة أصحابها.",
  reviews:[["علاج بدون ألم، والطبيب شرح لي كل خطوة قبل أن يبدأ.","أمين، الجزائر الوسطى"],["احترام تام للمواعيد ونظافة ممتازة.","سارة، حسين داي"],["ابني كان يخاف من الطبيب، وخرج يطلب الرجوع.","نورة، بئر مراد رايس"]],
  bookLead:"املأ النموذج وسيصلنا طلبك على واتساب. نؤكد الموعد بالهاتف في أقرب وقت.",
  form:{name:"الاسم الكامل",phone:"رقم الهاتف",service:"نوع الخدمة",day:"اليوم المفضل",note:"ملاحظات (اختياري)",send:"أرسل الطلب عبر واتساب"},
  msg:["مرحباً، أريد حجز موعد.","الاسم","الهاتف","الخدمة","اليوم","ملاحظات","غير محدد"],
  hoursTitle:"أوقات العمل", hours:[["السبت إلى الأربعاء","09:00 - 17:00"],["الخميس","09:00 - 13:00"],["الجمعة","مغلق"]],
  map:"افتح الموقع في الخريطة",
  faqLead:"إجابات سريعة قبل زيارتك الأولى.",
  faq:[["كم يكلف الفحص الأول؟","يحدد الطبيب السعر بعد الفحص ويشرح الخطة قبل أي علاج. اتصل بنا لمعرفة سعر الاستشارة."],["هل العلاج مؤلم؟","نستعمل التخدير الموضعي وتقنيات حديثة تقلل الألم إلى أدنى حد."],["هل تتوفر الاستعجالات؟","نعم، اتصل بنا في أوقات العمل وسنحاول إيجاد موعد في نفس اليوم."],["ماذا أحضر في الزيارة الأولى؟","بطاقة التعريف، وصور الأشعة والتحاليل السابقة، وقائمة بأدويتك الحالية."]]},
fr: { dir:"ltr", label:"Français", brand:"Dr Karim Benali", city:"Alger",
  address:"12 rue Didouche Mourad, Alger-Centre",
  nav:{services:"Soins",doctor:"Le praticien",reviews:"Avis",book:"Rendez-vous",faq:"Questions"},
  call:"Appeler", menu:"Menu", whatsapp:"WhatsApp", book:"Prendre rendez-vous",
  h1:"Un sourire en bonne santé, sans douleur et sans mauvaise surprise",
  sub:"Cabinet dentaire au cœur d’Alger. Nous vous expliquons le diagnostic et le coût avant tout soin, et nous respectons votre heure de rendez-vous.",
  factLabels:["ans d’expérience","patients soignés","instruments stérilisés"],
  svcLead:"Tous vos soins dentaires au même endroit, avec un plan de traitement clair avant de commencer.",
  services:[["Examen et détartrage","Bilan complet, détartrage et polissage."],["Traitement de canal","Dévitalisation avec du matériel moderne, en peu de séances."],["Implants dentaires","Remplacement fixe des dents manquantes, résultat naturel."],["Orthodontie","Appareils métalliques ou transparents selon votre cas et votre budget."],["Blanchiment","Un sourire plus clair en une séance, sous contrôle du praticien."],["Dentisterie pédiatrique","Un suivi tout en douceur pour rassurer les enfants."]],
  doc:{name:"Dr Karim Benali",bio:"Chirurgien-dentiste diplômé de la faculté de médecine d’Alger, spécialisé en implantologie et esthétique du sourire. Il suit des formations régulières pour actualiser ses techniques.",points:["Doctorat en chirurgie dentaire","Certificat de spécialité en implantologie","Membre du Conseil national de déontologie médicale"],photo:"Ajoutez la photo du praticien"},
  revLead:"Remplacez ces avis par de vrais témoignages, avec l’accord des patients.",
  reviews:[["Soin sans douleur, et le docteur m’a expliqué chaque étape avant de commencer.","Amine, Alger-Centre"],["Horaires respectés et hygiène irréprochable.","Sara, Hussein Dey"],["Mon fils avait peur du dentiste et il a demandé à revenir.","Noura, Bir Mourad Raïs"]],
  bookLead:"Remplissez le formulaire : votre demande nous arrive sur WhatsApp. Nous confirmons le rendez-vous par téléphone rapidement.",
  form:{name:"Nom complet",phone:"Téléphone",service:"Type de soin",day:"Jour souhaité",note:"Remarques (facultatif)",send:"Envoyer par WhatsApp"},
  msg:["Bonjour, je souhaite prendre rendez-vous.","Nom","Téléphone","Soin","Jour","Remarques","Non précisé"],
  hoursTitle:"Horaires d’ouverture", hours:[["Samedi au mercredi","09:00 - 17:00"],["Jeudi","09:00 - 13:00"],["Vendredi","Fermé"]],
  map:"Ouvrir dans la carte",
  faqLead:"Des réponses rapides avant votre première visite.",
  faq:[["Combien coûte la première consultation ?","Le praticien fixe le tarif après l’examen et explique le plan de traitement avant tout soin. Appelez-nous pour connaître le prix de la consultation."],["Les soins sont-ils douloureux ?","Nous utilisons l’anesthésie locale et des techniques modernes pour limiter la douleur au minimum."],["Prenez-vous les urgences ?","Oui. Appelez-nous pendant les heures d’ouverture, nous essayons de vous recevoir le jour même."],["Que dois-je apporter lors de ma première visite ?","Votre pièce d’identité, vos radios et analyses précédentes, et la liste de vos médicaments."]]},
en: { dir:"ltr", label:"English", brand:"Dr. Karim Benali", city:"Algiers",
  address:"12 Didouche Mourad St, Algiers Centre",
  nav:{services:"Treatments",doctor:"Our dentist",reviews:"Reviews",book:"Booking",faq:"FAQ"},
  call:"Call now", menu:"Menu", whatsapp:"WhatsApp", book:"Book an appointment",
  h1:"A healthy smile, with no pain and no billing surprises",
  sub:"A dental clinic in the heart of Algiers. We explain the diagnosis and the cost before any treatment, and we respect your appointment time.",
  factLabels:["years of experience","patients treated","sterilized instruments"],
  svcLead:"All your dental care in one place, with a clear treatment plan before we start.",
  services:[["Check-up and cleaning","Full exam, scaling and polishing."],["Root canal treatment","Modern equipment and as few visits as possible."],["Dental implants","A fixed replacement for missing teeth with a natural result."],["Orthodontics","Metal or clear braces to suit your case and budget."],["Teeth whitening","A brighter smile in one session, supervised by the dentist."],["Children’s dentistry","Gentle care that helps little ones feel at ease."]],
  doc:{name:"Dr. Karim Benali",bio:"A dental surgeon trained at the Algiers faculty of medicine, specialized in implants and smile design. He takes regular courses to keep his techniques up to date.",points:["Doctorate in dental surgery","Specialty certificate in implantology","Member of the National Medical Ethics Council"],photo:"Add the dentist’s photo here"},
  revLead:"Replace these with real reviews, with the patients’ permission.",
  reviews:[["Painless treatment, and the dentist explained every step before starting.","Amine, Algiers Centre"],["Always on time and spotless.","Sara, Hussein Dey"],["My son was afraid of dentists and asked to come back.","Noura, Bir Mourad Raïs"]],
  bookLead:"Fill in the form and your request reaches us on WhatsApp. We confirm the appointment by phone shortly after.",
  form:{name:"Full name",phone:"Phone number",service:"Treatment",day:"Preferred day",note:"Notes (optional)",send:"Send via WhatsApp"},
  msg:["Hello, I would like to book an appointment.","Name","Phone","Treatment","Day","Notes","Not specified"],
  hoursTitle:"Opening hours", hours:[["Saturday to Wednesday","09:00 - 17:00"],["Thursday","09:00 - 13:00"],["Friday","Closed"]],
  map:"Open in Maps",
  faqLead:"Quick answers before your first visit.",
  faq:[["How much is the first consultation?","The dentist sets the price after the exam and explains the plan before any treatment. Call us for the consultation fee."],["Is treatment painful?","We use local anesthesia and modern techniques to keep discomfort to a minimum."],["Do you take emergencies?","Yes. Call us during opening hours and we will try to see you the same day."],["What should I bring to my first visit?","Your ID, previous X-rays and test results, and a list of your current medication."]]}
};

/* ============ 3) APP (no need to edit below for a new clinic) ============ */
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

const Blocks={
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
