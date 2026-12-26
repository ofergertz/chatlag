// Counts one arrival at a home page, in our own service (marketing/visits in
// ofergertz/fly-together). No cookies, and nothing is saved on the device. It sends only the
// page, the link's own tag (?ref=post), and the name of the site or app the visitor came from.
// privacy/ and privacy/he/ describe this: change them together with this file.
(function () {
  'use strict';
  if (location.hostname !== 'chatlag.app' || navigator.webdriver) return;

  function send() {
    var from = '';
    try { from = new URL(document.referrer).hostname; } catch (e) { /* no referrer */ }
    if (from === location.hostname) return; // moving inside the site is not an arrival
    fetch('https://site-visits-269342041628.me-west1.run.app/v', {
      method: 'POST',
      mode: 'no-cors',
      credentials: 'omit',
      keepalive: true,
      body: new URLSearchParams({
        page: location.pathname.replace(/index\.html$/, ''),
        ref: (new URLSearchParams(location.search).get('ref') || '').slice(0, 20),
        from: from.slice(0, 100)
      })
    }).catch(function () { /* the page works the same when the count fails */ });
  }

  // A page the browser loads ahead of time is counted only when it is really opened.
  if (document.prerendering) document.addEventListener('prerenderingchange', send, { once: true });
  else send();
})();
