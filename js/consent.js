/* Basic consent mode: no Google tag or analytics requests before opt-in. */
(function () {
  'use strict';
  var S = window.SITE;
  var key = 'jwd-cookie-consent';
  var box = document.getElementById('cookieBanner');
  var settings = document.getElementById('cookieSettings');
  var choice = readChoice();
  var loaded = false;
  var lastPage = '';
  var returnFocus = null;
  var pageNames = {home:'Home', about:'About me', themes:'Themes', curriculum:'Curriculum', gallery:'Art gallery',town:'3D Game',practice:'Practice'};
  function readChoice() {
    try { var value = localStorage.getItem(key); return value === 'granted' || value === 'denied' ? value : null; }
    catch (_) { return null; }
  }
  function save(value) {
    choice = value;
    try { localStorage.setItem(key, value); } catch (_) { /* Keep the choice for this page if storage is unavailable. */ }
  }
  // Each book is a separate document. Chapter fragments are reading controls.
  var bookPath = S.fables && /^\/fables\/(?:[a-z]+\/)?(?:index\.html)?$/.test(location.pathname)
    ? location.pathname.replace(/index\.html$/, '') : '';
  function page() {
    if (bookPath) return bookPath;
    var name = location.hash.slice(1).split('/')[0];
    if (name === 'main-content') return lastPage || 'home';
    return Object.prototype.hasOwnProperty.call(pageNames, name) ? name : 'home';
  }
  function pageView() {
    var name = page();
    if (choice !== 'granted' || !loaded || !name || lastPage === name) return;
    var previous = lastPage;
    lastPage = name;
    var url = location.origin + (bookPath || location.pathname + '#' + name);
    var title = bookPath ? (bookPath === '/fables/' ? '多読ライブラリー' : document.title.replace(/ 多読$/, '')) + ' · Wisdom of Japanese Fables' : pageNames[name] + ' · Bloom Japanese';
    // Canonical routes exclude visitor-supplied queries and arbitrary hashes.
    window.gtag('set', {page_location:url, page_title:title, page_referrer:previous ? location.origin + location.pathname + '#' + previous : referrer(), allow_google_signals:false, allow_ad_personalization_signals:false});
    if (!previous) {
      // Configure exactly once per HTML load. Only later SPA transitions need an explicit event.
      window.gtag('consent', 'default', {analytics_storage:'denied', ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied'});
      window.gtag('consent', 'update', {analytics_storage:'granted'});
      window.gtag('js', new Date());
      window.gtag('config', S.GA_ID, {
        send_page_view:true, page_location:url, page_title:title, page_referrer:referrer(),
        allow_google_signals:false, allow_ad_personalization_signals:false
      });
      return;
    }
    window.gtag('event', 'page_view', {
      page_title:title, page_location:url,
      page_referrer:previous ? location.origin + location.pathname + '#' + previous : referrer()
    });
  }
  function referrer() {
    try { var url = new URL(document.referrer); return url.origin + url.pathname; } catch (_) { return ''; }
  }
  function start() {
    // Local previews must never pollute the production property.
    if (choice !== 'granted' || loaded || !/^G-[A-Z0-9]+$/.test(S.GA_ID) || location.hostname !== 'bloomjapanese.github.io') return;
    loaded = true;
    window['ga-disable-' + S.GA_ID] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    pageView();
    var script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + S.GA_ID;
    document.head.appendChild(script);
  }
  function clearAnalyticsCookies() {
    document.cookie.split(';').forEach(function (cookie) {
      var name = cookie.split('=')[0].trim();
      if (!/^_ga(?:_|$)/.test(name)) return;
      var domains = location.hostname.split('.');
      document.cookie = name + '=; Max-Age=0; path=/';
      for (var i = 0; i < domains.length - 1; i++) {
        document.cookie = name + '=; Max-Age=0; path=/; domain=.' + domains.slice(i).join('.');
      }
    });
  }
  function showBanner() {
    box.hidden = false;
    if (typeof box.showModal === 'function' && !box.open) box.showModal();
    else if (!box.open) box.setAttribute('open','');
    box.focus({preventScroll:true});
  }
  function close() {
    if (box.open && typeof box.close === 'function') box.close();
    box.hidden = true;
    if (returnFocus) { returnFocus.focus({preventScroll:true}); returnFocus = null; }
  }
  function stop() {
    window['ga-disable-' + S.GA_ID] = true;
    clearAnalyticsCookies();
    // Unload Google's event handlers as well as our own tracking state.
    if (loaded) location.reload();
  }
  document.getElementById('cookieAccept').addEventListener('click', function () { save('granted'); close(); start(); });
  document.getElementById('cookieReject').addEventListener('click', function () { save('denied'); close(); stop(); });
  settings.addEventListener('click', function () {
    returnFocus = settings;
    showBanner();
    document.getElementById(choice === 'granted' ? 'cookieReject' : 'cookieAccept').focus({preventScroll:true});
  });
  box.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') { event.preventDefault(); close(); }
  });
  window.addEventListener('storage', function (event) {
    if (event.key !== key && event.key !== null) return;
    choice = readChoice();
    if (choice) close(); else showBanner();
    if (choice === 'granted') start(); else stop();
  });
  S.trackPageView = pageView;
  settings.hidden = false;
  if (choice) close(); else showBanner();
  if (choice === 'granted') start(); else clearAnalyticsCookies();
})();
