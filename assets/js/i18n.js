/* ==========================================================================
   MALI CREATION (PVT) LTD — Lightweight EN / SI Language Switcher
   Switches key UI labels cleanly & persists preference in localStorage
   ========================================================================== */

(function () {
  const SI_DICT = {
    "Home": "මුල් පිටුව",
    "About Us": "අප ගැන",
    "Services": "සේවාවන්",
    "Portfolio": "අපගේ නිර්මාණ",
    "Contact Us": "අමතන්න",
    "Get a Quote": "මිල ගණන් විමසන්න",
    "Explore Our Work": "අපගේ නිර්මාණ බලන්න",
    "Request a Quote": "මිල ගණන් ලබාගන්න",
    "View All Services": "සියලු සේවාවන්",
    "View All Projects": "සියලු නිර්මාණ",
    "Making Brands": "ඔබේ සන්නාමය",
    "Impossible to Ignore.": "අමතක නොවන ලෙස.",
    "Signage That": "කැපී පෙනෙන",
    "Stands Out.": "පුවරු නිර්මාණ.",
    "Spaces That": "ඔබේ කතාව කියන",
    "Tell Your Story.": "ප්‍රදර්ශන අවකාශ.",
    "Creating Memorable": "අමතක නොවන",
    "Experiences.": "උත්සව අත්දැකීම්.",
    "Our Work.": "අපගේ නිර්මාණ.",
    "Your Inspiration.": "ඔබේ ආභාෂය.",
    "Why Choose Us": "අපව තෝරා ගන්නේ ඇයි",
    "Our Clients": "අපගේ පාරිභෝගිකයින්",
    "Let's Create Something Extraordinary.": "විශිෂ්ට නිර්මාණයක් එක්ව ගොඩනගමු.",
    "Download Company Profile": "සමාගම් පැතිකඩ බාගන්න",
    "Send via WhatsApp": "WhatsApp හරහා යවන්න",
    "Chat on WhatsApp": "WhatsApp පණිවිඩයක්"
  };

  function applyLang(lang) {
    document.documentElement.setAttribute("data-lang", lang);
    document.documentElement.setAttribute("lang", lang === "si" ? "si" : "en");
    document.querySelectorAll(".lang-btn").forEach(btn => {
      btn.classList.toggle("is-active", btn.dataset.lang === lang);
      btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
    });

    document.querySelectorAll("[data-i18n]").forEach(el => {
      if (!el.dataset.enOriginal) {
        el.dataset.enOriginal = el.textContent.trim();
      }
      const key = el.dataset.enOriginal;
      el.textContent = lang === "si" && SI_DICT[key] ? SI_DICT[key] : key;
    });

    try {
      localStorage.setItem("mali_lang", lang);
    } catch (_) {}
  }

  document.addEventListener("DOMContentLoaded", () => {
    let saved = "en";
    try {
      saved = localStorage.getItem("mali_lang") || "en";
    } catch (_) {}

    document.querySelectorAll(".lang-btn").forEach(btn => {
      btn.addEventListener("click", () => applyLang(btn.dataset.lang));
    });

    if (saved === "si") {
      applyLang("si");
    }
  });

  window.maliApplyLang = applyLang;
})();
