// When a visitor arrives from a link that names its source (?ref=group), the store buttons
// carry that name to Apple and Google, so their reports can show downloads per source.
// Nothing is sent or saved here. privacy/ and privacy/he/ describe this: change them together.
(function () {
  'use strict';
  var APPLE = 'https://apps.apple.com/app/apple-store/id6822038327?pt=129065715&mt=8&ct=';
  var GOOGLE = 'https://play.google.com/store/apps/details?id=com.ofergertz.chatlag';

  // Only short plain names, so a link cannot put anything else into a store address.
  function clean(value) {
    value = (value || '').toLowerCase();
    return /^[a-z0-9._-]{1,30}$/.test(value) ? value : '';
  }

  var query = new URLSearchParams(location.search);
  var ref = clean(query.get('ref'));
  if (!ref) return;
  var campaign = clean(query.get('utm_campaign'));
  // One campaign per kind of source. Creators are few, so each keeps a name of their own.
  var apple = APPLE + encodeURIComponent(ref === 'creator' && campaign ? campaign : ref);
  var google = GOOGLE + '&referrer=' + encodeURIComponent(
    'utm_source=chatlag.app&utm_medium=' + ref + '&utm_campaign=' + (campaign || ref));

  var links = document.querySelectorAll('a[href]');
  for (var i = 0; i < links.length; i++) {
    var href = links[i].getAttribute('href');
    if (href.indexOf('https://apps.apple.com/app/id6822038327') === 0) links[i].setAttribute('href', apple);
    else if (href === GOOGLE) links[i].setAttribute('href', google);
  }
})();
