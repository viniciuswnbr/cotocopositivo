(function (root) {
  'use strict';

  var BRAND = {
    handle: '@cotocopositivo',
    name: 'Cotoco Positivo',
    tagline: 'MENTALIDADE • SUPERAÇÃO • POSITIVIDADE',
    mediaKitRoute: '/sobre-midia-kit',
    homeAnchorRoute: '/#quem-e-o-cotoco',

    assets: {
      avatar: '/public/brand/foto-perfil-1080x1080.jpg',
      vertical: '/public/brand/instagram-vertical-1080x1920.jpg',
      banner: '/public/brand/youtube-banner-2560x1440-v2-safe.jpg',
      ogImage: 'https://cotocopositivo.vercel.app/public/brand/og-default.jpg',
      ogImagePath: '/public/brand/og-default.jpg',
      favicon: '/public/brand/favicon.ico',
      favicon32: '/public/brand/favicon-32x32.png',
      appleTouchIcon: '/public/brand/apple-touch-icon.png',
      icon192: '/public/brand/icon-192.png',
      icon512: '/public/brand/icon-512.png',
      mascot: '/assets/icons/icon-mascot.svg',
      mascotV3: '/public/brand/mascote-oficial-v3.jpg',
      avatarV3: '/public/brand/foto-perfil-v3-final.jpg',
      verticalV3: '/public/brand/instagram-vertical-v3.jpg',
      series: {
        iaExplicaThumb: '/public/brand/series/thumb-ia-explica-v3.jpg',
        reflexoesThumb: '/public/brand/series/thumb-reflexoes-v3.jpg',
        mantrasThumb: '/public/brand/series/thumb-mantras-v3.jpg',
        videoBg: '/public/brand/series/fundo-videos-v3.jpg'
      }
    },

    palette: {
      bg: '#06121A',
      card: '#102A35',
      text: '#FFFFFF',
      textSecondary: '#C8E1E1',
      accent: '#7FE3E0',
      gold: '#E8A94C'
    },

    bioPt: 'Vinicius Wagner Nunes, é o criador do CotocoPositivo, portal de neurociência prática, clareza mental, foco e bem-estar. No YouTube, ele transforma livros e ciência em episódios curtos e ferramentas gratuitas para treinar a mente todos os dias. A prótese robótica no braço esquerdo carrega a essência de criatividade onde sua maior marca é da superação: clareza, foco e positividade, um dia de cada vez, todos os dias =).',

    socials: [
      { id: 'youtube', label: '▶ YouTube', url: 'https://www.youtube.com/@cotocopositivo' },
      { id: 'spotify', label: '🎧 Spotify', url: 'https://spotifycreators-web.app.link/e/zC6fRLC8Q6b' },
      { id: 'substack', label: '📖 Substack', url: 'https://cotocopositivo.substack.com' },
      { id: 'instagram', label: '📸 Instagram', url: 'https://instagram.com/cotocopositivo' },
      { id: 'tiktok', label: '🎵 TikTok', url: 'https://www.tiktok.com/@cotocopositivo' },
      { id: 'threads', label: '🧵 Threads', url: 'https://www.threads.net/@cotocopositivo' },
      { id: 'facebook', label: '📘 Facebook', url: 'https://www.facebook.com/profile.php?id=61592308025021' }
    ]
  };

  root.COTOCO_BRAND = BRAND;
  root.BRAND = BRAND;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = BRAND;
  }
})(typeof window !== 'undefined' ? window : globalThis);
