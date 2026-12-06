/* =====================================================
   İşə Başla — bütün səhifələr üçün ümumi kod
   (işıqlı/qaranlıq rejim düyməsi və il)
   ===================================================== */
{
  const THEME_KEY = "iseBasla.theme";
  const root = document.documentElement;
  const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");

  const SUN = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg>';
  const MOON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>';

  // Saytın öz seçimi "data-site-theme"-də saxlanılır.
  // Sayt başqa səhifənin içində açılanda (məsələn, claude.ai) o səhifə "data-theme"-ni
  // özü dəyişə bilər — ona görə öz düyməmiz ayrıca atributla işləyir və həmişə üstündür.
  function current() {
    return root.dataset.siteTheme || root.dataset.theme || (darkQuery.matches ? "dark" : "light");
  }

  function paint() {
    const dark = current() === "dark";
    document.querySelectorAll("[data-theme-toggle]").forEach(btn => {
      btn.innerHTML = dark ? SUN : MOON;
      btn.setAttribute("aria-label", dark ? "İşıqlı rejimə keç" : "Qaranlıq rejimə keç");
      btn.title = dark ? "İşıqlı rejim" : "Qaranlıq rejim";
    });
  }

  // Seçimi birbaşa <html> elementinə yazırıq: bəzi səhifələr (məsələn, claude.ai)
  // öz rejimini oraya yazır, bizim seçim isə onu üstələməlidir.
  function apply() {
    const chosen = root.dataset.siteTheme;
    if (chosen && root.style.colorScheme !== chosen) root.style.colorScheme = chosen;
  }

  document.addEventListener("click", event => {
    if (!event.target.closest("[data-theme-toggle]")) return;
    const next = current() === "dark" ? "light" : "dark";
    root.dataset.siteTheme = next;
    try { localStorage.setItem(THEME_KEY, next); } catch { /* brauzer icazə vermir */ }
    apply();
    paint();
  });
  darkQuery.addEventListener("change", paint);
  // Kənar səhifə rejimi sonradan dəyişsə, bizim seçimi yenidən tətbiq edirik
  new MutationObserver(() => { apply(); paint(); })
    .observe(root, { attributes: true, attributeFilter: ["data-theme", "style"] });
  apply();
  paint();

  document.querySelectorAll("[data-year]").forEach(el => { el.textContent = new Date().getFullYear(); });
}
