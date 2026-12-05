/* =====================================================
   İşə Başla — əsas kod (axtarış, filtrlər, elan lövhəsi)
   Bu faylı dəyişmək adətən lazım olmur.
   Elanları jobs.js faylında əlavə et.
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

// ===== 2. Sektorların sancaq rəngləri =====
const SECTOR_COLORS = {
  "Satış": "#e0242f",
  "Xidmət": "#f2b705",
  "Anbar və Logistika": "#2f7de1",
  "Call-mərkəz": "#8e44c9",
  "Ofis və Bank": "#0aa3b5",
  "Təcrübə proqramları": "#1f9d6b"
};

// "Yalnız təcrübə tələb etməyənlər" seçiləndə bu dəyərlər göstərilir
const NO_EXP_VALUES = ["Tələb olunmur", "Üstünlükdür, şərt deyil"];
const EXTRA_COLORS = ["#ff7a1a", "#0aa3b5", "#d63384", "#5b6b7a"];

// Kağızların lövhədə bir az əyri durması üçün
const TILTS = [-1.1, 0.8, -0.5, 1.2, -0.9, 0.4];

// ===== 3. Köməkçi funksiyalar =====
const DAY = 24 * 60 * 60 * 1000;
const MONTHS = ["yanvar", "fevral", "mart", "aprel", "may", "iyun",
  "iyul", "avqust", "sentyabr", "oktyabr", "noyabr", "dekabr"];

// "2026-12-05" -> yerli vaxtla tarix
function parseDate(text) {
  const [y, m, d] = text.split("-").map(Number);
  return new Date(y, m - 1, d);
}
function today() {
  const n = new Date();
  return new Date(n.getFullYear(), n.getMonth(), n.getDate());
}
function formatDate(text) {
  const d = parseDate(text);
  return d.getDate() + " " + MONTHS[d.getMonth()];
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
  return (today() - parseDate(job.date)) / DAY <= 3;
}

// Mətni HTML-də təhlükəsiz göstərmək üçün
function esc(text) {
  return String(text ?? "").replace(/[&<>"']/g, c =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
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
  for (const ch of sector) sum += ch.charCodeAt(0);
  return EXTRA_COLORS[sum % EXTRA_COLORS.length];
}

// ===== 4. Aktiv elanlar (vaxtı keçənlər çıxarılır) =====
// Axtarış mətnini bir dəfə hazırlayırıq ki, hər axtarışda yenidən hesablanmasın.
const activeJobs = jobs
  .filter(job => !isExpired(job))
  .map(job => ({
    ...job,
    _text: norm([job.title, job.company, job.sector, job.city, job.type, job.note].join(" "))
  }));

// ===== 5. Səhifə elementləri =====
const $ = id => document.getElementById(id);
const ui = {
  form: $("searchForm"), q: $("q"), city: $("city"), type: $("type"), sort: $("sort"),
  noExp: $("noExp"), sectors: $("sectors"), list: $("list"), count: $("count"),
  empty: $("empty"), emptyText: $("emptyText"), reset: $("reset"), showAll: $("showAll"),
  stats: $("stats")
};
let activeSector = "";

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
      aria-pressed="${on}" style="--pin:${color}"><i></i>${esc(name || "Hamısı")} <span>${n}</span></button>`;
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
    words.every(word => job._text.includes(word))
  );

  if (ui.sort.value === "deadline") {
    const due = job => job.deadline ? parseDate(job.deadline).getTime() : Number.MAX_SAFE_INTEGER;
    result.sort((a, b) => due(a) - due(b));
  } else {
    result.sort((a, b) => parseDate(b.date) - parseDate(a.date));
  }
  return result;
}

function hasFilters() {
  return Boolean(ui.q.value.trim() || ui.city.value || ui.type.value || ui.noExp.checked || activeSector);
}

// ===== 9. Bir elan kartı =====
function dueText(job) {
  const left = daysLeft(job);
  if (left === null) return `<span class="due">Dərc: ${formatDate(job.date)}</span>`;
  if (left === 0) return '<span class="due is-urgent">Bu gün son gündür!</span>';
  if (left <= 3) return `<span class="due is-urgent">Son ${left} gün!</span>`;
  return `<span class="due">Son tarix: ${formatDate(job.deadline)}</span>`;
}

function cardHTML(job, i) {
  const shareText = `${job.title} — ${job.company}, ${job.city}. Maaş: ${job.salary}. Ətraflı: ${job.link}`;
  const shareLink = "https://wa.me/?text=" + encodeURIComponent(shareText);

  return `
    <article class="notice" style="--pin:${colorOf(job.sector)};--tilt:${TILTS[i % TILTS.length]}deg">
      <span class="pin" aria-hidden="true"></span>
      <div class="notice__head">
        <span class="tag">${esc(job.sector)}</span>
        ${isNew(job) ? '<span class="badge">Yeni</span>' : ""}
      </div>
      <h3>${esc(job.title)}</h3>
      <p class="co">${esc(job.company)}</p>
      <p class="salary">${esc(job.salary)}</p>
      <dl class="facts">
        <div><dt>Şəhər</dt><dd>${esc(job.city)}</dd></div>
        <div><dt>İş növü</dt><dd>${esc(job.type)}</dd></div>
        <div><dt>Təcrübə</dt><dd>${esc(job.experience || "Qeyd olunmayıb")}</dd></div>
      </dl>
      ${job.note ? `<p class="note">${esc(job.note)}</p>` : ""}
      <div class="notice__foot">
        ${dueText(job)}
        <div class="actions">
          <a class="btn btn--ghost share" href="${esc(shareLink)}" target="_blank" rel="noopener"
             aria-label="${esc(job.title)} elanını WhatsApp-da paylaş">Paylaş</a>
          <a class="btn" href="${esc(job.link)}" target="_blank" rel="noopener">Müraciət et</a>
        </div>
      </div>
    </article>`;
}

// ===== 10. Lövhəni çəkirik =====
function render() {
  const list = getFiltered();

  ui.list.innerHTML = list.map(cardHTML).join("");
  ui.count.textContent = hasFilters()
    ? `${list.length} elan tapıldı (cəmi ${activeJobs.length})`
    : `Lövhədə ${activeJobs.length} aktiv elan`;

  ui.empty.hidden = list.length > 0;
  ui.reset.hidden = !hasFilters();

  if (list.length === 0) {
    const city = ui.city.value;
    ui.emptyText.textContent = city && !activeJobs.some(j => j.city === city)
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
  renderSectors();
  render();
}

// ===== 11. İstifadəçi hərəkətləri =====
ui.q.addEventListener("input", debounce(render, 150));
[ui.city, ui.type, ui.sort, ui.noExp].forEach(control => control.addEventListener("change", render));

ui.form.addEventListener("submit", event => {
  event.preventDefault();
  render();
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

// ===== 12. İşəgötürən bölməsi (jobs.js-də SITE doldurulubsa) =====
if (typeof SITE !== "undefined" && (SITE.email || SITE.whatsapp)) {
  const links = [];
  if (SITE.whatsapp) {
    const number = String(SITE.whatsapp).replace(/\D/g, "");
    links.push(`<a class="btn" href="https://wa.me/${esc(number)}" target="_blank" rel="noopener">WhatsApp: +${esc(number)}</a>`);
  }
  if (SITE.email) {
    links.push(`<a class="btn btn--ghost" href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a>`);
  }
  $("contactLinks").innerHTML = links.join("");
  $("isegoturen").hidden = false;
}

// ===== 13. Başlanğıc =====
const latest = activeJobs.reduce((max, j) => (j.date > max ? j.date : max), "");
const sectorCount = Object.keys(countBy(activeJobs, "sector")).length;
ui.stats.textContent = `${activeJobs.length} aktiv elan · ${sectorCount} sahə` +
  (latest ? ` · Son yenilənmə: ${formatDate(latest)}` : "");
$("year").textContent = new Date().getFullYear();

fillCities();
renderSectors();
render();

}
