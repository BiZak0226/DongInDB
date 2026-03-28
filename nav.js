/**
 * nav.js — 공통 네비게이션 & 푸터 자동 삽입
 *
 * 사용법: <script src="nav.js"></script>
 * header > nav 를 자동으로 채우고, footer 를 body 끝에 추가합니다.
 * 현재 페이지는 자동으로 active 처리됩니다.
 */

(function () {
  /* ── 메뉴 정의 ─────────────────────────────────────────
     label    표시 텍스트
     href     링크
     match    active 판정에 쓸 파일명 패턴 (배열)
     admin    true → [관리자] 구분선 이후 항목
  ─────────────────────────────────────────────────────── */
  const NAV_ITEMS = [
    // 공개
    { label: '홈',       href: 'index.html',    match: ['index.html', '/'] },
    { label: '행사',     href: 'events.html',   match: ['events.html'] },
    { label: '부스 목록', href: 'booths.html',   match: ['booths.html'] },
    { label: '배치도',   href: 'map.html',      match: ['map.html'] },
    { label: '참여자',   href: 'artists.html',  match: ['artists.html', 'artist.html'] },
    { label: '소개',     href: 'about.html',    match: ['about.html'] },
    // 관리자
    { label: '데이터',   href: 'data-viewer.html', match: ['data-viewer.html'], admin: true },
    { label: '편집',     href: 'admin.html',    match: ['admin.html'], admin: true },
    { label: '변환기',   href: 'converter.html', match: ['converter.html'], admin: true },
  ];

  const SITE_NAME     = '코믹월드 331 부산';
  const SITE_SUB      = '부스 인포 모음';
  const FOOTER_CREDIT = '팬메이드 비공식 사이트 — 코믹월드 공식 사이트와 무관합니다';

  /* ── 현재 페이지 판정 ──────────────────────────────── */
  function isActive(item) {
    const path = location.pathname.split('/').pop() || 'index.html';
    return item.match.some(m => path === m || path.startsWith(m.replace('.html', '')));
  }

  /* ── nav 삽입 ──────────────────────────────────────── */
  function injectNav() {
    const nav = document.querySelector('header nav');
    if (!nav) return;

    let html = '';
    let adminStarted = false;

    NAV_ITEMS.forEach(item => {
      if (item.admin && !adminStarted) {
        adminStarted = true;
        html += `<span class="nav-divider"></span>`;
      }
      const active = isActive(item) ? ' class="active"' : '';
      html += `<a href="${item.href}"${active}>${item.label}</a>`;
    });

    nav.innerHTML = html;
  }

  /* ── logo 텍스트 ───────────────────────────────────── */
  function injectLogoText() {
    const logo = document.querySelector('header .logo');
    if (!logo || logo.dataset.navInjected) return;
    // 이미 내용이 있으면 건드리지 않음
  }

  /* ── footer 삽입 ───────────────────────────────────── */
  function injectFooter() {
    // 이미 footer 있으면 스킵
    if (document.querySelector('footer.site-footer')) return;
    const old = document.querySelector('footer');
    if (old) old.remove();

    const year = new Date().getFullYear();
    const footer = document.createElement('footer');
    footer.className = 'site-footer';
    footer.innerHTML = `
      <div class="footer-inner">
        <div class="footer-top">
          <div class="footer-brand">
            <span class="footer-logo">${SITE_NAME}</span>
            <span class="footer-sub">${SITE_SUB}</span>
          </div>
          <nav class="footer-nav">
            <a href="index.html">홈</a>
            <a href="events.html">행사 목록</a>
            <a href="booths.html">부스 목록</a>
            <a href="map.html">배치도</a>
            <a href="artists.html">참여자</a>
            <a href="about.html">사이트 소개</a>
          </nav>
        </div>
        <div class="footer-bottom">
          <span class="footer-credit">${FOOTER_CREDIT}</span>
          <span class="footer-copy">© ${year} 팬메이드 · 비영리</span>
        </div>
      </div>`;
    document.body.appendChild(footer);
  }

  /* ── footer CSS 삽입 ───────────────────────────────── */
  function injectFooterCSS() {
    if (document.getElementById('nav-footer-style')) return;
    const style = document.createElement('style');
    style.id = 'nav-footer-style';
    style.textContent = `
      /* nav 구분선 */
      .nav-divider {
        display: inline-block;
        width: 1px;
        height: 16px;
        background: var(--border, #2a2a35);
        margin: 0 4px;
        vertical-align: middle;
        align-self: center;
      }

      /* footer */
      .site-footer {
        border-top: 1px solid var(--border, #2a2a35);
        background: var(--surface, #16161a);
        padding: 0;
        margin-top: auto;
      }
      .footer-inner {
        max-width: 1100px;
        margin: 0 auto;
        padding: 32px 24px 24px;
      }
      .footer-top {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 24px;
        margin-bottom: 24px;
        flex-wrap: wrap;
      }
      .footer-brand {
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      .footer-logo {
        font-family: 'Bebas Neue', sans-serif;
        font-size: 20px;
        letter-spacing: 2px;
        color: var(--accent, #e8ff47);
      }
      .footer-sub {
        font-size: 12px;
        color: var(--text-muted, #7a7a90);
      }
      .footer-nav {
        display: flex;
        gap: 4px;
        flex-wrap: wrap;
        align-items: center;
      }
      .footer-nav a {
        color: var(--text-muted, #7a7a90);
        text-decoration: none;
        font-size: 13px;
        padding: 4px 10px;
        border-radius: 5px;
        transition: all 0.15s;
      }
      .footer-nav a:hover {
        color: var(--text, #e8e8f0);
        background: var(--surface2, #1e1e24);
      }
      .footer-bottom {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding-top: 20px;
        border-top: 1px solid var(--border, #2a2a35);
        gap: 12px;
        flex-wrap: wrap;
      }
      .footer-credit, .footer-copy {
        font-family: 'DM Mono', monospace;
        font-size: 11px;
        color: var(--text-muted, #7a7a90);
      }
      @media (max-width: 600px) {
        .footer-top { flex-direction: column; }
        .footer-bottom { flex-direction: column; align-items: flex-start; }
      }
    `;
    document.head.appendChild(style);
  }

  /* ── 실행 ──────────────────────────────────────────── */
  function run() {
    injectFooterCSS();
    injectNav();
    injectLogoText();
    injectFooter();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run);
  } else {
    run();
  }
})();
