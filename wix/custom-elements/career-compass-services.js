/* Wix Services & Pricing page - independent Custom Element. Tag: career-compass-services */
const offerings=[
{id:"industry",en:"Industry Job Opportunities",de:"Industriejobs finden",tr:"Endüstride İş Fırsatları",desc:{en:"Explore life-science job openings in Germany and build a focused application strategy.",de:"Passende Stellen in der deutschen Life-Science-Industrie finden und eine Bewerbungsstrategie entwickeln.",tr:"Almanya'daki yaşam bilimleri sektörü için uygun pozisyonları keşfedin ve başvuru stratejisi geliştirin."},time:"60 min",individual:80,small:75,group:70,category:0},
{id:"academia",en:"University & Research Applications",de:"Bewerbungen an Hochschulen & Forschungseinrichtungen",tr:"Üniversite ve Araştırma Başvuruları",desc:{en:"Identify academic and research opportunities and prepare stronger applications.",de:"Akademische und wissenschaftliche Stellen finden und Bewerbungen gezielt vorbereiten.",tr:"Akademik ve araştırma fırsatlarını bulun ve başvurularınızı geliştirin."},time:"60 min",individual:80,small:75,group:70,category:0},
{id:"cv",en:"CV Review & Optimization",de:"Lebenslauf optimieren",tr:"CV İnceleme ve İyileştirme",desc:{en:"Get feedback on your CV and adapt it to professional expectations in Germany.",de:"Individuelles Feedback für einen Lebenslauf nach professionellen Anforderungen in Deutschland.",tr:"CV'nizi Almanya'daki profesyonel başvuru standartlarına uygun hale getirin."},time:"Per CV",individual:80,small:75,group:70,category:1},
{id:"cv-from-scratch",en:"CV Creation from Scratch",de:"Lebenslauf neu erstellen",tr:"Sıfırdan CV Hazırlama",desc:{en:"Build a polished CV from your experience in English or German.",de:"Erstellen Sie auf Grundlage Ihrer Erfahrung einen strukturierten Lebenslauf auf Deutsch oder Englisch.",tr:"Deneyiminizden yola çıkarak İngilizce veya Almanca profesyonel CV oluşturun."},time:"Per CV",individual:100,small:null,group:null,category:1},
{id:"letter-review",en:"Cover Letter Review",de:"Anschreiben überarbeiten",tr:"Ön Yazı İnceleme ve Düzenleme",desc:{en:"Refine an existing cover letter for clarity, relevance and the target position.",de:"Ein vorhandenes Anschreiben sprachlich und inhaltlich für die Zielposition verbessern.",tr:"Mevcut ön yazınızı hedef pozisyona göre iyileştirin."},time:"Per letter",individual:85,small:80,group:75,category:1},
{id:"letter-from-scratch",en:"Cover Letter from Scratch",de:"Anschreiben neu erstellen",tr:"Sıfırdan Ön Yazı Hazırlama",desc:{en:"Develop a tailored cover letter for a job or academic application.",de:"Erstellen Sie ein zielgerichtetes Anschreiben für eine konkrete Stelle.",tr:"İş veya akademik başvurunuz için yeni ve hedefe yönelik ön yazı hazırlayın."},time:"Per letter",individual:100,small:null,group:null,category:1},
{id:"documents",en:"Application Document Review",de:"Bewerbungsunterlagen prüfen",tr:"Başvuru Belgelerini Düzenleme",desc:{en:"Review and organize the documents required for your next application.",de:"Unterlagen für Ihre nächste Bewerbung überprüfen und sinnvoll ordnen.",tr:"Başvurunuz için gereken belgeleri gözden geçirin ve düzenleyin."},time:"Per application",individual:60,small:55,group:50,category:1},
{id:"interview",en:"Interview Preparation",de:"Vorstellungsgespräch vorbereiten",tr:"Mülakat Hazırlığı",desc:{en:"Practice common interview situations and get personalized feedback.",de:"Vorstellungsgespräche mit typischen Fragen und individuellem Feedback trainieren.",tr:"Mülakat provası yapın ve kişisel geri bildirim alın."},time:"90 min",individual:150,small:145,group:140,category:2},
{id:"salary",en:"Salary Negotiation",de:"Gehaltsverhandlung",tr:"Maaş Müzakeresi",desc:{en:"Prepare evidence-based salary discussions and communicate your value.",de:"Gehaltsverhandlungen fundiert vorbereiten und Erwartungen klar kommunizieren.",tr:"Maaş görüşmelerine verilere dayalı hazırlanın."},time:"60 min",individual:150,small:145,group:140,category:2},
{id:"coaching",en:"Personal Career Coaching",de:"Individuelles Karrierecoaching",tr:"Kişiye Özel Kariyer Koçluğu",desc:{en:"Six individual sessions to map out your direction and work through applications, interviews and career decisions.",de:"Sechs individuelle Termine für Karriereplanung, Bewerbungen und Vorstellungsgespräche.",tr:"Kariyer planlaması, başvurular ve mülakatlar için altı bireysel koçluk oturumu."},time:"6 × 60 min",individual:600,small:null,group:null,category:2}
];
const ui={
en:{eyebrow:"LIFE SCIENCE CAREER COMPASS / SERVICES",hero1:"Make your experience",hero2:"work for your future.",subtitle:"Your next step deserves clarity. Explore focused coaching for career direction, applications and interviews, then choose the service that fits your goals.",intro:"WHAT CAN WE WORK ON?",section:"Support for the moments that matter.",categories:["Find your direction","Tell your story well","Own your next move"],categoryText:["Explore opportunities in industry and academia.","Turn your scientific background into compelling applications.","Feel prepared for important conversations and decisions."],pricing:"Transparent options. No surprises.",choose:"Choose a service to see details and rates",individual:"One-to-one",small:"Small group (up to 4)",group:"Group (up to 8)",duration:"Duration",ask:"ASK ABOUT THIS SERVICE ↗",note:"Prices from the supplied service brochure; please confirm before booking. Group formats depend on availability.",contact:"Not sure where to start?",contactAction:"LET'S FIND YOUR NEXT STEP ↗",back:"← BACK TO HOME",counter:"SERVICES"},
de:{eyebrow:"LIFE SCIENCE CAREER COMPASS / LEISTUNGEN",hero1:"Nutzen Sie Ihre Erfahrung",hero2:"für Ihre Zukunft.",subtitle:"Der nächste Schritt verdient Klarheit. Entdecken Sie individuelle Unterstützung für Karriereplanung, Bewerbungen und Vorstellungsgespräche.",intro:"WOBEI KANN ICH SIE UNTERSTÜTZEN?",section:"Unterstützung, wenn es darauf ankommt.",categories:["Die Richtung finden","Ihre Geschichte erzählen","Den nächsten Schritt gestalten"],categoryText:["Möglichkeiten in Industrie und Wissenschaft entdecken.","Ihren wissenschaftlichen Hintergrund überzeugend präsentieren.","Sicher in Gespräche und Entscheidungen gehen."],pricing:"Klare Leistungen. Transparente Preise.",choose:"Wählen Sie eine Leistung für Details und Preise",individual:"Einzelberatung",small:"Kleingruppe (bis 4)",group:"Gruppe (bis 8)",duration:"Dauer",ask:"LEISTUNG ANFRAGEN ↗",note:"Preise aus der Leistungsbroschüre; vor Buchung bestätigen lassen. Gruppenangebote nach Verfügbarkeit.",contact:"Sie wissen noch nicht, wo Sie starten?",contactAction:"SPRECHEN WIR ÜBER IHRE ZIELE ↗",back:"← ZUR STARTSEITE",counter:"LEISTUNGEN"},
tr:{eyebrow:"LIFE SCIENCE CAREER COMPASS / HİZMETLER",hero1:"Deneyiminizi",hero2:"geleceğinize taşıyın.",subtitle:"Bir sonraki adımınız netliği hak ediyor. Kariyer planlaması, başvurular ve mülakatlar için kişiye özel desteği keşfedin.",intro:"NASIL DESTEK OLABİLİRİZ?",section:"Önemli adımlar için doğru destek.",categories:["Yönünüzü bulun","Hikâyenizi anlatın","Sonraki adıma hazırlanın"],categoryText:["Sektör ve akademideki fırsatları keşfedin.","Bilimsel birikiminizi güçlü başvurulara dönüştürün.","Önemli görüşme ve kararlara hazırlanın."],pricing:"Şeffaf seçenekler. Net fiyatlar.",choose:"Detaylar ve ücretler için bir hizmet seçin",individual:"Bireysel",small:"Küçük grup (4 kişiye kadar)",group:"Grup (8 kişiye kadar)",duration:"Süre",ask:"BU HİZMETİ SOR ↗",note:"Fiyatlar hizmet broşüründen alınmıştır; rezervasyondan önce teyit edilmelidir. Grup seçenekleri uygunluğa bağlıdır.",contact:"Nereden başlayacağınızdan emin değil misiniz?",contactAction:"BİRLİKTE PLANLAYALIM ↗",back:"← ANA SAYFAYA DÖN",counter:"HİZMETLER"}
};
/* Browser language/timezone are country approximations; "geo-country" can
 * be supplied later by a trusted Wix country lookup for exact routing. */
function servicePreferredLanguage(attributeLang,country){
  const clean=value=>["de","en","tr"].includes(String(value||"").toLowerCase())?String(value).toLowerCase():null;
  const explicit=clean(attributeLang);if(explicit)return explicit;
  const query=clean(new URLSearchParams(window.location.search).get("lang"));if(query)return query;
  let saved=null;try{saved=clean(window.localStorage.getItem("career-compass-language"))}catch{}
  if(saved)return saved;
  const c=String(country||"").toUpperCase();
  if(["DE","AT","CH","LI"].includes(c))return "de";
  if(c==="TR")return "tr";
  if(c)return "en";
  let zone="";try{zone=Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch{}
  if(zone==="Europe/Istanbul")return "tr";
  if(["Europe/Berlin","Europe/Vienna","Europe/Zurich","Europe/Busingen","Europe/Vaduz"].includes(zone))return "de";
  if(zone)return "en"; // All other known time zones: English by default.
  const browser=String((typeof navigator!=="undefined"&&navigator.language)||"").toLowerCase();
  if(browser==="de"||/^de-(de|at|ch|li)(-|$)/.test(browser))return "de";
  if(browser==="tr"||/^tr-tr(-|$)/.test(browser))return "tr";
  return browser?"en":"de";
}
function rememberServiceLanguage(lang){
  try{window.localStorage.setItem("career-compass-language",lang)}catch{}
}
const billingDetails={
 de:{label:"RECHNUNG & STEUERN",title:"Transparent und ordnungsgemäß abgerechnet.",body:"Meine selbstständige Karriere- und Bewerbungscoaching-Tätigkeit ist in Deutschland angemeldet. Für gebuchte Leistungen stelle ich eine Rechnung aus.",tax:"Sofern die Kleinunternehmerregelung nach § 19 UStG Anwendung findet, erfolgt die Rechnungsstellung ohne gesonderten Ausweis der Umsatzsteuer."},
 en:{label:"INVOICING & TAX",title:"Clear and transparent invoicing.",body:"My self-employed career and application coaching activity is registered in Germany. Invoices are issued for booked services.",tax:"Where the small-business scheme under § 19 of the German VAT Act applies, VAT is not charged separately."},
 tr:{label:"FATURA VE VERGİ",title:"Şeffaf ve resmî faturalandırma.",body:"Kariyer ve başvuru koçluğu faaliyetim Almanya'da kayıtlıdır. Satın alınan hizmetler için fatura düzenlenir.",tax:"Alman Kleinunternehmerregelung (§ 19 UStG) uygulanabildiği durumda ayrıca KDV gösterilmez."}
};

const style=`
:host{display:block;width:100%;font-family:Arial,Helvetica,sans-serif;color:#14272b}*{box-sizing:border-box}button,a{font:inherit;cursor:pointer}a{color:inherit;text-decoration:none}button:focus-visible,a:focus-visible{outline:3px solid #0b8086;outline-offset:3px}
.header{background:#f4f2e9;display:flex;align-items:center;justify-content:space-between;gap:15px;padding:20px 5%;font-size:12px;font-weight:800}.header nav{display:flex;gap:11px}.header nav button{border:0;background:transparent;font-size:11px;padding:5px}.header nav button[aria-pressed=true]{color:#087989;text-decoration:underline;text-underline-offset:5px}
.hero{background:#d7efec;min-height:590px;display:grid;grid-template-columns:1.1fr .9fr;overflow:hidden}.hero .copy{padding:85px 8% 75px 9%;align-self:center}.eyebrow{font-size:11px;font-weight:800;letter-spacing:.15em}.hero h1,.intro h2,.pricing h2,.contact h2{font:400 clamp(52px,6vw,100px)/1.04 Georgia,serif;letter-spacing:-.065em;margin:30px 0}.hero h1 em{font-weight:400;color:#087989}.hero p{line-height:1.8;font-size:17px;max-width:510px}.hero .visual{background:url("https://life-science-career-compass.vercel.app/assets/farzaneh/application-desk.jpg") center/cover;min-height:400px}
.intro{background:#f4f2e9;padding:90px 7% 55px}.intro h2{font-size:clamp(44px,5vw,76px);max-width:950px}
.chapters{background:#f4f2e9;display:grid;gap:15px;padding:0 6% 100px}.chapter{display:grid;grid-template-columns:40% 60%;gap:0;overflow:hidden;min-height:380px}.chapter:nth-child(1){background:#bbe8e5}.chapter:nth-child(2){background:#f5c9b4}.chapter:nth-child(3){background:#dce8b5}.chapter .visual{min-height:380px;background:center/cover}.chapter:nth-child(1) .visual{background-image:url("https://life-science-career-compass.vercel.app/assets/farzaneh/interview-session.jpg")}.chapter:nth-child(2) .visual{background-image:url("https://life-science-career-compass.vercel.app/assets/farzaneh/application-desk.jpg")}.chapter:nth-child(3) .visual{background-image:url("https://life-science-career-compass.vercel.app/assets/farzaneh/coaching-session.jpg")}.chapter .copy{padding:50px 9%}.chapter h3{font:400 clamp(35px,3.8vw,62px)/1.08 Georgia,serif;letter-spacing:-.055em;margin:26px 0 18px}.chapter p{font-size:15px;line-height:1.75}.chapter .chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:24px}.chapter .chip{background:#ffffff5c;padding:9px 13px;border:1px solid #233e3c26;font-size:12px;font-weight:700}
.pricing{background:#f0f0e7;padding:100px 7%;scroll-margin-top:30px}.pricing h2{font-size:clamp(46px,5vw,80px)}.pricing .lead{font-size:15px;margin:0 0 40px}.layout{display:grid;grid-template-columns:1fr 1fr;gap:6%;align-items:start}.options{display:grid}.options button{display:flex;align-items:center;gap:14px;width:100%;background:transparent;text-align:left;padding:18px 4px;border:0;border-bottom:1px solid #173c3d33;color:inherit}.options button[aria-pressed=true]{color:#007e82;background:#e1ece6}.options button strong{flex:1;font:400 20px Georgia,serif}.options button small{font-size:10px;color:#6a8d87}.details{position:sticky;top:25px;padding:34px;background:#bfe6df;border-radius:8px}.details h3{font:400 clamp(36px,4vw,59px)/1.1 Georgia,serif;letter-spacing:-.05em;margin:25px 0}.details p{font-size:14px;line-height:1.8}.rate{display:flex;justify-content:space-between;align-items:center;gap:15px;border-top:1px solid #345a5655;padding:17px 0;font-size:14px}.rate strong{font:400 27px Georgia,serif}.details .note{font-size:12px}.details .request{display:block;background:#142a30;color:#fff;padding:17px;font-size:12px;font-weight:800;margin-top:24px}
.contact{background:#142830;color:#f4f2e9;padding:95px 7%}.contact h2{font-size:clamp(48px,6vw,85px)}.contact a{display:inline-block;border-bottom:1px solid;padding-bottom:12px;font-weight:800;font-size:14px}
.contact .contacts{margin-top:48px;border-top:1px solid #e3eee477;padding-top:26px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:23px 18px}
.contact .contacts a,.contact .contacts span{display:block;font-size:12px;line-height:1.5;border:0;padding:0;font-weight:600;overflow-wrap:anywhere}
.billing-notice{padding:70px 7%;background:#e0eee6;color:#132e33}
.billing-notice .content{max-width:1000px;margin:auto}
.billing-notice .eyebrow{display:block;font-size:11px;font-weight:800;letter-spacing:.14em}
.billing-notice h2{font:400 clamp(39px,4.5vw,67px)/1.1 Georgia,serif;letter-spacing:-.055em;margin:28px 0}
.billing-notice p{font-size:15px;line-height:1.75}
.billing-notice .tax{font-size:13px;color:#395f5b}
.contact .legal-links{border-top:1px solid #c3d8d35e;margin-top:37px;padding-top:25px;display:flex;flex-wrap:wrap;gap:20px}
.contact .legal-links a{color:#f4f2e9;border:0;text-decoration:underline;text-underline-offset:5px;font-size:12px}
@media(max-width:730px){.header{align-items:flex-start;flex-direction:column}.hero{grid-template-columns:1fr}.hero .copy{padding:70px 7%}.hero h1{font-size:clamp(48px,11vw,72px)}.hero .visual{min-height:290px}.intro{padding:70px 7% 40px}.chapters{padding:0 5% 70px}.chapter{grid-template-columns:1fr}.chapter .visual{min-height:245px}.chapter .copy{padding:40px 7%}.chapter h3{font-size:44px}.pricing{padding:75px 7%}.layout{grid-template-columns:1fr;gap:28px}.details{position:static} .contact{padding:75px 7%}.contact .contacts{grid-template-columns:1fr;gap:18px}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;scroll-behavior:auto!important}}
`;
class CareerCompassServices extends HTMLElement{
 constructor(){super();this.attachShadow({mode:"open"});this.lang="de";this.selected="industry"}
 static get observedAttributes(){return["lang","geo-country","home-url"]}
 connectedCallback(){this.lang=servicePreferredLanguage(this.getAttribute("lang"),this.getAttribute("geo-country"));this.render()}
 attributeChangedCallback(name){if(this.isConnected){if(name==="lang"||name==="geo-country")this.lang=servicePreferredLanguage(this.getAttribute("lang"),this.getAttribute("geo-country"));this.render()}}
 node(tag,cl,text){const el=document.createElement(tag);if(cl)el.className=cl;if(text!==undefined)el.textContent=text;return el}
 render(){
  const u=ui[this.lang],root=this.shadowRoot;root.replaceChildren();
  const sheet=this.node("style");sheet.textContent=style;root.append(sheet);
  const header=this.node("header","header"),back=this.node("a",null,u.back);
  const homeBase=this.getAttribute("home-url")||"/";
  // Preview may run the component in an iframe with an unrelated origin.
  const parentPageUrl=document.referrer||window.location.href;
  const parentOrigin=new URL(parentPageUrl,window.location.href).origin;
  const homeLink=new URL(homeBase,parentOrigin);homeLink.searchParams.set("lang",this.lang);
  back.href=homeLink.toString();back.target="_top";
  back.addEventListener("click",(event)=>{
    event.preventDefault();
    this.dispatchEvent(new CustomEvent("compassNavigate",{
      detail:{path:"/",lang:this.lang},
      bubbles:true,composed:true
    }));
  });
  header.append(back);
  const nav=this.node("nav");nav.setAttribute("aria-label","Languages");
  ["de","en","tr"].forEach(lang=>{const btn=this.node("button",null,lang.toUpperCase());btn.type="button";btn.setAttribute("aria-pressed",String(lang===this.lang));btn.addEventListener("click",()=>{this.lang=lang;rememberServiceLanguage(lang);this.render()});nav.append(btn)});
  header.append(nav);root.append(header);
  const hero=this.node("section","hero"),heroCopy=this.node("div","copy"),heroVisual=this.node("div","visual");
  heroCopy.append(this.node("span","eyebrow",u.eyebrow));const title=this.node("h1");title.append(document.createTextNode(u.hero1+" "),this.node("em",null,u.hero2));heroCopy.append(title,this.node("p",null,u.subtitle));
  heroVisual.setAttribute("role","img");heroVisual.setAttribute("aria-label","Desk with application preparation materials");
  hero.append(heroCopy,heroVisual);root.append(hero);
  const intro=this.node("section","intro");intro.append(this.node("span","eyebrow",u.intro),this.node("h2",null,u.section));root.append(intro);
  const chapters=this.node("div","chapters");
  u.categories.forEach((name,i)=>{const chapter=this.node("article","chapter"),photo=this.node("div","visual"),copy=this.node("div","copy"),chips=this.node("div","chips");photo.setAttribute("role","img");photo.setAttribute("aria-label","Professional career coaching environment");
   copy.append(this.node("span","eyebrow",String(i+1).padStart(2,"0")+" / 03"),this.node("h3",null,name),this.node("p",null,u.categoryText[i]));
   offerings.filter(o=>o.category===i).forEach(o=>{const chip=this.node("span","chip",o[this.lang]);chips.append(chip)});
   copy.append(chips);chapter.append(photo,copy);chapters.append(chapter)
  });root.append(chapters);
  const pricing=this.node("section","pricing");pricing.append(this.node("span","eyebrow",u.counter),this.node("h2",null,u.pricing),this.node("p","lead",u.choose));
  const layout=this.node("div","layout"),options=this.node("div","options"),details=this.node("div","details");
  const show=(id)=>{const service=offerings.find(s=>s.id===id)||offerings[0];this.selected=service.id;details.replaceChildren();details.append(this.node("span","eyebrow",u.counter),this.node("h3",null,service[this.lang]),this.node("p",null,service.desc[this.lang]));
   const duration=this.node("div","rate");duration.append(this.node("span",null,u.duration),this.node("strong",null,service.time));details.append(duration);
   [[u.individual,service.individual],[u.small,service.small],[u.group,service.group]].forEach(([label,price])=>{if(price===null)return;const row=this.node("div","rate");row.append(this.node("span",null,label),this.node("strong",null,"€"+price));details.append(row)});
   details.append(this.node("p","note",u.note));
   const link=this.node("a","request",u.ask);link.href="mailto:Ls.career-compass@mail.de?subject="+encodeURIComponent("Consultation — "+service[this.lang]);details.append(link);
   [...options.children].forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.service===service.id)));
  };
  offerings.forEach((o,i)=>{const btn=this.node("button");btn.type="button";btn.dataset.service=o.id;btn.append(this.node("small",null,String(i+1).padStart(2,"0")),this.node("strong",null,o[this.lang]),this.node("span",null,"↗"));btn.addEventListener("click",()=>{show(o.id);if(window.matchMedia("(max-width:730px)").matches)details.scrollIntoView({behavior:"smooth",block:"start"})});options.append(btn)});
  layout.append(options,details);pricing.append(layout);root.append(pricing);show(this.selected);
  const bill=billingDetails[this.lang],billing=this.node("section","billing-notice"),billingInner=this.node("div","content");
  billingInner.append(this.node("span","eyebrow",bill.label),this.node("h2",null,bill.title),this.node("p",null,bill.body),this.node("p","tax",bill.tax));
  billing.append(billingInner);root.append(billing);
  const contact=this.node("section","contact");contact.append(this.node("span","eyebrow","DR. FARZANEH HÄHNDEL"),this.node("h2",null,u.contact));
  const cta=this.node("a",null,u.contactAction);cta.href="mailto:Ls.career-compass@mail.de?subject="+encodeURIComponent("Career coaching inquiry");contact.append(cta);
  const contactItems=this.node("div","contacts");
  const telephone=this.node("a",null,"☎ +49 157 85331977");telephone.href="tel:+4915785331977";
  const telegram=this.node("a",null,"Telegram: @Lifescience_CareerCompass_DE");telegram.href="https://t.me/Lifescience_CareerCompass_DE";telegram.target="_blank";telegram.rel="noopener noreferrer";
  const email=this.node("a",null,"✉ Ls.career-compass@mail.de");email.href="mailto:Ls.career-compass@mail.de";
  const linkedin=this.node("a",null,"LinkedIn: /in/fhaehndel ↗");linkedin.href="https://www.linkedin.com/in/fhaehndel";linkedin.target="_blank";linkedin.rel="noopener noreferrer";
  const location={de:"In Deutschland ansässig",en:"Based in Germany",tr:"Almanya'da yerleşik"}[this.lang];
  contactItems.append(telephone,telegram,email,linkedin,this.node("span",null,location),this.node("span",null,"Deutsch · English · Türkçe"));
  const legal=this.node("nav","legal-links");legal.setAttribute("aria-label","Legal information");
  [["Impressum","/impressum"],["Datenschutzerklärung","/datenschutz"]].forEach(([label,path])=>{
    const anchor=this.node("a",null,label);anchor.href=path;anchor.target="_top";
    anchor.addEventListener("click",(event)=>{
      event.preventDefault();
      this.dispatchEvent(new CustomEvent("compassNavigate",{detail:{path,lang:this.lang},bubbles:true,composed:true}));
    });legal.append(anchor);
  });
  contact.append(contactItems,legal);root.append(contact);
 }
}
if(!customElements.get("career-compass-services"))customElements.define("career-compass-services",CareerCompassServices);
