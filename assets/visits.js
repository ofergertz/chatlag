// Counts a visit to a home page on GoatCounter (https://www.goatcounter.com).
// No cookies, and nothing is saved on the device. It sends only the page
// (path and title), and either the link's own tag (?ref=post) or the site or app the
// visitor came from.
// privacy/ and privacy/he/ describe this: change them together with this file.
(function () {
  'use strict';
  if (location.hostname !== 'chatlag.app' || navigator.webdriver) return;

  function send() {
    var tag = (new URLSearchParams(location.search).get('ref') || '').toLowerCase();
    var from = '';
    try {
      var u = new URL(document.referrer);
      from = u.protocol === 'android-app:' ? 'android-app://' + u.host : u.origin;
    } catch (e) { /* no referrer */ }
    if (from === location.origin) from = '';

    var url = 'https://chatlag.goatcounter.com/count' +
      '?p=' + encodeURIComponent(location.pathname.replace(/index\.html$/, '')) +
      '&t=' + encodeURIComponent(document.title) +
      (/^[a-z0-9-]{1,20}$/.test(tag) ? '&q=' + encodeURIComponent('?ref=' + tag)
        : from ? '&r=' + encodeURIComponent(from) : '') +
      '&rnd=' + Math.random().toString(36).slice(2, 7);

    if (!navigator.sendBeacon || !navigator.sendBeacon(url)) new Image().src = url;
  }

  // A page the browser loads ahead of time is counted only when it is really opened.
  if (document.prerendering) document.addEventListener('prerenderingchange', send, { once: true });
  else send();
})();
