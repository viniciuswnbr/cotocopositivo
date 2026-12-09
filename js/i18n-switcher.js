/**
 * i18n-switcher.js — Seletor Bilíngue Discreto PT | EN
 * Alinhado ao Livro Cotocopositivo 2026
 */
(function (root) {
  'use strict';

  var STORAGE_KEY = 'cotoco_lang';

  var EN_DICT = {
    // Nav & Shared
    'nav.home': 'Home',
    'nav.ia': 'AI Explains',
    'nav.library': 'Library',
    'nav.challenge': '30-Day Challenge',
    'nav.games': 'Tools & Games',
    'nav.about': 'Media Kit',
    'nav.community': 'Community',
    'nav.diag': '60s Thermometer',
    'nav.day1': 'Free Day 01',
    'nav.back': '← Back to Portal',

    // Index — Conversion Ladder
    'idx.ladder_badge': '🧭 GUIDED MENTAL CLARITY PATH',
    'idx.ladder_title': 'Start Here in 3 Simple Steps',
    'idx.ladder_sub': 'A direct path to step out of mental overload today, with zero distractions.',
    'idx.step1_badge': 'Step 1 • Free (60s)',
    'idx.step1_title': 'Free Diagnosis (60s)',
    'idx.step1_desc': 'Discover your mental overload level right now.',
    'idx.step1_cta': '🧭 Take Diagnosis',
    'idx.step2_badge': 'Step 2 • Free',
    'idx.step2_title': 'Try Today (Free)',
    'idx.step2_desc': 'Test Day 01 of the method directly in your browser.',
    'idx.step2_cta': '⚡ Try Day 01 Free',
    'idx.step3_badge': 'Step 3 • R$ 19,90',
    'idx.step3_title': 'Full Protocol (R$ 19,90)',
    'idx.step3_desc': '30-Day Mental Clarity Challenge (PDF + 7 Audios).',
    'idx.step3_cta': '✨ Explore 30-Day Challenge',

    // Diagnostico Mental
    'diag.pill': '60s Thermometer',
    'diag.eyebrow': 'Quick Diagnosis • 5 Questions',
    'diag.h1': '60-Second Mental Clarity Thermometer',
    'diag.lead': 'Answer honestly about focus, notifications, sleep, procrastination, and priorities. Get your instant diagnosis and download a clean card to track your progress.',
    'diag.progress_title': 'Diagnosis progress',
    'diag.submit_btn': '🧭 See My Diagnosis Now',
    'diag.alt_btn': '⚡ Or try Day 01 Free',
    'diag.cta_title': 'Your personalized next step',
    'diag.cta_desc': 'Based on your score, we prepared the ideal protocol to practice in 5 minutes a day.',
    'diag.cta_btn': 'Start My 30-Day Challenge Now (R$ 19,90)',

    // Dia 1 Gratis
    'day1.pill': 'Live Sample • Day 01',
    'day1.eyebrow': 'Interactive Free Sample • Open Protocol',
    'day1.h1': 'Day 01 — Noise Cleanup & Single Priority',
    'day1.lead': 'Run the complete first day right here in your browser. Your checkmarks and notes are saved automatically on your device, no sign-up required.',
    'day1.save_badge': 'Auto-saved in this browser',
    'day1.block1_tag': 'Block 1 • Morning (5 min)',
    'day1.block1_title': 'Hydration & Single Inevitable Task',

    // Desafio 30 Dias
    'd30.pill': 'Official Protocol',
    'd30.eyebrow': 'Practical 5-Minute Morning Protocol',
    'd30.h1': '30-Day Mental Clarity Challenge: Printable Planner + Morning Audios',
    'd30.lead': 'Turn daily @cotocopositivo reflections into a measurable habit. No complex apps, no distractions — just you, paper, and clear direction.',
    'd30.feat1_title': 'Printable 30-Day PDF Planner',
    'd30.feat1_desc': 'Formatted in A4 for home printing plus a mobile-friendly version for quick reading.',
    'd30.feat2_title': '7 Guided 5-Min Audios',
    'd30.feat2_desc': 'Direct audio sessions to listen over coffee or on a morning walk, activating focus and calm.',
    'd30.feat3_title': 'Instant Lifetime Access',
    'd30.feat3_desc': 'Pay once and download the complete kit as many times as you want, at your own pace.',
    'd30.offer_badge': 'Welcome Special Offer',
    'd30.offer_cta': '⚡ Get My Kit for R$ 19,90 (BRL)',
    'd30.gift_cta': '🎁 Buy as a Gift for a Friend',
    'd30.faq_title': 'Frequently Asked Questions'
  };

  function getInitialLang() {
    try {
      var params = new URLSearchParams(root.location.search || '');
      var q = (params.get('lang') || '').toLowerCase();
      if (q === 'en' || q === 'pt') {
        localStorage.setItem(STORAGE_KEY, q);
        return q;
      }
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'pt') return saved;
    } catch (_e) {}
    return 'pt';
  }

  function applyLanguage(lang) {
    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i += 1) {
      var el = nodes[i];
      var key = el.getAttribute('data-i18n');
      if (!el.hasAttribute('data-i18n-pt')) {
        el.setAttribute('data-i18n-pt', el.textContent);
      }
      if (lang === 'en' && EN_DICT[key]) {
        el.textContent = EN_DICT[key];
      } else {
        el.textContent = el.getAttribute('data-i18n-pt');
      }
    }

    document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR';
    var btns = document.querySelectorAll('.cotoco-lang-btn');
    for (var j = 0; j < btns.length; j += 1) {
      var btnLang = btns[j].getAttribute('data-lang');
      var active = btnLang === lang;
      btns[j].setAttribute('aria-pressed', active ? 'true' : 'false');
      btns[j].style.opacity = active ? '1' : '0.58';
      btns[j].style.fontWeight = active ? '800' : '600';
      btns[j].style.textDecoration = active ? 'underline' : 'none';
    }
  }

  function injectStyles() {
    if (document.getElementById('cotoco-i18n-styles')) return;
    var style = document.createElement('style');
    style.id = 'cotoco-i18n-styles';
    style.textContent = [
      '.cotoco-lang-switch{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:999px;border:1px solid rgba(148,163,184,0.35);background:rgba(15,23,42,0.06);font-size:0.78rem;line-height:1;margin-left:6px;}',
      '.cotoco-lang-btn{background:none;border:none;color:inherit;cursor:pointer;padding:2px 3px;font:inherit;letter-spacing:0.04em;}',
      '.cotoco-lang-sep{opacity:0.4;user-select:none;}'
    ].join('');
    document.head.appendChild(style);
  }

  function mountSwitcher() {
    injectStyles();
    if (document.querySelector('.cotoco-lang-switch')) return;

    var container =
      document.querySelector('.nav-links') ||
      document.querySelector('.topbar-inner') ||
      document.querySelector('.nav-bar');
    if (!container) return;

    var wrap = document.createElement('div');
    wrap.className = 'cotoco-lang-switch';
    wrap.setAttribute('role', 'group');
    wrap.setAttribute('aria-label', 'Language selector PT / EN');
    wrap.innerHTML =
      '<button type="button" class="cotoco-lang-btn" data-lang="pt" aria-pressed="true">PT</button>' +
      '<span class="cotoco-lang-sep">|</span>' +
      '<button type="button" class="cotoco-lang-btn" data-lang="en" aria-pressed="false">EN</button>';

    container.appendChild(wrap);

    var buttons = wrap.querySelectorAll('.cotoco-lang-btn');
    for (var i = 0; i < buttons.length; i += 1) {
      buttons[i].addEventListener('click', function () {
        var next = this.getAttribute('data-lang') || 'pt';
        try {
          localStorage.setItem(STORAGE_KEY, next);
        } catch (_e) {}
        applyLanguage(next);
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    mountSwitcher();
    applyLanguage(getInitialLang());
  });

  root.CotocoI18n = {
    applyLanguage: applyLanguage,
    getLanguage: getInitialLang
  };
})(typeof window !== 'undefined' ? window : globalThis);
