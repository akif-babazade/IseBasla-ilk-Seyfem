/* =====================================================
   İşə Başla — əsas kod (axtarış, filtrlər, elan lövhəsi)
   Bu faylı dəyişmək adətən lazım olmur.
   Elanları jobs.js faylında (və ya Google Sheets-də) əlavə et.
   ===================================================== */
{

// ===== 1. Azərbaycanın şəhərləri =====
const AZ_CITIES = [
  "Bakı", "Gəncə", "Sumqayıt", "Mingəçevir", "Şirvan", "Lənkəran", "Naxçıvan", "Şəki",
  "Yevlax", "Xankəndi", "Naftalan", "Şuşa", "Xırdalan", "Ağdam", "Ağdaş", "Ağcabədi",
  "Ağdərə", "Ağstafa", "Ağsu", "Astara", "Babək", "Balakən", "Beyləqan", "Bərdə",
  "Biləsuvar", "Cəbrayıl", "Cəlilabad", "Culfa", "Daşkəsən", "Dəliməmmədli", "Füzuli",
  "Gədəbəy", "Goranboy", "Göyçay", "Göygöl", "Hacıqabul", "Horadiz", "İmişli", "İsmayıllı",
  "Kəlbəcər", "Kürdəmir", "Laçın", "Lerik", "Liman", "Masallı", "Neftçala", "Oğuz",
  "Ordubad", "Qax", "Qazax", "Qəbələ", "Qobustan", "Quba", "Qubadlı", "Qusar", "Saatlı",
  "Sabirabad", "Salyan", "Siyəzən", "Şabran", "Şahbuz", "Şamaxı", "Şəmkir", "Şərur",
  "Tərtər", "Tovuz", "Ucar", "Xaçmaz", "Xızı", "Xocalı", "Xocavənd", "Xudat", "Yardımlı",
  "Zaqatala", "Zəngilan", "Zərdab"
];
const REMOTE = "Uzaqdan (onlayn)";

// ===== 2. Sektorların sancaq rəngləri və ikonları =====
const SECTOR_COLORS = {
  "Satış": "#e0242f",
  "Xidmət": "#f2b705",
  "Anbar və Logistika": "#2f7de1",
  "Call-mərkəz": "#8e44c9",
  "Ofis və Bank": "#0aa3b5",
  "Təcrübə proqramları": "#1f9d6b"
};

// Kiçik ikonlar (SVG xətləri). Yeni sektor üçün ikon yoxdursa, sancaq ikonu göstərilir.
const SECTOR_ICONS = {
  "Satış": "M6 8h12l-1 12H7L6 8z M9 8V7a3 3 0 0 1 6 0v1",
  "Xidmət": "M5 10h11v4a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5v-4z M16 11h1.5a2.5 2.5 0 0 1 0 5H16 M8.5 4.5v2.5 M12 4.5v2.5",
  "Anbar və Logistika": "M3.5 7.5 12 3.5l8.5 4v9L12 20.5l-8.5-4v-9z M3.5 7.5 12 11.5l8.5-4 M12 11.5v9",
  "Call-mərkəz": "M5 14v-2a7 7 0 0 1 14 0v2 M5 14h3v5H6a1 1 0 0 1-1-1v-4z M19 14h-3v5h2a1 1 0 0 0 1-1v-4z M17 19c0 1.3-1.8 2-4 2",
  "Ofis və Bank": "M4 8.5h16V19H4z M9 8.5V5.5h6v3 M4 13h16",
  "Təcrübə proqramları": "M2.5 9.5 12 5l9.5 4.5L12 14 2.5 9.5z M6.5 11.5v4.5c1.5 1.5 3.5 2.2 5.5 2.2s4-.7 5.5-2.2v-4.5 M21.5 9.5v5",
  _default: "M12 21v-7 M7 9a5 5 0 1 0 10 0A5 5 0 0 0 7 9z"
};
function iconOf(sector) {
  const d = SECTOR_ICONS[sector] || SECTOR_ICONS._default;
  return `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
}

// "Yalnız təcrübə tələb etməyənlər" seçiləndə bu dəyərlər göstərilir
const NO_EXP_VALUES = ["Tələb olunmur", "Üstünlükdür, şərt deyil"];
const EXTRA_COLORS = ["#ff7a1a", "#0aa3b5", "#d63384", "#5b6b7a"];

// Kağızların lövhədə bir az əyri durması üçün
const TILTS = [-1.1, 0.8, -0.5, 1.2, -0.9, 0.4];

// ===== 3. Köməkçi funksiyalar =====
const DAY = 24 * 60 * 60 * 1000;
const MONTHS = ["yanvar", "fevral", "mart", "aprel", "may", "iyun",
  "iyul", "avqust", "sentyabr", "oktyabr", "noyabr", "dekabr"];

// "2026-12-05" və ya "05.12.2026" -> "2026-12-05". Tanınmasa: ""
function toISO(text) {
  const s = String(text ?? "").trim();
  let m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  if (m) return `${m[1]}-${m[2].padStart(2, "0")}-${m[3].padStart(2, "0")}`;
  m = s.match(/^(\d{1,2})[./](\d{1,2})[./](\d{4})$/);
  if (m) return `${m[3]}-${m[2].padStart(2, "0")}-${m[1].padStart(2, "0")}`;
  return "";
}

// "2026-12-05" -> yerli vaxtla tarix (boşdursa null)
function parseDate(text) {
  if (!text) return null;
  const [y, m, d] = text.split("-").map(Number);
  return new Date(y, m - 1, d);
}
function today() {
  const n = new Date();
  return new Date(n.getFullYear(), n.getMonth(), n.getDate());
}
function formatDate(text) {
  const d = parseDate(text);
  return d ? d.getDate() + " " + MONTHS[d.getMonth()] : "";
}
function daysLeft(job) {
  if (!job.deadline) return null;
  return Math.round((parseDate(job.deadline) - today()) / DAY);
}
function isExpired(job) {
  const left = daysLeft(job);
  return left !== null && left < 0;
}
function isNew(job) {
  return Boolean(job.date) && (today() - parseDate(job.date)) / DAY <= 3;
}

// Mətni HTML-də təhlükəsiz göstərmək üçün
function esc(text) {
  return String(text ?? "").replace(/[&<>"']/g, c =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}

// Yalnız https:// ilə başlayan linklərə icazə veririk
function safeUrl(url) {
  return /^https:\/\//i.test(String(url ?? "").trim()) ? String(url).trim() : "";
}

// Axtarış üçün mətni sadələşdiririk: "Satış" -> "satis", "İŞÇİ" -> "isci"
// Belə ki, istifadəçi ş, ə, ı hərflərini yazmasa da elan tapılır.
function norm(text) {
  return String(text ?? "")
    .toLocaleLowerCase("az")
    .replace(/ı/g, "i")
    .replace(/ə/g, "e")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

// Siyahıda hər dəyərdən neçə dənə var: { "Bakı": 9, "Gəncə": 1 }
function countBy(list, key) {
  const result = {};
  list.forEach(item => { result[item[key]] = (result[item[key]] || 0) + 1; });
  return result;
}

// Hər hərf yazılanda yox, yazmağı dayandıranda axtarır — sayt donmur
function debounce(fn, ms) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}

function colorOf(sector) {
  if (SECTOR_COLORS[sector]) return SECTOR_COLORS[sector];
  let sum = 0;
  for (const ch of String(sector)) sum += ch.charCodeAt(0);
  return EXTRA_COLORS[sum % EXTRA_COLORS.length];
}

// jobs.js-dəki SITE ayarları (yoxdursa boş)
const CONFIG = typeof SITE !== "undefined" ? SITE : {};

// ===== 4. Elanları yükləmək =====
// SITE.sheet doldurulubsa, elanlar Google Sheets cədvəlindən oxunur.
// Boşdursa və ya cədvəl açılmasa, jobs.js-dəki siyahı istifadə olunur.

// Cədvəlin başlıqları Azərbaycan dilində də, ingiliscə də ola bilər
const COLUMNS = {
  title: ["title", "vezife"],
  company: ["company", "sirket"],
  sector: ["sector", "sahe"],
  city: ["city", "seher"],
  salary: ["salary", "maas"],
  type: ["type", "is novu"],
  experience: ["experience", "tecrube"],
  note: ["note", "qeyd"],
  date: ["date", "derc tarixi"],
  deadline: ["deadline", "son tarix"],
  link: ["link", "kecid"]
};

// CSV mətnini sətir və xanalara bölür (dırnaq içindəki vergülləri də nəzərə alır)
function parseCSV(text) {
  const rows = [];
  let row = [], field = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n") { row.push(field); rows.push(row); row = []; field = ""; }
    else if (c !== "\r") field += c;
  }
  if (field || row.length) { row.push(field); rows.push(row); }
  return rows;
}

function jobsFromCSV(text) {
  const [header, ...rows] = parseCSV(text.replace(/^﻿/, ""));
  if (!header) return [];
  const names = header.map(h => norm(h).trim());
  const index = {};
  for (const [key, aliases] of Object.entries(COLUMNS)) {
    index[key] = names.findIndex(n => aliases.includes(n));
  }
  return rows.map(cells => {
    const job = {};
    for (const key of Object.keys(COLUMNS)) {
      job[key] = index[key] >= 0 ? String(cells[index[key]] ?? "").trim() : "";
    }
    return job;
  });
}

async function loadJobs() {
  const builtIn = typeof jobs !== "undefined" ? jobs : [];
  const sheet = safeUrl(CONFIG.sheet);
  if (!sheet) return builtIn;
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    const response = await fetch(sheet, { signal: controller.signal });
    clearTimeout(timer);
    if (!response.ok) throw new Error("Cədvəl açılmadı: " + response.status);
    const list = jobsFromCSV(await response.text());
    if (!list.some(job => job.title && safeUrl(job.link))) throw new Error("Cədvəldə elan tapılmadı");
    return list;
  } catch (error) {
    console.warn("Google Sheets oxunmadı, jobs.js istifadə olunur.", error);
    return builtIn;
  }
}

// Elanı yoxlayırıq və axtarış mətnini bir dəfə hazırlayırıq
function prepare(list) {
  return list
    .map(job => ({
      ...job,
      title: String(job.title ?? "").trim(),
      company: String(job.company ?? "").trim() || "Şirkət qeyd olunmayıb",
      sector: String(job.sector ?? "").trim() || "Digər",
      city: String(job.city ?? "").trim() || "Qeyd olunmayıb",
      salary: String(job.salary ?? "").trim() || "Razılaşma ilə",
      type: String(job.type ?? "").trim() || "Qeyd olunmayıb",
      experience: String(job.experience ?? "").trim() || "Qeyd olunmayıb",
      date: toISO(job.date),
      deadline: toISO(job.deadline),
      link: safeUrl(job.link)
    }))
    .filter(job => job.title && job.link && !isExpired(job))
    .map((job, i) => ({
      ...job,
      _id: i,
      _text: norm([job.title, job.company, job.sector, job.city, job.type, job.note].join(" "))
    }));
}

// ===== 5. Səhifə elementləri =====
const $ = id => document.getElementById(id);
const ui = {
  form: $("searchForm"), q: $("q"), city: $("city"), type: $("type"), sort: $("sort"),
  noExp: $("noExp"), sectors: $("sectors"), list: $("list"), count: $("count"),
  empty: $("empty"), emptyText: $("emptyText"), reset: $("reset"), showAll: $("showAll"),
  stats: $("stats"), more: $("more"),
  savedOnly: $("savedOnly"), savedCount: $("savedCount"),
  dialog: $("jobDialog"), dialogBody: $("jobDialogBody")
};
let activeJobs = [];
let activeSector = "";

// Bir dəfəyə neçə elan göstərilsin (qalanı "Daha çox göstər" ilə açılır)
const PAGE_SIZE = 12;
let shown = PAGE_SIZE;

// ===== Saxlanılan elanlar =====
// Yalnız bu brauzerdə (localStorage) saxlanılır, heç yerə göndərilmir.
const SAVE_KEY = "iseBasla.saved";
function loadSaved() {
  try { return new Set(JSON.parse(localStorage.getItem(SAVE_KEY) || "[]")); }
  catch { return new Set(); }
}
function storeSaved() {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify([...saved])); } catch { /* brauzer icazə vermir */ }
}
let saved = loadSaved();
let onlySaved = false;

function updateSavedCount() {
  const n = activeJobs.filter(job => saved.has(job.link)).length;
  ui.savedCount.textContent = n;
  ui.savedOnly.setAttribute("aria-pressed", String(onlySaved));
}

// ===== 6. Şəhər siyahısı =====
function fillCities() {
  const counts = countBy(activeJobs, "city");
  const byName = (a, b) => a.localeCompare(b, "az");
  const withJobs = Object.keys(counts).sort(byName);
  const others = [REMOTE, ...[...AZ_CITIES].sort(byName)].filter(c => !counts[c]);

  ui.city.innerHTML =
    '<option value="">Bütün şəhərlər</option>' +
    '<optgroup label="Elan olan şəhərlər">' +
      withJobs.map(c => `<option value="${esc(c)}">${esc(c)} (${counts[c]})</option>`).join("") +
    "</optgroup>" +
    '<optgroup label="Digər şəhərlər">' +
      others.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join("") +
    "</optgroup>";
}

// ===== 7. Sahə düymələri =====
function renderSectors() {
  const counts = countBy(activeJobs, "sector");
  const names = Object.keys(counts).sort((a, b) => counts[b] - counts[a] || a.localeCompare(b, "az"));
  const items = [["", activeJobs.length], ...names.map(n => [n, counts[n]])];

  ui.sectors.innerHTML = items.map(([name, n]) => {
    const on = name === activeSector;
    const color = name ? colorOf(name) : "var(--ink)";
    return `<button type="button" class="chip${on ? " is-on" : ""}" data-sector="${esc(name)}"
      aria-pressed="${on}" style="--pin:${color}">${name ? iconOf(name) : "<i></i>"}${esc(name || "Hamısı")} <span>${n}</span></button>`;
  }).join("");
}

// ===== 8. Filtrləmə =====
function getFiltered() {
  const words = norm(ui.q.value).split(/\s+/).filter(Boolean);
  const city = ui.city.value;
  const type = ui.type.value;
  const onlyNoExp = ui.noExp.checked;

  const result = activeJobs.filter(job =>
    (!activeSector || job.sector === activeSector) &&
    (!city || job.city === city) &&
    (!type || job.type === type) &&
    (!onlyNoExp || NO_EXP_VALUES.includes(job.experience)) &&
    (!onlySaved || saved.has(job.link)) &&
    words.every(word => job._text.includes(word))
  );

  const time = text => parseDate(text)?.getTime() ?? 0;
  if (ui.sort.value === "deadline") {
    const due = job => job.deadline ? time(job.deadline) : Number.MAX_SAFE_INTEGER;
    result.sort((a, b) => due(a) - due(b));
  } else {
    result.sort((a, b) => time(b.date) - time(a.date));
  }
  return result;
}

function hasFilters() {
  return Boolean(ui.q.value.trim() || ui.city.value || ui.type.value || ui.noExp.checked || activeSector || onlySaved);
}

// ===== 9. Bir elan kartı =====
function dueText(job) {
  const left = daysLeft(job);
  if (left === null) return job.date ? `<span class="due">Dərc: ${formatDate(job.date)}</span>` : '<span class="due">Son tarix göstərilməyib</span>';
  if (left === 0) return '<span class="due is-urgent">Bu gün son gündür!</span>';
  if (left <= 3) return `<span class="due is-urgent">Son ${left} gün!</span>`;
  return `<span class="due">Son tarix: ${formatDate(job.deadline)}</span>`;
}

function saveButton(job) {
  const on = saved.has(job.link);
  return `<button type="button" class="save" data-link="${esc(job.link)}" aria-pressed="${on}"
    aria-label="${esc(job.title)} elanını yadda saxla">${on ? "Saxlanıb ✓" : "Yadda saxla"}</button>`;
}

function shareLinkOf(job) {
  let shareText = `${job.title} — ${job.company}, ${job.city}. Maaş: ${job.salary}. Ətraflı: ${job.link}`;
  if (CONFIG.url) shareText += `\n\nDaha çox təcrübəsiz iş: ${CONFIG.url}`;
  return "https://wa.me/?text=" + encodeURIComponent(shareText);
}

function facts(job) {
  return `
      <dl class="facts">
        <div><dt>Şəhər</dt><dd>${esc(job.city)}</dd></div>
        <div><dt>İş növü</dt><dd>${esc(job.type)}</dd></div>
        <div><dt>Təcrübə</dt><dd>${esc(job.experience)}</dd></div>
      </dl>`;
}

function cardHTML(job, i) {
  // "Problemi bildir" yalnız SITE.email doldurulanda görünür
  const reportLink = CONFIG.email
    ? `mailto:${CONFIG.email}?subject=` + encodeURIComponent(`Elan haqqında: ${job.title} — ${job.company}`)
    : "";

  return `
    <article class="notice" style="--pin:${colorOf(job.sector)};--tilt:${TILTS[i % TILTS.length]}deg">
      <span class="pin" aria-hidden="true"></span>
      <div class="notice__head">
        <span class="tag">${iconOf(job.sector)}${esc(job.sector)}</span>
        <span class="head__right">
          ${isNew(job) ? '<span class="badge">Yeni</span>' : ""}
          ${saveButton(job)}
        </span>
      </div>
      <h3><button type="button" class="notice__title" data-open="${job._id}">${esc(job.title)}</button></h3>
      <p class="co">${esc(job.company)}</p>
      <p class="salary">${esc(job.salary)}</p>
      ${facts(job)}
      ${job.note ? `<p class="note">${esc(job.note)}</p>` : ""}
      <div class="notice__foot">
        ${dueText(job)}
        <div class="actions">
          <a class="btn btn--ghost share" href="${esc(shareLinkOf(job))}" target="_blank" rel="noopener"
             aria-label="${esc(job.title)} elanını WhatsApp-da paylaş">Paylaş</a>
          <a class="btn" href="${esc(job.link)}" target="_blank" rel="noopener">Müraciət et</a>
        </div>
      </div>
      <div class="notice__extra">
        <button type="button" class="more-link" data-open="${job._id}">Ətraflı</button>
        ${reportLink ? `<a class="report" href="${esc(reportLink)}">Problemi bildir</a>` : ""}
      </div>
    </article>`;
}

// ===== 10. Elan pəncərəsi =====
function openJob(id) {
  const job = activeJobs.find(j => j._id === Number(id));
  if (!job) return;
  const left = daysLeft(job);
  const dates = [
    job.date ? `<div><dt>Dərc tarixi</dt><dd>${formatDate(job.date)}</dd></div>` : "",
    job.deadline ? `<div><dt>Son tarix</dt><dd>${formatDate(job.deadline)}${left !== null ? ` (${left === 0 ? "bu gün" : left + " gün qalıb"})` : ""}</dd></div>` : ""
  ].join("");

  ui.dialog.style.setProperty("--pin", colorOf(job.sector));
  ui.dialogBody.innerHTML = `
    <div class="sheet__top">
      <span class="tag">${iconOf(job.sector)}${esc(job.sector)}</span>
      <button type="button" class="sheet__close" data-close aria-label="Bağla">✕</button>
    </div>
    <h2 id="jobDialogTitle">${esc(job.title)}</h2>
    <p class="co">${esc(job.company)}</p>
    <p class="salary">${esc(job.salary)}</p>
    <dl class="facts facts--wide">
      <div><dt>Şəhər</dt><dd>${esc(job.city)}</dd></div>
      <div><dt>İş növü</dt><dd>${esc(job.type)}</dd></div>
      <div><dt>Təcrübə</dt><dd>${esc(job.experience)}</dd></div>
      ${dates}
    </dl>
    ${job.note ? `<p class="note">${esc(job.note)}</p>` : ""}
    <div class="check">
      <p class="check__title">Müraciətdən əvvəl yoxla</p>
      <ul>
        <li>Orijinal elanı sona qədər oxu: yaş, dil və iş saatı tələblərinə bax.</li>
        <li>Səndən pul, "təlim haqqı" və ya kart məlumatı istəsələr, müraciət etmə. <a href="beledci.html#saxta">Saxta elanın əlamətləri</a></li>
        <li>CV-n hazır deyilsə, <a href="cv.html">5 dəqiqəyə pulsuz hazırla</a>.</li>
      </ul>
    </div>
    <div class="sheet__actions">
      ${saveButton(job)}
      <a class="btn btn--ghost" href="${esc(shareLinkOf(job))}" target="_blank" rel="noopener">Paylaş</a>
      <a class="btn" href="${esc(job.link)}" target="_blank" rel="noopener">Müraciət et</a>
    </div>`;
  ui.dialog.showModal();
}

ui.dialog.addEventListener("click", event => {
  // Pəncərənin çölünə (qaranlıq fona) və ya ✕ düyməsinə basanda bağlanır
  if (event.target === ui.dialog || event.target.closest("[data-close]")) ui.dialog.close();
});

// ===== 11. Lövhəni çəkirik =====
// more = true olanda əvvəlki kartlar saxlanılır və növbəti 12 əlavə olunur
function render(more = false) {
  shown = more ? shown + PAGE_SIZE : PAGE_SIZE;
  const list = getFiltered();
  const visible = list.slice(0, shown);

  ui.list.innerHTML = visible.map(cardHTML).join("");

  const left = list.length - visible.length;
  ui.more.hidden = left <= 0;
  ui.more.textContent = `Daha çox göstər (${left} elan qalıb)`;

  ui.count.textContent = hasFilters()
    ? `${list.length} elan tapıldı (cəmi ${activeJobs.length})`
    : `Lövhədə ${activeJobs.length} aktiv elan`;

  ui.empty.hidden = list.length > 0;
  ui.reset.hidden = !hasFilters();

  if (list.length === 0) {
    const city = ui.city.value;
    ui.emptyText.textContent = onlySaved && ui.savedCount.textContent === "0"
      ? "Hələ heç bir elan saxlamamısan. Bəyəndiyin elanda \"Yadda saxla\" düyməsini bas."
      : city && !activeJobs.some(j => j.city === city)
        ? `${city} üçün hələ elan yoxdur.`
        : "Bu axtarışa uyğun elan tapılmadı.";
  }
}

function resetAll() {
  activeSector = "";
  ui.q.value = "";
  ui.city.value = "";
  ui.type.value = "";
  ui.sort.value = "new";
  ui.noExp.checked = false;
  onlySaved = false;
  updateSavedCount();
  renderSectors();
  render();
}

// ===== 12. İstifadəçi hərəkətləri =====
const update = () => render(false);
ui.q.addEventListener("input", debounce(update, 150));
[ui.city, ui.type, ui.sort, ui.noExp].forEach(control => control.addEventListener("change", update));
ui.more.addEventListener("click", () => render(true));

ui.savedOnly.addEventListener("click", () => {
  onlySaved = !onlySaved;
  updateSavedCount();
  update();
});

// "Yadda saxla" düyməsi (kartlarda və pəncərədə)
function toggleSave(link) {
  if (saved.has(link)) saved.delete(link); else saved.add(link);
  storeSaved();
  updateSavedCount();
  const on = saved.has(link);
  document.querySelectorAll(".save").forEach(button => {
    if (button.dataset.link !== link) return;
    button.setAttribute("aria-pressed", String(on));
    button.textContent = on ? "Saxlanıb ✓" : "Yadda saxla";
  });
  if (onlySaved) update();
}

document.addEventListener("click", event => {
  const saveBtn = event.target.closest(".save");
  if (saveBtn) { toggleSave(saveBtn.dataset.link); return; }
  const openBtn = event.target.closest("[data-open]");
  if (openBtn && ui.list.contains(openBtn)) openJob(openBtn.dataset.open);
});

ui.form.addEventListener("submit", event => {
  event.preventDefault();
  update();
  ui.q.blur(); // telefonda klaviaturanı bağlayır
  $("elanlar").scrollIntoView();
});

ui.sectors.addEventListener("click", event => {
  const button = event.target.closest(".chip");
  if (!button) return;
  activeSector = button.dataset.sector;
  renderSectors();
  render();
});

ui.reset.addEventListener("click", resetAll);
ui.showAll.addEventListener("click", resetAll);

// ===== 13. İşəgötürən bölməsi (jobs.js-də SITE doldurulubsa) =====
const formUrl = /^https:\/\/(docs\.google\.com\/forms\/|forms\.gle\/)/.test(CONFIG.employerForm || "")
  ? CONFIG.employerForm : "";
if (CONFIG.email || CONFIG.whatsapp || formUrl) {
  const links = [];
  if (formUrl) {
    links.push(`<a class="btn" href="${esc(formUrl)}" target="_blank" rel="noopener">Elan formunu doldur</a>`);
  }
  if (CONFIG.whatsapp) {
    const number = String(CONFIG.whatsapp).replace(/\D/g, "");
    links.push(`<a class="btn${formUrl ? " btn--ghost" : ""}" href="https://wa.me/${esc(number)}" target="_blank" rel="noopener">WhatsApp: +${esc(number)}</a>`);
  }
  if (CONFIG.email) {
    links.push(`<a class="btn btn--ghost" href="mailto:${esc(CONFIG.email)}">${esc(CONFIG.email)}</a>`);
    $("reportMail").href = "mailto:" + CONFIG.email + "?subject=" + encodeURIComponent("Elan haqqında şikayət");
    $("reportNote").hidden = false;
  }
  $("contactLinks").innerHTML = links.join("");
  $("isegoturen").hidden = false;
}

// ===== 13b. Ziyarətçi sayğacı (jobs.js-də SITE.goatcounter doldurulanda) =====
if (/^[a-z0-9-]+$/.test(CONFIG.goatcounter || "")) {
  const counter = document.createElement("script");
  counter.async = true;
  counter.src = "https://gc.zgo.at/count.js";
  counter.dataset.goatcounter = `https://${CONFIG.goatcounter}.goatcounter.com/count`;
  document.body.appendChild(counter);
  $("privacy").textContent += " Ziyarətçi sayı GoatCounter ilə anonim hesablanır: cookie istifadə olunmur, kimin baxdığı bilinmir.";
}

// ===== 13c. Saytı paylaş və Telegram kanalı (SITE.url / SITE.telegram doldurulanda) =====
const heroLinks = [];
if (/^https:\/\//.test(CONFIG.url || "")) {
  const text = "Təcrübə tələb etməyən iş elanları — pulsuz: " + CONFIG.url;
  heroLinks.push(`<a class="btn btn--line" href="https://wa.me/?text=${encodeURIComponent(text)}" target="_blank" rel="noopener">Saytı dostuna göndər</a>`);
}
if (/^https:\/\/t\.me\//.test(CONFIG.telegram || "")) {
  heroLinks.push(`<a class="btn btn--line" href="${esc(CONFIG.telegram)}" target="_blank" rel="noopener">Yeni elanlar Telegram-da</a>`);
}
if (heroLinks.length) $("heroActions").insertAdjacentHTML("beforeend", heroLinks.join(""));

// ===== 14. Başlanğıc =====
function showStats() {
  const latest = toISO(CONFIG.updated) || activeJobs.reduce((max, j) => (j.date > max ? j.date : max), "");
  const sectorCount = Object.keys(countBy(activeJobs, "sector")).length;
  ui.stats.textContent = `${activeJobs.length} aktiv elan · ${sectorCount} sahə` +
    (latest ? ` · Son yenilənmə: ${formatDate(latest)}` : "");
}

loadJobs().then(list => {
  activeJobs = prepare(list);
  showStats();
  fillCities();
  renderSectors();
  updateSavedCount();
  render();
});

}
