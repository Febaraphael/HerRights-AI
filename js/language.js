(function () {
  window.HerRightsLanguage = {
    lang: localStorage.getItem("herrights-lang") || "en",
    strings: {},
    async init() {
      try {
        const response = await fetch(`data/locales/${this.lang}.json`);
        if (!response.ok) throw new Error("Locale unavailable");
        this.strings = await response.json();
      } catch (_) {
        this.strings = {};
      }
      document.documentElement.lang = this.lang;
      this.apply();
    },
    get(path) {
      return path.split(".").reduce((value, key) => value && value[key], this.strings);
    },
    apply() {
      document.querySelectorAll("[data-i18n]").forEach((element) => {
        const value = this.get(element.dataset.i18n);
        if (typeof value === "string") element.textContent = value;
      });
      document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
        const value = this.get(element.dataset.i18nPlaceholder);
        if (typeof value === "string") element.placeholder = value;
      });
      window.dispatchEvent(new CustomEvent("languagechange", { detail: { lang: this.lang } }));
    },
    set(lang) {
      this.lang = lang;
      localStorage.setItem("herrights-lang", lang);
      this.init();
    }
  };
})();
