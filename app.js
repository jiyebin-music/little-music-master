/* 리틀 뮤직 마스터 — 공식 홈페이지 스크립트
   외부 링크·신청 URL은 아래 CONFIG 한 곳에서 관리합니다.
   · 카카오 오픈채팅 주소가 바뀌면 kakaoOpenChatUrl만 바꾸면 됩니다.
   · kakaoOpenChatUrl이 빈 값이면 버튼 클릭 시 준비 중 안내가 뜹니다. */
const CONFIG = {
  googleFormUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSdkjCh3WHojQBDCr8_OKJ_z9YWwNCpCH6_uJk12kMsu4lBSMg/viewform',
  kakaoOpenChatUrl: 'https://open.kakao.com/o/sfqlkf2i',
  instagramUrl: 'https://www.instagram.com/yeaaaabin/',
  youtubeUrl: 'https://www.youtube.com/@littlemusicmaster',
  email: '0514happy0@gmail.com',
  gamesUrl: 'https://little-music-master.pages.dev',
  kakaoFallbackMessage: '오픈채팅 링크 준비 중입니다 — 인스타 DM(@yeaaaabin)이나 이메일(0514happy0@gmail.com)로 바로 문의해 주세요.'
};

(function () {
  'use strict';

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  /* ── 1. CONFIG → 링크 연결 ── */
  var kakaoNotice = $('#kakaoNotice');

  function wireExternal(selector, url) {
    $$(selector).forEach(function (a) {
      if (!url) return;
      a.setAttribute('href', url);
      a.setAttribute('target', '_blank');
      a.setAttribute('rel', 'noopener noreferrer');
    });
  }

  function wireKakao() {
    var url = (CONFIG.kakaoOpenChatUrl || '').trim();
    $$('[data-kakao]').forEach(function (a) {
      if (url) {
        a.setAttribute('href', url);
        a.setAttribute('target', '_blank');
        a.setAttribute('rel', 'noopener noreferrer');
        a.removeAttribute('aria-disabled');
      } else {
        a.setAttribute('href', '#');
        a.removeAttribute('target');
        a.setAttribute('aria-disabled', 'true');
      }
    });
    if (url && kakaoNotice) {
      kakaoNotice.hidden = true;
      kakaoNotice.textContent = '';
    }
  }

  function onKakaoClick(ev) {
    var url = (CONFIG.kakaoOpenChatUrl || '').trim();
    if (url) return; /* 실제 링크로 새 탭 이동 */
    ev.preventDefault();
    if (!kakaoNotice) return;
    kakaoNotice.textContent = CONFIG.kakaoFallbackMessage;
    kakaoNotice.hidden = false;
    kakaoNotice.setAttribute('tabindex', '-1');
    if (kakaoNotice.scrollIntoView) kakaoNotice.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    kakaoNotice.focus({ preventScroll: true });
  }

  wireExternal('[data-form]', (CONFIG.googleFormUrl || '').trim());
  wireExternal('[data-instagram]', (CONFIG.instagramUrl || '').trim());
  wireExternal('[data-youtube]', (CONFIG.youtubeUrl || '').trim());
  wireExternal('[data-games]', (CONFIG.gamesUrl || '').trim());
  $$('[data-email]').forEach(function (a) { a.setAttribute('href', 'mailto:' + CONFIG.email); });
  wireKakao();
  $$('[data-kakao]').forEach(function (a) { a.addEventListener('click', onKakaoClick); });

  /* ── 2. 모바일 메뉴 ── */
  var menuBtn = $('#menuBtn');
  var mobileNav = $('#mobileNav');
  function closeMenu() {
    if (!menuBtn || !mobileNav) return;
    menuBtn.setAttribute('aria-expanded', 'false');
    mobileNav.hidden = true;
  }
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', function () {
      var open = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', open ? 'false' : 'true');
      mobileNav.hidden = open;
    });
    $$('a', mobileNav).forEach(function (a) { a.addEventListener('click', closeMenu); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });
  }

  /* ── 3. 스크롤 등장 모션 ── */
  var revealEls = $$('.reveal');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!('IntersectionObserver' in window) || reduce) {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* ── 4. 미리 보기 확대 대화상자 ── */
  var lightbox = $('#lightbox');
  var lbImg = $('#lbImg');
  var lbCap = $('#lbCap');
  if (lightbox && typeof lightbox.showModal === 'function') {
    $$('[data-lightbox]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        lbImg.src = btn.getAttribute('data-lightbox');
        lbImg.alt = btn.getAttribute('data-cap') || '';
        lbCap.textContent = btn.getAttribute('data-cap') || '';
        lightbox.showModal();
      });
    });
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) lightbox.close();
    });
  }

  /* ── 5. 신청 문구 복사 ── */
  var copyBtn = $('#copyBtn');
  var copyText = $('#copyText');
  var copyStatus = $('#copyStatus');
  function legacyCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }
  if (copyBtn && copyText) {
    copyBtn.addEventListener('click', function () {
      var text = copyText.textContent.replace(/\u00a0/g, ' ');
      var done = function () {
        if (copyStatus) copyStatus.textContent = '복사했어요. 카카오 오픈채팅이나 인스타그램 DM에 붙여넣어 보내 주세요.';
      };
      var fail = function () {
        if (copyStatus) copyStatus.textContent = '복사가 안 되면 신청 문구를 길게 눌러 직접 복사해 주세요.';
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () {
          legacyCopy(text) ? done() : fail();
        });
      } else {
        legacyCopy(text) ? done() : fail();
      }
    });
  }

  /* ── 6. 무료체험 PDF 용량 표시 ── */
  var sizeEl = $('[data-taste-size]');
  var tasteLink = $('[data-taste]');
  if (sizeEl && tasteLink && window.fetch) {
    fetch(tasteLink.getAttribute('href'), { method: 'HEAD' }).then(function (res) {
      if (!res.ok) return;
      var len = parseInt(res.headers.get('content-length') || '', 10);
      if (len > 0) sizeEl.textContent = (len / 1048576).toFixed(1);
    }).catch(function () { /* 표시용 숫자라 실패해도 그대로 둡니다 */ });
  }
})();
