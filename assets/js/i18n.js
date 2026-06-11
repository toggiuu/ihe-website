/* =========================================================
   IHE — i18n (다국어) 시스템
   ---------------------------------------------------------
   사용법:
   1) 번역 대상 요소에 data-i18n="키" 를 추가합니다.
      (속성 번역은 data-i18n-attr="placeholder|title|aria-label" 사용)
   2) 한국어(ko)는 HTML에 그대로 둔 텍스트가 기본값입니다.
      → ko 사전을 따로 채우지 않아도 됩니다(최초 로드 시 자동 캡처).
   3) 영문/중문을 추가할 땐 아래 I18N.en / I18N.zh 객체에
      "키": "번역문" 형태로만 채우면 됩니다. 키가 없으면 한국어로 폴백.
   ========================================================= */

const I18N = {
  // 한국어: 비워둡니다(HTML의 원본 텍스트를 기본값으로 사용).
  ko: {},

  // -------- 영문 (TODO: 번역 채우기) --------
  en: {
    // 공통 / 네비게이션
    "nav.about":    "About",
    "nav.products": "Products",
    "nav.rnd":      "R&D",
    "nav.contact":  "Contact",
    "logo.sub":     "Precursor & Hydrogen",
    "cta.inquiry":  "Get in touch",
    "cta.products": "View products",
    // 필요한 키를 계속 추가하세요. 누락 키는 자동으로 한국어로 표시됩니다.
  },

  // -------- 중문 (TODO: 번역 채우기) --------
  zh: {
    "nav.about":    "公司简介",
    "nav.products": "产品介绍",
    "nav.rnd":      "研究开发",
    "nav.contact":  "客户咨询",
    "cta.inquiry":  "联系我们",
    "cta.products": "查看产品",
    // 키 누락 시 한국어로 폴백됩니다.
  },
};

const I18nManager = (() => {
  const SUPPORTED = ["ko", "en", "zh"];
  const STORAGE_KEY = "ihe-lang";
  let current = "ko";

  // 최초 로드 시 한국어 원본 텍스트를 ko 사전에 캡처 → 다른 언어에서 한국어로 폴백 가능
  function captureBase() {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!(key in I18N.ko)) I18N.ko[key] = el.innerHTML;
    });
    document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
      const attr = el.getAttribute("data-i18n-attr");
      const key = el.getAttribute("data-i18n");
      const storeKey = key + "@" + attr;
      if (!(storeKey in I18N.ko)) I18N.ko[storeKey] = el.getAttribute(attr) || "";
    });
  }

  function translate(el, key) {
    const attr = el.getAttribute("data-i18n-attr");
    if (attr) {
      const storeKey = key + "@" + attr;
      const val = pick(storeKey);
      if (val != null) el.setAttribute(attr, val);
    } else {
      const val = pick(key);
      if (val != null) el.innerHTML = val;
    }
  }

  // 현재 언어 → 없으면 한국어 폴백
  function pick(key) {
    const dict = I18N[current] || {};
    if (key in dict && dict[key] !== "") return dict[key];
    return I18N.ko[key];
  }

  function apply(lang) {
    if (!SUPPORTED.includes(lang)) lang = "ko";
    current = lang;
    document.documentElement.setAttribute("lang", lang);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      translate(el, el.getAttribute("data-i18n"));
    });

    // 언어 버튼 활성 상태
    document.querySelectorAll(".lang__btn").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.lang === lang);
    });

    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
  }

  function init() {
    captureBase();
    let saved = "ko";
    try { saved = localStorage.getItem(STORAGE_KEY) || "ko"; } catch (e) {}
    apply(saved);

    document.querySelectorAll(".lang__btn").forEach((btn) => {
      btn.addEventListener("click", () => apply(btn.dataset.lang));
    });
  }

  return { init, apply, get current() { return current; } };
})();

document.addEventListener("DOMContentLoaded", I18nManager.init);
