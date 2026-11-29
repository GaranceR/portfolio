// Filtre anti-robots pour Umami, chargé avant le script Umami.
// Umami écarte déjà côté serveur les robots déclarés (User-Agent).
// Ici on écarte en plus les navigateurs automatisés qui se font passer pour des humains.
//
// Exclure ses propres visites : ouvrir une fois le site avec ?notrack=1
// (réactiver avec ?notrack=0). Réglage mémorisé par navigateur.
(function () {
  try {
    var flag = new URLSearchParams(window.location.search).get('notrack');
    if (flag === '1') localStorage.setItem('umami.disabled', '1');
    if (flag === '0') localStorage.removeItem('umami.disabled');
  } catch (e) {}

  var BOT_UA = /bot|crawl|spider|slurp|headless|lighthouse|pagespeed|preview|prerender|phantom|puppeteer|playwright|selenium|python|curl|wget|httpclient|axios|node-fetch|go-http/i;

  function isBot() {
    var nav = window.navigator || {};
    if (nav.webdriver) return true;                       // Selenium, Puppeteer, Playwright
    if (BOT_UA.test(nav.userAgent || '')) return true;
    if (!nav.languages || nav.languages.length === 0) return true; // anciens navigateurs headless
    if (!window.screen || !window.screen.width || !window.screen.height) return true;
    return false;
  }

  var bot = isBot();

  // Appelée par Umami avant chaque envoi (attribut data-before-send).
  window.umamiBeforeSend = function (type, payload) {
    return bot ? false : payload;
  };
})();
