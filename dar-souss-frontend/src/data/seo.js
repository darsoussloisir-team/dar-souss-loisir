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
  faq:         {                                fr: '/fr/faq',                        de: '/de/faq' },
  contact:     { en: '/contact',               fr: '/fr/contact',                    de: '/de/kontakt' },
}

export const SEO = {
  fr: {
    home:    { title: 'Balade à dos de dromadaire à Agadir | Dar Souss Loisir', description: 'Entreprise familiale à Agadir : balade à dos de dromadaire au coucher du soleil, thé à la menthe, couscous ou barbecue. Un dromadaire par adulte.' },
    ride:    { title: 'Balade à dos de dromadaire à Agadir | Dar Souss Loisir', description: 'Balade accompagnée de 2 h à Aghroud, dans la forêt d’eucalyptus et jusqu’à l’embouchure du Souss Massa. Départ à 18h30, un dromadaire par adulte.' },
    cruise:  { title: 'Excursion de croisière à Agadir : dromadaire | Dar Souss Loisir', description: 'Excursion à dos de dromadaire pour passagers de croisière en escale à Agadir. Horaires adaptés à votre navire, transfert depuis le port à régler séparément.' },
    food:    { title: 'Dromadaire et dîner marocain à Agadir | Dar Souss Loisir', description: 'Balade à dos de dromadaire suivie d’un couscous marocain à l’huile d’argan, préparé par le chef de la famille au ranch. Option végétarienne sur demande.' },
    faq:     { title: 'FAQ : balade en dromadaire à Agadir | Dar Souss Loisir', description: 'Enfants, pluie, repas, transfert depuis le port : les réponses aux questions fréquentes avant de réserver une balade à dos de dromadaire à Agadir.' },
    bbq:         { title: 'Dromadaire et barbecue à Agadir | Dar Souss Loisir', description: 'Balade à dos de dromadaire puis dîner barbecue préparé par le chef de la famille, au ranch d’Aghroud près d’Agadir. Option végétarienne sur demande.' },
    about:       { title: 'Notre histoire | Dar Souss Loisir, Agadir', description: 'Une entreprise familiale d’Agadir qui organise des balades à dos de dromadaire depuis 2005. Un dromadaire par adulte, pas d’arrêt shopping.' },
    experiences: { title: 'Nos balades en dromadaire à Agadir | Dar Souss Loisir', description: 'Quatre façons de découvrir la campagne du Souss près d’Agadir : coucher de soleil, barbecue, couscous ou excursion pour croisiéristes.' },
    gallery:     { title: 'Galerie photos | Dar Souss Loisir Agadir', description: 'Photos de nos balades à dos de dromadaire, du ranch, des repas et des paysages autour d’Agadir.' },
    contact: { title: 'Contact et réservation | Dar Souss Loisir Agadir', description: 'Contactez la famille de Dar Souss Loisir par WhatsApp, e-mail ou formulaire pour vérifier les disponibilités d’une balade à dos de dromadaire.' },
  },
  de: {
    home:    { title: 'Kamelreiten in Agadir | Dar Souss Loisir', description: 'Familienbetrieb in Agadir: Kameltour bei Sonnenuntergang mit Minztee, Couscous oder Barbecue. Ein Dromedar pro Erwachsenem.' },
    ride:    { title: 'Kameltour in Agadir | Dar Souss Loisir', description: 'Begleitete Kameltour (ca. 2 Std.) ab Aghroud durch den Eukalyptuswald bis zur Mündung des Souss Massa. Start 18:30 Uhr, ein Dromedar pro Erwachsenem.' },
    cruise:  { title: 'Landausflug Agadir: Kameltour für Kreuzfahrer | Dar Souss Loisir', description: 'Kameltour für Kreuzfahrtgäste mit Landgang in Agadir. Zeiten passend zu Ihrem Schiff, Transfer vom Hafen wird separat bezahlt.' },
    food:    { title: 'Kameltour mit marokkanischem Abendessen | Dar Souss Loisir', description: 'Kameltour mit anschließendem marokkanischem Couscous mit Arganöl, vom Familienkoch auf der Ranch zubereitet. Vegetarisch auf Anfrage.' },
    faq:     { title: 'FAQ: Kamelritt in Agadir | Dar Souss Loisir', description: 'Kinder, Regen, Essen, Hafentransfer: Antworten auf häufige Fragen vor der Buchung einer Kameltour in Agadir.' },
    bbq:         { title: 'Kameltour mit Barbecue in Agadir | Dar Souss Loisir', description: 'Kameltour mit anschließendem Barbecue-Abendessen, zubereitet vom Familienkoch, auf der Ranch in Aghroud bei Agadir. Vegetarisch auf Anfrage.' },
    about:       { title: 'Über uns | Dar Souss Loisir, Agadir', description: 'Ein Familienbetrieb aus Agadir, der seit 2005 Kameltouren anbietet. Ein Dromedar pro Erwachsenem, keine Shoppingstopps.' },
    experiences: { title: 'Unsere Kameltouren in Agadir | Dar Souss Loisir', description: 'Vier Möglichkeiten, die Landschaft des Souss bei Agadir zu erleben: Sonnenuntergang, Barbecue, Couscous oder Landausflug für Kreuzfahrer.' },
    gallery:     { title: 'Fotogalerie | Dar Souss Loisir Agadir', description: 'Fotos unserer Kameltouren, der Ranch, der Mahlzeiten und der Landschaft rund um Agadir.' },
    contact: { title: 'Kontakt und Anfrage | Dar Souss Loisir Agadir', description: 'Kontaktieren Sie die Familie von Dar Souss Loisir per WhatsApp, E-Mail oder Formular, um die Verfügbarkeit einer Kameltour zu prüfen.' },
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
