/* ==========================================================================
   앙드레방문요양센터 — 공통 스크립트
   외부 라이브러리·추적 도구·쿠키를 사용하지 않습니다.
   ========================================================================== */

/* --------------------------------------------------------------------------
   링크 설정
   값이 비어 있으면 해당 버튼은 화면에 나타나지 않습니다.
   대표님 확인 후 아래 두 줄만 채우면 바로 노출됩니다.
   -------------------------------------------------------------------------- */
window.SITE_CONFIG = {
  // ① 카카오톡 채널 공개 URL (예: "https://pf.kakao.com/_xxxxxxxx")
  kakaoUrl: "https://pf.kakao.com/_PvHvX",
  // ② 상담 신청서 링크 (예: Google Forms 주소)
  formUrl: ""
};

(function () {
  "use strict";

  var cfg = window.SITE_CONFIG || {};

  /* 1) 설정된 링크만 노출 ------------------------------------------------- */
  document.querySelectorAll("[data-kakao-link]").forEach(function (el) {
    if (cfg.kakaoUrl) {
      el.href = cfg.kakaoUrl;
      el.hidden = false;
    } else {
      el.remove();
    }
  });

  document.querySelectorAll("[data-form-link]").forEach(function (el) {
    if (cfg.formUrl) {
      el.href = cfg.formUrl;
      el.hidden = false;
    } else {
      el.remove();
    }
  });

  /* 2) FAQ 아코디언: 한 번에 하나만 열리도록 ------------------------------ */
  var faqs = Array.prototype.slice.call(document.querySelectorAll(".faq"));
  faqs.forEach(function (item) {
    item.addEventListener("toggle", function () {
      if (!item.open) return;
      faqs.forEach(function (other) {
        if (other !== item) other.open = false;
      });
    });
  });

  /* 3) 헤더 스크롤 그림자 -------------------------------------------------- */
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* 4) 인쇄·공유용 현재 연도 ----------------------------------------------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();
