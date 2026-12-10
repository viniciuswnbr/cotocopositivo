(function (root) {
  'use strict';

  // ATENÇÃO: Na Hotmart, moeda (BRL), idioma (pt-BR), país padrão (Brasil) e Pix
  // são configurados por produto/oferta no painel do produtor.
  // Mantenha URLs distintas abaixo assim que cada oferta BRL+Pix estiver publicada na Hotmart.
  var CHECKOUT_DESAFIO_URL = 'https://pay.hotmart.com/L108783003K?off=tjxbvq00';
  var FALLBACK_DESAFIO_URL = '/desafio-30-dias#oferta-pix';
  var HOTMART_ALFABETO_URL = 'https://pay.hotmart.com/V108876948L?checkoutMode=10';
  var FALLBACK_ALFABETO_URL = '/alfabeto-da-gratidao#oferta-alfabeto';

  var PRODUCTS_CATALOG = {
    'desafio-30-dias': {
      code: 'desafio-30-dias',
      name: 'Desafio 30 Dias de Clareza Mental',
      priceBrl: 19.9,
      checkoutUrl: CHECKOUT_DESAFIO_URL,
      landingUrl: '/desafio-30-dias',
      accessUrl: '/obrigado-desafio'
    },
    'alfabeto-gratidao': {
      code: 'alfabeto-gratidao',
      name: 'O Alfabeto da Gratidão',
      priceBrl: 14.9,
      checkoutUrl: HOTMART_ALFABETO_URL,
      landingUrl: '/alfabeto-da-gratidao',
      accessUrl: '/alfabeto-da-gratidao/acesso'
    },
    'kit-ebook-express': {
      code: 'kit-ebook-express',
      name: 'Kit E-book + Planner Express',
      priceBrl: 47,
      checkoutUrl: 'https://pay.hotmart.com/B108890329U',
      landingUrl: '/ofertas#kits-digitais'
    },
    'planner-express': {
      code: 'planner-express',
      name: 'Planner Digital Imprimível Express',
      priceBrl: 47,
      checkoutUrl: 'https://pay.hotmart.com/V108890450X',
      landingUrl: '/ofertas#kits-digitais'
    },
    'desafio-habitos-express': {
      code: 'desafio-habitos-express',
      name: 'Desafio de Hábitos 21/30 Dias Express',
      priceBrl: 47,
      checkoutUrl: 'https://pay.hotmart.com/J108890489L',
      landingUrl: '/ofertas#kits-digitais'
    },
    'tracker-habitos-express': {
      code: 'tracker-habitos-express',
      name: 'Tracker de Hábitos e Humor Express',
      priceBrl: 47,
      checkoutUrl: 'https://pay.hotmart.com/D108890530T',
      landingUrl: '/ofertas#kits-digitais'
    },
    'diario-sono-express': {
      code: 'diario-sono-express',
      name: 'Diário de Sono e Ansiedade Express',
      priceBrl: 47,
      checkoutUrl: 'https://pay.hotmart.com/D108890702G',
      landingUrl: '/ofertas#kits-digitais'
    },
    'meditacao-express': {
      code: 'meditacao-express',
      name: 'Pack de Meditações Guiadas Express (Somente PDF)',
      priceBrl: 67,
      checkoutUrl: 'https://pay.hotmart.com/X108890886W',
      landingUrl: '/ofertas#kits-digitais'
    }
  };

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

      var srcVal = incoming.get('src') || opts.src || defaults.src || '';
      if (srcVal) {
        target.searchParams.set('src', srcVal);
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

  function bindAlfabetoLinks(defaultMedium) {
    if (typeof document === 'undefined') return;
    var links = document.querySelectorAll('[data-checkout-alfabeto]');
    var url = buildCheckoutUrl({
      baseUrl: HOTMART_ALFABETO_URL,
      fallbackUrl: FALLBACK_ALFABETO_URL,
      sck: 'alfabeto_gratidao',
      defaults: {
        utm_source: 'cotocopositivo',
        utm_medium: defaultMedium || 'portal',
        utm_campaign: 'alfabeto_gratidao'
      }
    });
    for (var i = 0; i < links.length; i += 1) {
      links[i].setAttribute('href', url);
    }
  }

  var api = {
    CHECKOUT_DESAFIO_URL: CHECKOUT_DESAFIO_URL,
    FALLBACK_DESAFIO_URL: FALLBACK_DESAFIO_URL,
    HOTMART_ALFABETO_URL: HOTMART_ALFABETO_URL,
    FALLBACK_ALFABETO_URL: FALLBACK_ALFABETO_URL,
    PRODUCTS_CATALOG: PRODUCTS_CATALOG,
    UTM_KEYS: UTM_KEYS,
    getSafeBaseUrl: getSafeBaseUrl,
    buildCheckoutUrl: buildCheckoutUrl,
    bindCheckoutLinks: bindCheckoutLinks,
    bindAlfabetoLinks: bindAlfabetoLinks
  };

  root.COTOCO_FUNNEL = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
