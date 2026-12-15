// Single source of truth for language routes + SEO text.
// Used by the React app (src/pages/LocalizedSite.jsx) AND by scripts/postbuild.mjs.
// Plain ES module: no imports, so Node can read it.

// Change this ONE line if the real domain differs.
export const SITE_URL = 'https://www.darsoussloisir.com'

// Equivalent pages in each language. "en" = existing English routes (unchanged).
// faq has no English page, so it only links fr <-> de.
export const ROUTES = {
  home:        { en: '/',                      fr: '/fr/',                           de: '/de/' },
  about:       { en: '/about',                 fr: '/fr/notre-histoire',             de: '/de/ueber-uns' },
  experiences: { en: '/experiences',           fr: '/fr/experiences',                de: '/de/erlebnisse' },
  ride:        { en: '/experiences/sunset',    fr: '/fr/balade-dromadaire-agadir',   de: '/de/kamelreiten-agadir' },
  cruise:      { en: '/experiences/cruise',    fr: '/fr/excursion-croisiere-agadir', de: '/de/kreuzfahrt-ausflug-agadir' },
  food:        { en: '/experiences/couscous',  fr: '/fr/dromadaire-diner-marocain',  de: '/de/kamelreiten-mit-abendessen' },
  bbq:         { en: '/experiences/bbq',       fr: '/fr/dromadaire-barbecue-agadir', de: '/de/kamelreiten-mit-barbecue' },
  gallery:     { en: '/gallery',               fr: '/fr/galerie',                    de: '/de/galerie' },
  faq:         { en: '/faq',                   fr: '/fr/faq',                        de: '/de/faq' },
  contact:     { en: '/contact',               fr: '/fr/contact',                    de: '/de/kontakt' },
}

// Each language has its OWN wording and keywords (written for how people search in that language),
// not a word-for-word translation.
export const SEO = {
  en: {
    home:        { title: 'Camel Rides in Agadir | Sunset Camel Trek | Dar Souss Loisir', description: 'Family-run camel rides in Agadir since 2005: sunset camel trek, BBQ dinner or Moroccan couscous at our ranch. One camel per adult, transport from Agadir hotels.' },
    ride:        { title: 'Sunset Camel Ride in Agadir | Dar Souss Loisir', description: 'A guided camel trek through Aghroud village and a eucalyptus forest to the Souss Massa river mouth. Departure time adapts to the season and local sunset.' },
    cruise:      { title: 'Agadir Cruise Excursion: Camel Ride | Dar Souss Loisir', description: 'A camel ride for cruise passengers in Agadir, planned around your ship’s schedule with a time margin. Round-trip port taxi €30 per vehicle, paid separately.' },
    food:        { title: 'Camel Ride with Moroccan Couscous in Agadir | Dar Souss Loisir', description: 'Camel ride followed by a traditional couscous with argan oil, cooked by our family chef at the ranch. Departure time varies by season. Vegetarian on request.' },
    bbq:         { title: 'Camel Ride with BBQ Dinner in Agadir | Dar Souss Loisir', description: 'Camel trek followed by a Moroccan barbecue dinner at our ranch near Agadir. Departure time varies by season. Vegetarian option on request.' },
    about:       { title: 'Our Story: Family-Run Camel Rides in Agadir', description: 'A family business offering camel rides near Agadir since 2005. One camel per adult, no forced shopping stops, and food cooked by the family.' },
    experiences: { title: 'Things to Do in Agadir: Camel Ride Experiences', description: 'Four ways to enjoy the countryside near Agadir: sunset camel ride, BBQ dinner, couscous evening or a cruise-stop excursion. Compare times and prices.' },
    gallery:     { title: 'Photos: Camel Rides in Agadir | Dar Souss Loisir', description: 'Photos of our camel rides, the ranch, Moroccan meals and the landscapes around Agadir.' },
    faq:         { title: 'Camel Ride Agadir FAQ: Prices, Kids, Times & Pickup', description: 'How much is a camel ride in Agadir, what time does it start, can children ride, and what happens if it rains? Answers from the family who runs it.' },
    contact:     { title: 'Book a Camel Ride in Agadir | Contact Dar Souss Loisir', description: 'Check availability for a camel ride in Agadir by WhatsApp, email or form. Family-run, we reply within a few hours.' },
  },
  fr: {
    home:        { title: 'Balade à dos de dromadaire à Agadir | Dar Souss Loisir', description: 'Balade à dos de dromadaire à Agadir avec une famille locale : coucher de soleil, thé à la menthe, couscous ou barbecue. Un dromadaire par adulte.' },
    ride:        { title: 'Balade en dromadaire au coucher du soleil | Agadir', description: 'Randonnée accompagnée à dos de dromadaire : village d’Aghroud, forêt d’eucalyptus, embouchure du Souss Massa. Départ adapté à la saison et au coucher du soleil.' },
    cruise:      { title: 'Excursion de croisière à Agadir : balade en dromadaire', description: 'Excursion en escale à Agadir à dos de dromadaire, organisée selon l’horaire de votre navire avec une marge de temps. Taxi aller-retour depuis le port : 30 € par véhicule.' },
    food:        { title: 'Dromadaire et couscous marocain à Agadir | Dar Souss Loisir', description: 'Balade à dos de dromadaire puis couscous à l’huile d’argan préparé par la famille au ranch d’Aghroud. Horaire selon la saison, option végétarienne sur demande.' },
    bbq:         { title: 'Balade en dromadaire et dîner barbecue à Agadir', description: 'Balade à dos de dromadaire puis dîner barbecue marocain au ranch d’Aghroud. Horaire selon la saison, option végétarienne sur demande.' },
    about:       { title: 'Notre histoire | Balades en dromadaire à Agadir depuis 2005', description: 'Une entreprise familiale d’Agadir spécialisée dans la balade à dos de dromadaire. Un dromadaire par adulte, aucun arrêt shopping imposé, cuisine faite maison.' },
    experiences: { title: 'Activité à Agadir : nos balades à dos de dromadaire', description: 'Quatre idées d’excursion à Agadir en famille ou entre amis : coucher de soleil, barbecue, couscous ou escale de croisière. Comparez horaires et tarifs.' },
    gallery:     { title: 'Photos : balades à dos de dromadaire à Agadir', description: 'Photos de nos balades en dromadaire, du ranch, des repas marocains et des paysages autour d’Agadir.' },
    faq:         { title: 'FAQ balade en dromadaire à Agadir : prix, enfants, horaires', description: 'Prix, horaires, enfants, pluie, escale de croisière : les réponses aux questions fréquentes sur la balade à dos de dromadaire à Agadir.' },
    contact:     { title: 'Réserver une balade en dromadaire à Agadir | Contact', description: 'Vérifiez les disponibilités d’une balade à dos de dromadaire à Agadir par WhatsApp, e-mail ou formulaire. Entreprise familiale, réponse en quelques heures.' },
  },
  de: {
    home:        { title: 'Kamelreiten in Agadir | Kameltour bei Sonnenuntergang', description: 'Kamelritt in Agadir mit einer örtlichen Familie: Sonnenuntergang, Minztee, Couscous oder Barbecue. Ein Dromedar pro Erwachsenem, Transport ab Hotels in Agadir.' },
    ride:        { title: 'Kamelritt bei Sonnenuntergang in Agadir | Kameltour', description: 'Begleiteter Kamelritt durch Aghroud und den Eukalyptuswald bis zur Mündung des Souss Massa. Startzeit je nach Jahreszeit und Sonnenuntergang, danach Minztee auf der Ranch.' },
    cruise:      { title: 'Landausflug Agadir: Kameltour für Kreuzfahrer', description: 'Kreuzfahrt-Ausflug in Agadir auf dem Kamel, geplant nach dem Zeitplan Ihres Schiffes mit Zeitpuffer. Taxi hin und zurück ab Hafen: 30 € pro Fahrzeug, separat zu zahlen.' },
    food:        { title: 'Kameltour mit marokkanischem Abendessen in Agadir', description: 'Kamelritt mit anschließendem Couscous mit Arganöl, vom Familienkoch auf der Ranch in Aghroud zubereitet. Startzeit je nach Jahreszeit, vegetarisch auf Anfrage.' },
    bbq:         { title: 'Kamelritt mit Barbecue-Abendessen in Agadir', description: 'Kamelritt und danach ein marokkanisches Grillabendessen auf der Ranch in Aghroud. Startzeit je nach Jahreszeit, vegetarisch auf Anfrage.' },
    about:       { title: 'Über uns | Kameltouren in Agadir seit 2005', description: 'Ein Familienbetrieb aus Agadir, spezialisiert auf Kamelritte. Ein Dromedar pro Erwachsenem, keine Shoppingstopps, Essen aus der Familienküche.' },
    experiences: { title: 'Ausflug Agadir: unsere Kameltouren im Überblick', description: 'Vier Ausflugsideen in Agadir für Familien und Paare: Sonnenuntergang, Barbecue, Couscous oder Landgang mit dem Kreuzfahrtschiff. Zeiten und Preise im Vergleich.' },
    gallery:     { title: 'Fotos: Kamelreiten in Agadir | Dar Souss Loisir', description: 'Fotos unserer Kamelritte, der Ranch, der marokkanischen Mahlzeiten und der Landschaft rund um Agadir.' },
    faq:         { title: 'FAQ Kamelreiten Agadir: Preise, Kinder, Uhrzeiten', description: 'Preise, Abfahrtszeiten, Kinder, Regen, Landgang: Antworten auf die häufigsten Fragen zum Kamelritt in Agadir.' },
    contact:     { title: 'Kameltour in Agadir buchen | Kontakt', description: 'Verfügbarkeit für einen Kamelritt in Agadir per WhatsApp, E-Mail oder Formular anfragen. Familienbetrieb, Antwort innerhalb weniger Stunden.' },
  },
}

// reverse lookup: path -> { lang, page }
export function lookupPath(path) {
  const clean = path.length > 1 ? path.replace(/\/$/, '') : path
  for (const [page, langs] of Object.entries(ROUTES)) {
    for (const [lang, p] of Object.entries(langs)) {
      const pp = p.length > 1 ? p.replace(/\/$/, '') : p
      if (pp === clean) return { lang, page }
    }
  }
  return null
}
