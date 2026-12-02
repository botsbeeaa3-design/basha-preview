// Add-to-home-screen hint. Free PWA install; shown once unless dismissed/installed.
function shouldShowInstallHint(env) {
  if (env.standalone) return false;
  if (env.dismissed) return false;
  return !!env.isMobile;
}
if (typeof module !== 'undefined') module.exports = { shouldShowInstallHint };
(function () {
  if (typeof window === 'undefined') return;
  var KEY = 'basha_install_hint_dismissed';
  var deferred = null;
  var ua = navigator.userAgent || '';
  var isMobile = /android|iphone|ipad|ipod|mobile/i.test(ua);
  var isIos = /iphone|ipad|ipod/i.test(ua) && !/crios|fxios/i.test(ua);
  var standalone = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
  function dismissed() { try { return localStorage.getItem(KEY) === '1'; } catch (e) { return false; } }
  function show() {
    if (document.getElementById('basha-install-hint')) return;
    if (!shouldShowInstallHint({ standalone: standalone, dismissed: dismissed(), isMobile: isMobile })) return;
    var bar = document.createElement('div');
    bar.id = 'basha-install-hint';
    bar.setAttribute('dir', 'rtl');
    bar.style.cssText = 'position:fixed;left:12px;right:12px;bottom:12px;z-index:99999;background:#1c1c1e;color:#fff;border:1px solid #c9a52b;border-radius:16px;padding:12px 14px;font:14px/1.5 sans-serif;display:flex;align-items:center;gap:10px;box-shadow:0 6px 24px rgba(0,0,0,.5)';
    var txt = document.createElement('div');
    txt.style.flex = '1';
    txt.textContent = 'ضيف باشا شوب على شاشتك الرئيسية: من قايمة المتصفح اختار إضافة إلى الشاشة الرئيسية';
    bar.appendChild(txt);
    if (deferred) {
      var b = document.createElement('button');
      b.textContent = 'تثبيت';
      b.style.cssText = 'background:#c9a52b;color:#000;border:0;border-radius:10px;padding:8px 14px;font-weight:700';
      b.onclick = function () { deferred.prompt(); deferred = null; bar.remove(); };
      bar.appendChild(b);
    }
    var x = document.createElement('button');
    x.textContent = '✕';
    x.setAttribute('aria-label', 'إغلاق');
    x.style.cssText = 'background:none;border:0;color:#aaa;font-size:16px';
    x.onclick = function () { try { localStorage.setItem(KEY, '1'); } catch (e) {} bar.remove(); };
    bar.appendChild(x);
    document.body.appendChild(bar);
    try { localStorage.setItem(KEY, '1'); } catch (e) {}
  }
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferred = e; });
  window.addEventListener('appinstalled', function () { var b = document.getElementById('basha-install-hint'); if (b) b.remove(); });
  if (isMobile) setTimeout(show, 8000);
})();

