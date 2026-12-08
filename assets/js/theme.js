// Shared theme toggle for abdoaly.com.
// The matching inline snippet in each page's <head> sets data-theme before
// first paint; this script wires up the toggle button and keeps it in sync.
(function () {
  var root = document.documentElement;
  var btn = document.getElementById('themeToggle');
  if (!btn) return;
  var icon = document.getElementById('themeIcon');
  var tip = document.getElementById('themeTip');
  var prefersDark = window.matchMedia('(prefers-color-scheme: dark)');

  var ICONS = {
    light: '<circle cx="8" cy="8" r="3" stroke="currentColor" stroke-width="1.5"/>' +
      '<line x1="8" y1="1" x2="8" y2="3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>' +
      '<line x1="8" y1="13" x2="8" y2="15" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>' +
      '<line x1="1" y1="8" x2="3" y2="8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>' +
      '<line x1="13" y1="8" x2="15" y2="8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>' +
      '<line x1="2.93" y1="2.93" x2="4.34" y2="4.34" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>' +
      '<line x1="11.66" y1="11.66" x2="13.07" y2="13.07" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>' +
      '<line x1="2.93" y1="13.07" x2="4.34" y2="11.66" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>' +
      '<line x1="11.66" y1="4.34" x2="13.07" y2="2.93" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
    dark: '<path d="M13 8.5A5.5 5.5 0 0 1 7.5 3a5.5 5.5 0 1 0 5.5 5.5z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>',
    auto: '<path d="M8 2v12M2 8h12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" opacity="0.3"/>' +
      '<path d="M8 2a6 6 0 0 1 0 12V2z" fill="currentColor" opacity="0.6"/>' +
      '<circle cx="8" cy="8" r="5.5" stroke="currentColor" stroke-width="1.5"/>'
  };

  function storedMode() {
    try { return localStorage.getItem('theme') || 'auto'; } catch (e) { return 'auto'; }
  }

  function applyTheme(mode) {
    var isDark = mode === 'dark' || (mode === 'auto' && prefersDark.matches);
    root.setAttribute('data-theme', isDark ? 'dark' : 'light');
    icon.innerHTML = ICONS[mode];
    var tipText = 'Switch to ' + (isDark ? 'light' : 'dark') + ' mode';
    tip.textContent = tipText;
    btn.setAttribute('aria-label', tipText);
    window.dispatchEvent(new Event('pixloop-theme-change'));
  }

  applyTheme(storedMode());

  prefersDark.addEventListener('change', function () {
    if (storedMode() === 'auto') applyTheme('auto');
  });

  btn.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', next); } catch (e) { /* ignore */ }
    applyTheme(next);
  });
})();
