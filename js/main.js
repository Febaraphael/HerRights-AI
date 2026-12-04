(function () {
  const page = location.pathname.split("/").pop() || "index.html";
  const mark = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 4 6v5c0 5.2 3.4 9.7 8 11 4.6-1.3 8-5.8 8-11V6z" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 7v10M7 12h10" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`;
  const navItems = [
    ["index.html","nav.home"],["rights.html","nav.rights"],["chatbot.html","nav.ai"],["complaint.html","nav.complaint"],["resources.html","nav.resources"],["about.html","nav.about"],["feedback.html","nav.feedback"]
  ];
  function active(file) { return file === page ? " active" : ""; }
  function langName() { return window.HerRightsLanguage.lang === "en" ? "മലയാളം" : "English"; }
  function headerTemplate() {
    const nav = navItems.map(([file,key]) => `<a class="${active(file).trim()}" href="${file}" data-i18n="${key}"></a>`).join("");
    return `<header class="site-header"><div class="container nav-wrap">
      <a class="brand" href="index.html" aria-label="HerRights home"><span class="brand-mark">${mark}</span><span class="brand-text">HerRights</span></a>
      <nav class="nav-links" id="nav-links" aria-label="Primary navigation">${nav}</nav>
      <div class="nav-actions"><button id="lang-switch" class="lang-button" type="button" aria-label="Switch language">${langName()}</button><button id="theme-toggle" class="icon-button" type="button" aria-label="Toggle theme">◐</button><button id="menu-toggle" class="icon-button menu-button" type="button" aria-label="Open menu">☰</button></div>
    </div></header>`;
  }
  function footerTemplate() {
    return `<footer class="site-footer"><div class="container"><div class="footer-grid"><div><a class="brand" href="index.html" style="color:white"><span class="brand-mark">${mark}</span><span>HerRights</span></a><p data-i18n="footer.tagline"></p></div><div><h3 data-i18n="footer.explore"></h3><a href="rights.html" data-i18n="nav.rights"></a><a href="chatbot.html" data-i18n="nav.ai"></a><a href="complaint.html" data-i18n="nav.complaint"></a></div><div><h3 data-i18n="footer.support"></h3><a href="resources.html" data-i18n="nav.resources"></a><a href="privacy.html" data-i18n="footer.privacy"></a><a href="feedback.html" data-i18n="nav.feedback"></a></div></div><div class="footer-bottom" data-i18n="common.disclaimer"></div></div></footer><a class="floating-chat" href="chatbot.html" aria-label="Open HerRights AI Assistant"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z"/><path d="M8 10h8M8 14h5"/></svg></a>`;
  }
  document.getElementById("site-header").innerHTML = headerTemplate();
  document.getElementById("site-footer").innerHTML = footerTemplate();
  const theme = localStorage.getItem("herrights-theme") || "light";
  if (theme === "dark") document.body.classList.add("dark");
  document.getElementById("theme-toggle").addEventListener("click", () => {
    document.body.classList.toggle("dark");
    localStorage.setItem("herrights-theme", document.body.classList.contains("dark") ? "dark" : "light");
  });
  document.getElementById("menu-toggle").addEventListener("click", () => document.getElementById("nav-links").classList.toggle("open"));
  document.getElementById("lang-switch").addEventListener("click", () => {
    window.HerRightsLanguage.set(window.HerRightsLanguage.lang === "en" ? "ml" : "en");
  });
  window.addEventListener("languagechange", () => {
    document.getElementById("lang-switch").textContent = window.HerRightsLanguage.lang === "en" ? "മലയാളം" : "English";
  });
  window.HerRightsLanguage.init();
})();
