(function (root) {
  'use strict';

  var CHECKOUT_DESAFIO_URL = 'https://pay.hotmart.com/L108783003K?off=tjxbvq00';
  var FALLBACK_DESAFIO_URL = '/desafio-30-dias#oferta-pix';
  var UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];

  function getSafeBaseUrl() {
    if (
      typeof CHECKOUT_DESAFIO_URL === 'string' &&
      /^https:\/\/[^\s/$.?#].[^\s]*$/i.test(CHECKOUT_DESAFIO_URL.trim())
    ) {
      return CHECKOUT_DESAFIO_URL.trim();
    }
    return FALLBACK_DESAFIO_URL;
  }

  function buildCheckoutUrl(options) {
    var opts = options || {};
    var base = getSafeBaseUrl();
    var search =
      typeof opts.search === 'string'
        ? opts.search
        : typeof root.location !== 'undefined' && root.location.search
        ? root.location.search
        : '';

    var incoming = new URLSearchParams(search);
    var defaults = opts.defaults || {};

    try {
      var target = new URL(
        base,
        typeof root.location !== 'undefined' && root.location.origin
          ? root.location.origin
          : 'https://cotocopositivo.vercel.app'
      );

      for (var i = 0; i < UTM_KEYS.length; i += 1) {
        var key = UTM_KEYS[i];
        var val = incoming.get(key) || defaults[key] || '';
        if (val) {
          target.searchParams.set(key, val);
        }
      }

      if (!target.searchParams.get('utm_source')) {
        target.searchParams.set('utm_source', 'cotocopositivo');
      }
      if (!target.searchParams.get('utm_medium')) {
        target.searchParams.set('utm_medium', 'funnel');
      }
      if (!target.searchParams.get('utm_campaign')) {
        target.searchParams.set('utm_campaign', 'desafio_30_dias');
      }

      return /^https?:\/\//i.test(base)
        ? target.toString()
        : target.pathname + target.search + target.hash;
    } catch (_err) {
      return FALLBACK_DESAFIO_URL;
    }
  }

  function bindCheckoutLinks(defaultMedium) {
    if (typeof document === 'undefined') return;
    var links = document.querySelectorAll('[data-checkout-desafio]');
    var url = buildCheckoutUrl({
      defaults: {
        utm_source: 'cotocopositivo',
        utm_medium: defaultMedium || 'portal',
        utm_campaign: 'desafio_30_dias'
      }
    });
    for (var i = 0; i < links.length; i += 1) {
      links[i].setAttribute('href', url);
    }
  }

  var api = {
    CHECKOUT_DESAFIO_URL: CHECKOUT_DESAFIO_URL,
    FALLBACK_DESAFIO_URL: FALLBACK_DESAFIO_URL,
    UTM_KEYS: UTM_KEYS,
    getSafeBaseUrl: getSafeBaseUrl,
    buildCheckoutUrl: buildCheckoutUrl,
    bindCheckoutLinks: bindCheckoutLinks
  };

  root.COTOCO_FUNNEL = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
