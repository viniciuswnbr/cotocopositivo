(function (root) {
  'use strict';

  // ATENÇÃO: Na Hotmart, moeda (BRL), idioma (pt-BR), país padrão (Brasil) e Pix
  // são configurados por produto/oferta no painel do produtor.
  // Mantenha URLs distintas abaixo assim que cada oferta BRL+Pix estiver publicada na Hotmart.
  var CHECKOUT_DESAFIO_URL = 'https://pay.hotmart.com/L108783003K?off=tjxbvq00';
  var FALLBACK_DESAFIO_URL = '/desafio-30-dias#oferta-pix';

  var CHECKOUT_PROTOCOLO_FOCO_URL = 'https://pay.hotmart.com/L108783003K?off=w32my64h';
  var FALLBACK_PROTOCOLO_FOCO_URL = '/protocolo-foco#oferta-pix';

  var CHECKOUT_MENTE_LEVE_URL = 'https://pay.hotmart.com/L108783003K?off=tjxbvq00';
  var FALLBACK_MENTE_LEVE_URL = '/desafio-mente-leve#oferta-pix';

  var UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];

  function getSafeBaseUrl(baseUrl, fallbackUrl) {
    var candidate = typeof baseUrl === 'string' ? baseUrl : CHECKOUT_DESAFIO_URL;
    var fallback = typeof fallbackUrl === 'string' ? fallbackUrl : FALLBACK_DESAFIO_URL;
    if (
      typeof candidate === 'string' &&
      /^https:\/\/[^\s/$.?#].[^\s]*$/i.test(candidate.trim())
    ) {
      return candidate.trim();
    }
    return fallback;
  }

  function buildCheckoutUrl(options) {
    var opts = options || {};
    var fallback = typeof opts.fallbackUrl === 'string' ? opts.fallbackUrl : FALLBACK_DESAFIO_URL;
    var base = getSafeBaseUrl(opts.baseUrl, fallback);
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

      var sckVal = incoming.get('sck') || opts.sck || defaults.sck || '';
      if (sckVal) {
        target.searchParams.set('sck', sckVal);
      }

      // Hint de idioma/localização pt-BR para checkout
      if (/pay\.hotmart\.com/i.test(target.hostname) && !target.searchParams.get('lc')) {
        target.searchParams.set('lc', 'pt-BR');
      }

      return /^https?:\/\//i.test(base)
        ? target.toString()
        : target.pathname + target.search + target.hash;
    } catch (_err) {
      return fallback;
    }
  }

  function buildProtocoloFocoUrl(options) {
    var opts = options || {};
    var customDefaults = opts.defaults || {};
    return buildCheckoutUrl({
      baseUrl: opts.baseUrl || CHECKOUT_PROTOCOLO_FOCO_URL,
      fallbackUrl: opts.fallbackUrl || FALLBACK_PROTOCOLO_FOCO_URL,
      search: opts.search,
      sck: opts.sck || 'protocolo_foco',
      defaults: {
        utm_source: customDefaults.utm_source || 'cotocopositivo',
        utm_medium: customDefaults.utm_medium || 'protocolo_foco',
        utm_campaign: customDefaults.utm_campaign || 'protocolo_21_dias',
        utm_content: customDefaults.utm_content || '',
        utm_term: customDefaults.utm_term || ''
      }
    });
  }

  function buildMenteLeveUrl(options) {
    var opts = options || {};
    var customDefaults = opts.defaults || {};
    return buildCheckoutUrl({
      baseUrl: opts.baseUrl || CHECKOUT_MENTE_LEVE_URL,
      fallbackUrl: opts.fallbackUrl || FALLBACK_MENTE_LEVE_URL,
      search: opts.search,
      sck: opts.sck || 'desafio_mente_leve',
      defaults: {
        utm_source: customDefaults.utm_source || 'cotocopositivo',
        utm_medium: customDefaults.utm_medium || 'desafio_mente_leve',
        utm_campaign: customDefaults.utm_campaign || 'desafio_14_dias',
        utm_content: customDefaults.utm_content || '',
        utm_term: customDefaults.utm_term || ''
      }
    });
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

  function bindProtocoloFocoLinks(defaultMedium) {
    if (typeof document === 'undefined') return;
    var links = document.querySelectorAll('[data-checkout-protocolo-foco]');
    var url = buildProtocoloFocoUrl({
      defaults: {
        utm_medium: defaultMedium || 'protocolo_foco'
      }
    });
    for (var i = 0; i < links.length; i += 1) {
      links[i].setAttribute('href', url);
    }
  }

  function bindMenteLeveLinks(defaultMedium) {
    if (typeof document === 'undefined') return;
    var links = document.querySelectorAll('[data-checkout-mente-leve]');
    var url = buildMenteLeveUrl({
      defaults: {
        utm_medium: defaultMedium || 'desafio_mente_leve'
      }
    });
    for (var i = 0; i < links.length; i += 1) {
      links[i].setAttribute('href', url);
    }
  }

  var api = {
    CHECKOUT_DESAFIO_URL: CHECKOUT_DESAFIO_URL,
    FALLBACK_DESAFIO_URL: FALLBACK_DESAFIO_URL,
    CHECKOUT_PROTOCOLO_FOCO_URL: CHECKOUT_PROTOCOLO_FOCO_URL,
    FALLBACK_PROTOCOLO_FOCO_URL: FALLBACK_PROTOCOLO_FOCO_URL,
    CHECKOUT_MENTE_LEVE_URL: CHECKOUT_MENTE_LEVE_URL,
    FALLBACK_MENTE_LEVE_URL: FALLBACK_MENTE_LEVE_URL,
    UTM_KEYS: UTM_KEYS,
    getSafeBaseUrl: getSafeBaseUrl,
    buildCheckoutUrl: buildCheckoutUrl,
    buildProtocoloFocoUrl: buildProtocoloFocoUrl,
    buildMenteLeveUrl: buildMenteLeveUrl,
    bindCheckoutLinks: bindCheckoutLinks,
    bindProtocoloFocoLinks: bindProtocoloFocoLinks,
    bindMenteLeveLinks: bindMenteLeveLinks
  };

  root.COTOCO_FUNNEL = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
