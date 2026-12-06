/* =====================================================
   İşə Başla — CV hazırlayıcı
   Ziyarətçi formu doldurur, CV dərhal sağda görünür,
   sonra çap edir və ya PDF kimi saxlayır.
   Heç bir məlumat serverə göndərilmir: hər şey bu brauzerdə qalır.
   ===================================================== */
{

const STORE_KEY = "iseBasla.cv.v1";
const A4_W = 794;    // A4 eni (piksel)
const A4_H = 1123;   // A4 hündürlüyü (piksel)

// ===== 1. Şablonlar =====
const TEMPLATES = [
  { id: "klassik",  name: "Klassik",  hint: "Bank, ofis, dövlət qurumu",   accent: "#1f3a5f" },
  { id: "muasir",   name: "Müasir",   hint: "Satış, xidmət, mağaza",       accent: "#0f766e" },
  { id: "sade",     name: "Sadə",     hint: "Anbar, kuryer, fiziki iş",    accent: "#222222" },
  { id: "yaradici", name: "Yaradıcı", hint: "Sosial media, dizayn",        accent: "#d9431c" },
  { id: "telebe",   name: "Tələbə",   hint: "Tələbə və yeni məzun",        accent: "#1f9d6b" }
];

const COLORS = [
  ["#1f3a5f", "Tünd göy"], ["#0f766e", "Firuzəyi"], ["#1f9d6b", "Yaşıl"], ["#d9431c", "Narıncı"],
  ["#b0306a", "Moruğu"], ["#6d28d9", "Bənövşəyi"], ["#222222", "Qara"]
];

// ===== 2. Hər şablonun öz nümunəsi (ziyarətçi öz məlumatı ilə əvəz edir) =====
const SAMPLES = {
  klassik: {
    fullName: "Leyla Həsənova", title: "Ofis köməkçisi",
    phone: "+994 50 000 00 00", email: "leyla.hasanova@example.com", city: "Bakı, Nəsimi rayonu", birth: "", link: "",
    about: "İqtisadiyyat ixtisası üzrə yeni məzunam. Sənədlərlə səliqəli işləməyi və Excel-də cədvəl hazırlamağı bacarıram. Bank və ya ofis mühitində təcrübə qazanmaq, komandaya fayda vermək istəyirəm.",
    experience: [
      { role: "Təcrübəçi", place: "Kiçik mühasibat şirkəti", years: "Yay, 2025", desc: "Qaimələri sistemə daxil etdim, sənədləri arxivlədim, telefon zənglərini cavablandırdım." },
      { role: "Könüllü", place: "Rayon gənclər mərkəzi", years: "2024 – 2025", desc: "Tədbirlərdə qeydiyyatı apardım, iştirakçı siyahılarını Excel-də hazırladım." }
    ],
    education: [
      { school: "İqtisad universiteti", degree: "Maliyyə və kredit, bakalavr", years: "2022 – 2026" }
    ],
    skills: "MS Excel (cədvəl, sadə düsturlar)\nMS Word və PowerPoint\nSənədlərlə səliqəli iş\nVaxtı düzgün planlamaq",
    languages: "Azərbaycan dili — ana dili\nRus dili — yaxşı\nİngilis dili — orta (B1)",
    courses: "Kompüter savadlılığı kursu — 2023\n1C Mühasibat, başlanğıc — 2025",
    hobbies: "Kitab oxumaq, şahmat"
  },
  muasir: {
    fullName: "Elvin Məmmədov", title: "Satış məsləhətçisi",
    phone: "+994 55 000 00 00", email: "elvin.m@example.com", city: "Sumqayıt", birth: "", link: "",
    about: "İnsanlarla ünsiyyəti sevirəm, müştəriyə səbirlə izah etməyi bacarıram. Rəsmi iş təcrübəm yoxdur, amma ailə mağazamızda satışda kömək etmişəm. Mağazada və ya satış nöqtəsində işləmək istəyirəm.",
    experience: [
      { role: "Satıcı köməkçisi", place: "Ailə mağazası (ərzaq)", years: "2022 – 2025, həftəsonları", desc: "Müştərilərə xidmət etdim, kassada işlədim, malları rəflərə düzdüm." },
      { role: "Promouter", place: "Ticarət mərkəzində aksiya", years: "Dekabr, 2024", desc: "Yeni məhsulu müştərilərə təqdim etdim, gündə 100-dən çox insanla danışdım." }
    ],
    education: [
      { school: "Sumqayıt şəhər tam orta məktəbi", degree: "Tam orta təhsil", years: "2013 – 2024" }
    ],
    skills: "Müştəri ilə ünsiyyət\nKassa və nağd pulla iş\nMalın düzülüşü\nKomandada işləmək\nGərgin vaxtda sakit qalmaq",
    languages: "Azərbaycan dili — ana dili\nTürk dili — yaxşı\nRus dili — orta",
    courses: "Satış texnikaları, onlayn kurs — 2025",
    hobbies: "Futbol, avtomobillər"
  },
  sade: {
    fullName: "Rəşad Quliyev", title: "Anbar işçisi / kuryer",
    phone: "+994 70 000 00 00", email: "resad.quliyev@example.com", city: "Bakı, Binəqədi rayonu", birth: "", link: "",
    about: "Fiziki işə hazıram, intizamlıyam və işə vaxtında gəlirəm. B kateqoriyalı sürücülük vəsiqəm var. Anbar, yükdaşıma və ya çatdırılma sahəsində sabit iş axtarıram.",
    experience: [
      { role: "Çatdırılma", place: "Tikinti materialları dükanı (ailə biznesi)", years: "2024 – 2025", desc: "Sifarişləri ünvanlara çatdırdım, qaimələri imzalatdım." },
      { role: "Köməkçi fəhlə (mövsümi)", place: "Tikinti obyekti", years: "2023 – 2024", desc: "Material daşıdım, sahəni təmiz saxladım, ustaya kömək etdim." }
    ],
    education: [
      { school: "Peşə təhsil mərkəzi", degree: "Avtomobil təmiri ustası", years: "2021 – 2023" }
    ],
    skills: "B kateqoriyalı sürücülük vəsiqəsi\nŞəhərin küçələrini yaxşı bilirəm\nAğır yük daşımağa dözümlüyəm\nƏl alətləri ilə işləmək",
    languages: "Azərbaycan dili — ana dili\nRus dili — danışıq səviyyəsində",
    courses: "",
    hobbies: "İdman zalı, maşın təmiri"
  },
  yaradici: {
    fullName: "Nigar Əliyeva", title: "Sosial media təcrübəçisi",
    phone: "+994 51 000 00 00", email: "nigar.aliyeva@example.com", city: "Bakı", birth: "", link: "instagram.com/nigar_numune",
    about: "Telefonla foto və video çəkməyi, CapCut-da montaj etməyi sevirəm. Öz səhifəmdə hər həftə kontent paylaşıram. Bir brendin sosial media komandasında öyrənmək və yaradıcı ideyalar vermək istəyirəm.",
    experience: [
      { role: "Öz layihəm", place: "Kulinariya səhifəsi (Instagram)", years: "2023 – indiyədək", desc: "Həftədə 3 paylaşım, 2 000-dən çox izləyici. Reels çəkilişi və montajı özüm edirəm." },
      { role: "Könüllü fotoqraf", place: "Universitet tədbirləri", years: "2024 – 2025", desc: "Tədbirlərin foto və qısa videolarını hazırladım." }
    ],
    education: [
      { school: "Universitet, jurnalistika fakültəsi", degree: "Bakalavr, 2-ci kurs", years: "2024 – indiyədək" }
    ],
    skills: "CapCut\nCanva\nTelefonla foto-video\nMətn yazmaq\nTrendləri izləmək\nInstagram, TikTok",
    languages: "Azərbaycan dili — ana dili\nİngilis dili — yaxşı (B2)\nRus dili — başlanğıc",
    courses: "Rəqəmsal marketinqin əsasları, onlayn — 2025",
    hobbies: "Fotoqrafiya, səyahət, yemək bişirmək"
  },
  telebe: {
    fullName: "Tural Abbasov", title: "Call-mərkəz operatoru (yarım ştat)",
    phone: "+994 77 000 00 00", email: "tural.abbasov@example.com", city: "Gəncə", birth: "", link: "",
    about: "Universitetdə 3-cü kursda oxuyuram, dərsdən sonra yarım ştat işləmək istəyirəm. Səbirli və nəzakətliyəm, telefonda aydın danışıram. Rus və ingilis dilində ünsiyyət qura bilirəm.",
    experience: [
      { role: "Repetitor", place: "Fərdi dərslər", years: "2024 – indiyədək", desc: "Məktəblilərə ingilis dilindən dərs keçirəm." },
      { role: "Könüllü", place: "Beynəlxalq idman yarışı", years: "2025", desc: "Qonaqları qarşıladım, ingilis dilində yol göstərdim." }
    ],
    education: [
      { school: "Universitet, beynəlxalq münasibətlər", degree: "Bakalavr, 3-cü kurs", years: "2023 – 2027" },
      { school: "Gəncə şəhər tam orta məktəbi", degree: "Tam orta təhsil", years: "2012 – 2023" }
    ],
    skills: "Telefonda aydın və nəzakətli danışıq\nKompüterdə sürətli yazı\nMS Office\nProblemi sakit həll etmək",
    languages: "Azərbaycan dili — ana dili\nİngilis dili — yaxşı (B2)\nRus dili — orta",
    courses: "IELTS hazırlıq kursu — 2024\nMüştəri xidmətinin əsasları, onlayn — 2025",
    hobbies: "Debat klubu, voleybol"
  }
};

function blankData() {
  return {
    fullName: "", title: "", phone: "", email: "", city: "", birth: "", link: "", about: "",
    experience: [{ role: "", place: "", years: "", desc: "" }],
    education: [{ school: "", degree: "", years: "" }],
    skills: "", languages: "", courses: "", hobbies: "", photo: ""
  };
}
const clone = obj => JSON.parse(JSON.stringify(obj));
const sampleOf = id => ({ ...blankData(), ...clone(SAMPLES[id]) });

// ===== 3. Köməkçi funksiyalar =====
function esc(text) {
  return String(text ?? "").replace(/[&<>"']/g, c =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}
const lines = text => String(text ?? "").split("\n").map(s => s.trim()).filter(Boolean);
const filled = obj => Object.values(obj).some(v => String(v).trim());

// "Rus dili — orta" -> { name: "Rus dili", level: "orta" }
function langParts(line) {
  const [name, ...rest] = line.split(/\s+[—–-]\s+|:\s*/);
  return { name, level: rest.join(" — ") };
}
function initials(name) {
  return String(name).trim().split(/\s+/).slice(0, 2).map(w => w[0] || "").join("").toLocaleUpperCase("az");
}

const ICONS = {
  phone: "M6.6 3.5h2.6l1.3 4-2 1.3a11 11 0 0 0 6.7 6.7l1.3-2 4 1.3v2.6a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2z",
  email: "M3.5 6.5h17v11h-17z M3.5 7.5l8.5 6 8.5-6",
  city: "M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z M12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  birth: "M4.5 6.5h15v13h-15z M4.5 10.5h15 M8.5 4v4 M15.5 4v4",
  link: "M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1.2 1.2 M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1.2-1.2"
};
const icon = key => `<svg class="cv-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[key]}"/></svg>`;

function contacts(d) {
  return ["phone", "email", "city", "birth", "link"]
    .filter(key => String(d[key] ?? "").trim())
    .map(key => ({ key, text: key === "birth" ? "Doğum tarixi: " + d.birth : d[key] }));
}
const nameHTML = d => d.fullName.trim() ? esc(d.fullName) : '<span class="cv-ph">Adın Soyadın</span>';
const photoOK = d => /^data:image\//.test(d.photo || "");
const exps = d => (d.experience || []).filter(filled);
const edus = d => (d.education || []).filter(filled);
const sec = (title, body, cls = "") => body ? `<section class="cv-sec ${cls}"><h2>${title}</h2>${body}</section>` : "";
const ul = items => items.length ? `<ul>${items.map(s => `<li>${esc(s)}</li>`).join("")}</ul>` : "";
const para = text => String(text ?? "").trim() ? `<p>${esc(text).replace(/\n/g, "<br>")}</p>` : "";

function langList(d) {
  const items = lines(d.languages).map(langParts);
  return items.length ? `<ul class="cv-langs">${items.map(l =>
    `<li><span>${esc(l.name)}</span>${l.level ? `<em>${esc(l.level)}</em>` : ""}</li>`).join("")}</ul>` : "";
}

// Təcrübə və təhsil elementləri (bütün şablonlarda eyni quruluş, fərqli görünüş)
function expList(d) {
  const items = exps(d);
  return items.length ? items.map(e => `
    <div class="cv-item">
      <div class="cv-item__top"><b>${esc(e.role)}</b>${e.years ? `<span class="cv-date">${esc(e.years)}</span>` : ""}</div>
      ${e.place ? `<p class="cv-place">${esc(e.place)}</p>` : ""}
      ${e.desc ? `<p class="cv-desc">${esc(e.desc)}</p>` : ""}
    </div>`).join("") : "";
}
function eduList(d) {
  const items = edus(d);
  return items.length ? items.map(e => `
    <div class="cv-item">
      <div class="cv-item__top"><b>${esc(e.school)}</b>${e.years ? `<span class="cv-date">${esc(e.years)}</span>` : ""}</div>
      ${e.degree ? `<p class="cv-place">${esc(e.degree)}</p>` : ""}
    </div>`).join("") : "";
}

// ===== 4. Beş şablonun görünüşü =====
const RENDER = {
  klassik(d) {
    const c = contacts(d).map(x => `<span>${esc(x.text)}</span>`).join('<i aria-hidden="true">·</i>');
    return `
      <header class="k-head">
        <div>
          <h1>${nameHTML(d)}</h1>
          ${d.title ? `<p class="k-title">${esc(d.title)}</p>` : ""}
          ${c ? `<p class="k-contacts">${c}</p>` : ""}
        </div>
        ${photoOK(d) ? `<img class="cv-photo k-photo" src="${d.photo}" alt="">` : ""}
      </header>
      ${sec("Haqqımda", para(d.about))}
      ${sec("Təcrübə", expList(d))}
      ${sec("Təhsil", eduList(d))}
      <div class="k-cols">
        ${sec("Bacarıqlar", ul(lines(d.skills)))}
        ${sec("Dillər", langList(d))}
      </div>
      ${sec("Kurslar və sertifikatlar", ul(lines(d.courses)))}
      ${sec("Maraqlar", para(d.hobbies))}`;
  },

  muasir(d) {
    const c = contacts(d).map(x => `<li>${icon(x.key)}<span>${esc(x.text)}</span></li>`).join("");
    return `
      <aside class="m-side">
        ${photoOK(d) ? `<img class="cv-photo m-photo" src="${d.photo}" alt="">` : `<div class="m-photo m-initials">${esc(initials(d.fullName) || "?")}</div>`}
        ${c ? `<section class="cv-sec"><h2>Əlaqə</h2><ul class="m-contacts">${c}</ul></section>` : ""}
        ${sec("Bacarıqlar", ul(lines(d.skills)))}
        ${sec("Dillər", langList(d))}
        ${sec("Maraqlar", para(d.hobbies))}
      </aside>
      <div class="m-main">
        <h1>${nameHTML(d)}</h1>
        ${d.title ? `<p class="m-title">${esc(d.title)}</p>` : ""}
        ${sec("Haqqımda", para(d.about))}
        ${sec("Təcrübə", expList(d))}
        ${sec("Təhsil", eduList(d))}
        ${sec("Kurslar və sertifikatlar", ul(lines(d.courses)))}
      </div>`;
  },

  sade(d) {
    const c = contacts(d).map(x => esc(x.text)).join('<i aria-hidden="true">|</i>');
    const skills = lines(d.skills);
    return `
      <header class="s-head">
        <h1>${nameHTML(d)}</h1>
        ${d.title ? `<p class="s-title">${esc(d.title)}</p>` : ""}
        ${c ? `<p class="s-contacts">${c}</p>` : ""}
      </header>
      ${sec("Haqqımda", para(d.about))}
      ${sec("Təcrübə", expList(d))}
      ${sec("Təhsil", eduList(d))}
      ${sec("Bacarıqlar", skills.length ? `<p>${skills.map(esc).join(" &nbsp;•&nbsp; ")}</p>` : "")}
      ${sec("Dillər", lines(d.languages).length ? `<p>${lines(d.languages).map(esc).join(" &nbsp;•&nbsp; ")}</p>` : "")}
      ${sec("Kurslar və sertifikatlar", ul(lines(d.courses)))}
      ${sec("Maraqlar", para(d.hobbies))}`;
  },

  yaradici(d) {
    const c = contacts(d).map(x => `<span>${icon(x.key)}${esc(x.text)}</span>`).join("");
    const skills = lines(d.skills);
    return `
      <header class="y-head">
        <div class="y-id">
          <p class="y-hi">Salam, mən</p>
          <h1>${nameHTML(d)}</h1>
          ${d.title ? `<p class="y-title">${esc(d.title)}</p>` : ""}
        </div>
        ${photoOK(d) ? `<img class="cv-photo y-photo" src="${d.photo}" alt="">` : `<div class="y-photo y-initials">${esc(initials(d.fullName) || "?")}</div>`}
      </header>
      ${c ? `<div class="y-contacts">${c}</div>` : ""}
      <div class="y-body">
        <div class="y-main">
          ${sec("Haqqımda", para(d.about))}
          ${sec("Təcrübə və layihələr", expList(d))}
          ${sec("Təhsil", eduList(d))}
        </div>
        <aside class="y-side">
          ${sec("Bacarıqlar", skills.length ? `<p class="y-pills">${skills.map(s => `<span>${esc(s)}</span>`).join("")}</p>` : "")}
          ${sec("Dillər", langList(d))}
          ${sec("Kurslar", ul(lines(d.courses)))}
          ${sec("Maraqlar", para(d.hobbies))}
        </aside>
      </div>`;
  },

  telebe(d) {
    const c = contacts(d).map(x => `<li>${icon(x.key)}<span>${esc(x.text)}</span></li>`).join("");
    return `
      <header class="t-head">
        ${photoOK(d) ? `<img class="cv-photo t-photo" src="${d.photo}" alt="">` : ""}
        <div>
          <h1>${nameHTML(d)}</h1>
          ${d.title ? `<p class="t-title">${esc(d.title)}</p>` : ""}
        </div>
      </header>
      ${c ? `<ul class="t-contacts">${c}</ul>` : ""}
      ${sec("Haqqımda", para(d.about))}
      ${sec("Təhsil", eduList(d), "t-line")}
      ${sec("Təcrübə", expList(d), "t-line")}
      <div class="t-grid">
        ${sec("Bacarıqlar", ul(lines(d.skills)))}
        ${sec("Dillər", langList(d))}
        ${sec("Kurslar", ul(lines(d.courses)))}
      </div>
      ${sec("Maraqlar", para(d.hobbies))}`;
  }
};

function paintPage(el, templateId, accent, data) {
  el.className = `cv cv--${templateId}`;
  el.style.setProperty("--a", accent);
  el.innerHTML = RENDER[templateId](data);
}

// ===== 5. Vəziyyət: seçilmiş şablon, rəng və məlumatlar =====
const ids = TEMPLATES.map(t => t.id);
const urlTemplate = new URLSearchParams(location.search).get("t");

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
    if (saved && ids.includes(saved.template) && saved.data) {
      saved.data = { ...blankData(), ...saved.data };
      if (!photoOK(saved.data)) saved.data.photo = "";
      return saved;
    }
  } catch { /* köhnə və ya pozulmuş yaddaş */ }
  return null;
}

let state = loadState();
if (!state) {
  const first = ids.includes(urlTemplate) ? urlTemplate : "klassik";
  state = { template: first, accent: null, sample: true, data: sampleOf(first) };
} else if (ids.includes(urlTemplate) && urlTemplate !== state.template) {
  state.template = urlTemplate;
  state.accent = null;
  if (state.sample) state.data = sampleOf(urlTemplate);
}

const tplOf = id => TEMPLATES.find(t => t.id === id);
const accentNow = () => state.accent || tplOf(state.template).accent;

// ===== 6. Səhifə elementləri =====
const $ = id => document.getElementById(id);
const ui = {
  pick: $("tplPick"), colors: $("colors"), form: $("cvForm"),
  exp: $("expRows"), edu: $("eduRows"), page: $("cvPage"), frame: $("frame"), scaler: $("scaler"),
  warn: $("cvWarn"), status: $("saveStatus"), sampleNote: $("sampleNote"),
  photo: $("photo"), photoBox: $("photoBox"), grid: $("cvGrid")
};

// ===== 7. Şablon seçimi (kiçik real görüntülərlə) =====
function renderPicker() {
  ui.pick.innerHTML = TEMPLATES.map(t => `
    <button type="button" class="tplpick__btn" data-tpl="${t.id}" aria-pressed="${t.id === state.template}">
      <span class="tplpick__thumb"><span class="tplpick__page" data-thumb="${t.id}"></span></span>
      <b>${t.name}</b><small>${t.hint}</small>
    </button>`).join("");
  ui.pick.querySelectorAll("[data-thumb]").forEach(el => {
    const id = el.dataset.thumb;
    paintPage(el, id, tplOf(id).accent, sampleOf(id));
  });
  // Telefonda seçilmiş şablon görünən yerə sürüşsün
  const picked = ui.pick.querySelector('[aria-pressed="true"]');
  if (picked && ui.pick.scrollWidth > ui.pick.clientWidth) ui.pick.scrollLeft = picked.offsetLeft - ui.pick.offsetLeft - 16;
}
function markPicked() {
  ui.pick.querySelectorAll("[data-tpl]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.tpl === state.template)));
  ui.colors.querySelectorAll("[data-color]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.color === accentNow())));
}
function renderColors() {
  ui.colors.innerHTML = COLORS.map(([c, label]) =>
    `<button type="button" class="swatch" data-color="${c}" style="--sw:${c}" aria-label="${label}" title="${label}"></button>`).join("");
}

ui.pick.addEventListener("click", event => {
  const btn = event.target.closest("[data-tpl]");
  if (!btn) return;
  state.template = btn.dataset.tpl;
  state.accent = null;
  if (state.sample) { state.data = sampleOf(state.template); fillForm(); }
  refresh();
});
ui.colors.addEventListener("click", event => {
  const btn = event.target.closest("[data-color]");
  if (!btn) return;
  state.accent = btn.dataset.color;
  refresh();
});

// ===== 8. Forma =====
const ROW_FIELDS = {
  experience: [
    { k: "role", label: "Vəzifə və ya gördüyün iş", ph: "Məsələn: Satıcı köməkçisi, könüllü" },
    { k: "place", label: "Harada", ph: "Məsələn: Ailə mağazası, gənclər mərkəzi" },
    { k: "years", label: "Nə vaxt", ph: "Məsələn: 2024 – 2025" },
    { k: "desc", label: "Nə etdin (1–2 cümlə)", ph: "Nə etdin, nəyi öyrəndin?", area: true }
  ],
  education: [
    { k: "school", label: "Məktəb, kollec və ya universitet", ph: "Məsələn: Bakı şəhər tam orta məktəbi" },
    { k: "degree", label: "İxtisas və ya dərəcə", ph: "Məsələn: Tam orta təhsil; bakalavr, 2-ci kurs" },
    { k: "years", label: "İllər", ph: "Məsələn: 2020 – 2024" }
  ]
};
const ROW_NAMES = { experience: "Təcrübə", education: "Təhsil" };

function rowsHTML(kind) {
  return state.data[kind].map((item, i) => `
    <div class="rowitem" data-row="${kind}">
      <div class="rowitem__head">
        <b>${ROW_NAMES[kind]} ${i + 1}</b>
        <button type="button" class="rowitem__del" data-del="${kind}" data-i="${i}" aria-label="${ROW_NAMES[kind]} ${i + 1} — sil">Sil</button>
      </div>
      <div class="fgrid">
        ${ROW_FIELDS[kind].map(f => {
          const id = `${kind}-${i}-${f.k}`;
          const value = esc(item[f.k] ?? "");
          return `<label class="field${f.area ? " field--wide" : ""}" for="${id}"><span>${f.label}</span>${f.area
            ? `<textarea id="${id}" data-k="${f.k}" rows="2" placeholder="${f.ph}">${value}</textarea>`
            : `<input id="${id}" data-k="${f.k}" value="${value}" placeholder="${f.ph}">`}</label>`;
        }).join("")}
      </div>
    </div>`).join("");
}

function fillForm() {
  ui.form.querySelectorAll("[data-f]").forEach(el => { el.value = state.data[el.dataset.f] ?? ""; });
  ui.exp.innerHTML = rowsHTML("experience");
  ui.edu.innerHTML = rowsHTML("education");
  paintPhotoBox();
}

function readForm() {
  const d = { ...state.data };
  ui.form.querySelectorAll("[data-f]").forEach(el => { d[el.dataset.f] = el.value; });
  for (const kind of ["experience", "education"]) {
    d[kind] = [...ui.form.querySelectorAll(`[data-row="${kind}"]`)].map(row => {
      const item = {};
      row.querySelectorAll("[data-k]").forEach(el => { item[el.dataset.k] = el.value; });
      return item;
    });
  }
  return d;
}

ui.form.addEventListener("input", event => {
  if (event.target === ui.photo) return;
  state.data = readForm();
  state.sample = false;
  refresh();
});
ui.form.addEventListener("submit", event => event.preventDefault());

ui.form.addEventListener("click", event => {
  const add = event.target.closest("[data-add]");
  if (add) {
    const kind = add.dataset.add;
    state.data = readForm();
    state.data[kind].push(kind === "experience" ? { role: "", place: "", years: "", desc: "" } : { school: "", degree: "", years: "" });
    state.sample = false;
    (kind === "experience" ? ui.exp : ui.edu).innerHTML = rowsHTML(kind);
    const rows = ui.form.querySelectorAll(`[data-row="${kind}"]`);
    rows[rows.length - 1]?.querySelector("input")?.focus();
    refresh();
    return;
  }
  const del = event.target.closest("[data-del]");
  if (del) {
    const kind = del.dataset.del;
    state.data = readForm();
    state.data[kind].splice(Number(del.dataset.i), 1);
    state.sample = false;
    (kind === "experience" ? ui.exp : ui.edu).innerHTML = rowsHTML(kind);
    refresh();
  }
});

// ===== 9. Şəkil (istəyə görə). Kiçildilir və yalnız bu brauzerdə saxlanılır =====
function paintPhotoBox() {
  ui.photoBox.innerHTML = photoOK(state.data)
    ? `<img src="${state.data.photo}" alt="Seçdiyin şəkil"><button type="button" class="btn btn--ghost btn--sm" id="photoDel">Şəkli sil</button>`
    : '<span class="photo__empty">Şəkil yoxdur</span>';
}
ui.photo.addEventListener("change", () => {
  const file = ui.photo.files[0];
  if (!file || !file.type.startsWith("image/")) return;
  const url = URL.createObjectURL(file);
  const img = new Image();
  img.onload = () => {
    const max = 420;
    const s = Math.min(1, max / Math.max(img.width, img.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(img.width * s);
    canvas.height = Math.round(img.height * s);
    canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
    state.data.photo = canvas.toDataURL("image/jpeg", 0.85);
    state.sample = false;
    URL.revokeObjectURL(url);
    ui.photo.value = "";
    paintPhotoBox();
    refresh();
  };
  img.onerror = () => URL.revokeObjectURL(url);
  img.src = url;
});
ui.photoBox.addEventListener("click", event => {
  if (!event.target.closest("#photoDel")) return;
  state.data.photo = "";
  paintPhotoBox();
  refresh();
});

// ===== 10. Önizləmə, ölçüyə uyğunlaşdırma və yaddaş =====
// Önizləmə sütuna sığsın; kompüterdə həm də ekranın hündürlüyünə
const wide = window.matchMedia("(min-width: 901px)");
function fit() {
  const width = ui.frame.clientWidth;
  if (!width) return;
  let scale = Math.min(1, width / A4_W);
  if (wide.matches) scale = Math.min(scale, Math.max(0.45, (window.innerHeight - 170) / A4_H));
  ui.scaler.style.transform = `scale(${scale})`;
  ui.scaler.style.left = Math.max(0, (width - A4_W * scale) / 2) + "px";
  ui.frame.style.height = Math.ceil(ui.page.offsetHeight * scale) + "px";
}
window.addEventListener("resize", fit);

function checkLength() {
  const pages = Math.ceil((ui.page.scrollHeight - 4) / A4_H);
  ui.warn.hidden = pages <= 1;
  ui.warn.textContent = `CV ${pages} səhifə olur. İşəgötürənlər 1 səhifəni daha rahat oxuyur — mətni bir az qısaltmağı məsləhət görürük.`;
}

let saveTimer;
function save() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    let text = "Yadda saxlanıldı — yalnız bu cihazda";
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(state));
    } catch {
      try {
        // Yaddaş dolubsa, şəkilsiz saxlayırıq
        localStorage.setItem(STORE_KEY, JSON.stringify({ ...state, data: { ...state.data, photo: "" } }));
        text = "Saxlanıldı (şəkil yaddaşa sığmadı)";
      } catch { text = "Bu brauzer yadda saxlamağa icazə vermir — çap etməyi unutma"; }
    }
    ui.status.textContent = text;
  }, 400);
}

function refresh() {
  paintPage(ui.page, state.template, accentNow(), state.data);
  ui.sampleNote.hidden = !state.sample;
  markPicked();
  fit();
  checkLength();
  save();
}

new ResizeObserver(fit).observe(ui.frame);
if (document.fonts) document.fonts.ready.then(() => { fit(); checkLength(); });

// ===== 11. Düymələr =====
// Sayt başqa səhifənin içində (iframe) açılıbsa, brauzer çap pəncərəsini bloklaya bilər
function doPrint() {
  try { window.print(); } catch { /* bloklanıb */ }
  if (window.top !== window.self) $("printNote").hidden = false;
}
["printBtn", "printBtn2", "printBtn3"].forEach(id => $(id).addEventListener("click", doPrint));

$("loadSample").addEventListener("click", () => {
  state.data = sampleOf(state.template);
  state.sample = true;
  fillForm();
  refresh();
});
$("startBlank").addEventListener("click", () => {
  state.data = blankData();
  state.sample = false;
  fillForm();
  refresh();
  ui.form.querySelector('[data-f="fullName"]').focus();
});

// "Hamısını sil" iki addımlıdır: təsadüfən basılmasın
const clearBtn = $("clearAll");
let clearTimer;
clearBtn.addEventListener("click", () => {
  if (clearBtn.dataset.confirm !== "1") {
    clearBtn.dataset.confirm = "1";
    clearBtn.textContent = "Əminsən? Bir də bas — hamısı silinəcək";
    clearTimer = setTimeout(() => { clearBtn.dataset.confirm = ""; clearBtn.textContent = "Hamısını sil"; }, 4000);
    return;
  }
  clearTimeout(clearTimer);
  clearBtn.dataset.confirm = "";
  clearBtn.textContent = "Hamısını sil";
  try { localStorage.removeItem(STORE_KEY); } catch { /* icazə yoxdur */ }
  state.data = blankData();
  state.sample = false;
  fillForm();
  refresh();
});

// Telefonda "Yaz" və "Bax" tabları
document.querySelectorAll("[data-view]").forEach(btn => btn.addEventListener("click", () => {
  ui.grid.dataset.show = btn.dataset.view;
  document.querySelectorAll("[data-view]").forEach(b => b.setAttribute("aria-pressed", String(b === btn)));
  if (btn.dataset.view === "preview") { fit(); ui.grid.scrollIntoView({ behavior: "smooth", block: "start" }); }
}));

// ===== 12. Başlanğıc =====
renderPicker();
renderColors();
fillForm();
refresh();

}
