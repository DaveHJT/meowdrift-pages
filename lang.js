// 只显示一种语言：先看 ?lang=，再看上次点的，最后看浏览器语言，都对不上就用英文。没有脚本时五种都显示。
(function () {
  var d = document.documentElement, KEY = 'md-site-lang', ALL = ['zh-Hans', 'zh-Hant', 'en', 'ja', 'ko'], saved = null;
  function norm(s) {
    s = (s || '').toLowerCase();
    if (/^zh\b/.test(s)) return /hant|tw|hk|mo/.test(s) ? 'zh-Hant' : 'zh-Hans';
    for (var i = 2; i < ALL.length; i++) if (s.split('-')[0] === ALL[i]) return ALL[i];
    return null;
  }
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  var lang = norm(new URLSearchParams(location.search).get('lang')) || norm(saved);
  (navigator.languages || [navigator.language]).forEach(function (l) { lang = lang || norm(l); });
  lang = lang || 'en';
  d.classList.add('js'); d.setAttribute('data-show', lang);
  function show(l) {
    d.setAttribute('data-show', l);
    document.querySelectorAll('[data-l]').forEach(function (a) { if (a.dataset.l === l) { d.lang = a.lang; document.title = a.dataset.title; } });
    document.querySelectorAll('.langs button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === l)); });
  }
  document.addEventListener('DOMContentLoaded', function () {
    show(lang);
    document.querySelectorAll('.langs button').forEach(function (b) {
      b.addEventListener('click', function () { try { localStorage.setItem(KEY, b.dataset.lang); } catch (e) {} show(b.dataset.lang); });
    });
  });
})();
