// Suivi des visites par source / entreprise (Umami).
// Liens : ?source=linkedin, ?company=doctolib (ou utm_source / utm_campaign).
// Les valeurs sont gardées pour toute la visite, même en changeant de page.
(function () {
  var KEYS = { source: ['source', 'utm_source'], company: ['company', 'utm_campaign'] };
  var params = new URLSearchParams(window.location.search);
  var data = {};

  Object.keys(KEYS).forEach(function (key) {
    var value = null;
    KEYS[key].forEach(function (p) { if (!value && params.get(p)) value = params.get(p); });
    try {
      if (value) sessionStorage.setItem('track_' + key, value);
      else value = sessionStorage.getItem('track_' + key);
    } catch (e) {}
    if (value) data[key] = value.toLowerCase().trim();
  });

  if (!window.umami || !Object.keys(data).length) return;

  // Rattache source / entreprise à la session : toutes les pages vues sont filtrables.
  window.umami.identify(data);

  // Un événement explicite à l'arrivée sur le site avec un paramètre.
  if (params.has('company') || params.has('source') || params.has('utm_source') || params.has('utm_campaign')) {
    window.umami.track(data.company ? 'visite_entreprise' : 'visite_source', data);
  }
})();
