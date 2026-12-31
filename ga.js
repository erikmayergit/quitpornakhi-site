// Visit statistics with Google Analytics (Erik, 31 Dec 2026: "i need to add google analytics and search console").
// Same plain tag as scrollthequranapp.com (29 Dec 2026). What it collects is written in the privacy policy, section 4.8.
// Change both together. No advertising features. It runs only on the live address, so a preview on this Mac,
// a review copy or a test address is never counted.
(function () {
  var ID = 'G-CV07K3T0LS';
  if (!/(^|\.)quitpornakhi\.app$/.test(location.hostname)) return;
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
  // A tap on a store button, so we can see which page sends people to the App Store or Google Play.
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var h = a.getAttribute('href') || '';
    var store = /apps\.apple\.com/.test(h) ? 'app_store' : /play\.google\.com/.test(h) ? 'google_play' : '';
    if (store) gtag('event', 'cta_click', { store: store, click_page: location.pathname, page_lang: document.documentElement.lang || 'en' });
  });
})();
