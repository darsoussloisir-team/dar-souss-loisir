// Single source of truth for language routes + SEO text.
// Used by the React app (src/pages/LocalizedSite.jsx) AND by scripts/postbuild.mjs.
// Plain ES module: no imports, so Node can read it.

// Change this ONE line if the real domain differs.
export const SITE_URL = 'https://www.darsoussloisir.com'

// Equivalent pages in each language. "en" = existing English routes (unchanged).
// faq has no English page, so it only links fr <-> de.
export const ROUTES = {
  home:    { en: '/',                      fr: '/fr/',                          de: '/de/' },
  ride:    { en: '/experiences/sunset',    fr: '/fr/balade-dromadaire-agadir',  de: '/de/kamelreiten-agadir' },
  cruise:  { en: '/experiences/cruise',    fr: '/fr/excursion-croisiere-agadir', de: '/de/kreuzfahrt-ausflug-agadir' },
  food:    { en: '/experiences/bbq',       fr: '/fr/dromadaire-diner-marocain', de: '/de/kamelreiten-mit-abendessen' },
  faq:     {                                fr: '/fr/faq',                       de: '/de/faq' },
  contact: { en: '/contact',               fr: '/fr/contact',                   de: '/de/kontakt' },
}

export const SEO = {
  fr: {
    home:    { title: 'Balade à dos de dromadaire à Agadir | Dar Souss Loisir', description: 'Entreprise familiale à Agadir : balade à dos de dromadaire au coucher du soleil, thé à la menthe, couscous ou barbecue. Un dromadaire par adulte.' },
    ride:    { title: 'Balade à dos de dromadaire à Agadir | Dar Souss Loisir', description: 'Balade accompagnée de 2 h à Aghroud, dans la forêt d’eucalyptus et jusqu’à l’embouchure du Souss Massa. Départ à 18h30, un dromadaire par adulte.' },
    cruise:  { title: 'Excursion de croisière à Agadir : dromadaire | Dar Souss Loisir', description: 'Excursion à dos de dromadaire pour passagers de croisière en escale à Agadir. Horaires adaptés à votre navire, transfert depuis le port à régler séparément.' },
    food:    { title: 'Dromadaire et dîner marocain à Agadir | Dar Souss Loisir', description: 'Balade à dos de dromadaire suivie d’un couscous à l’huile d’argan ou d’un barbecue au ranch, préparés par la famille. Option végétarienne sur demande.' },
    faq:     { title: 'FAQ : balade en dromadaire à Agadir | Dar Souss Loisir', description: 'Enfants, pluie, repas, transfert depuis le port : les réponses aux questions fréquentes avant de réserver une balade à dos de dromadaire à Agadir.' },
    contact: { title: 'Contact et réservation | Dar Souss Loisir Agadir', description: 'Contactez la famille de Dar Souss Loisir par WhatsApp, e-mail ou formulaire pour vérifier les disponibilités d’une balade à dos de dromadaire.' },
  },
  de: {
    home:    { title: 'Kamelreiten in Agadir | Dar Souss Loisir', description: 'Familienbetrieb in Agadir: Kameltour bei Sonnenuntergang mit Minztee, Couscous oder Barbecue. Ein Dromedar pro Erwachsenem.' },
    ride:    { title: 'Kameltour in Agadir | Dar Souss Loisir', description: 'Begleitete Kameltour (ca. 2 Std.) ab Aghroud durch den Eukalyptuswald bis zur Mündung des Souss Massa. Start 18:30 Uhr, ein Dromedar pro Erwachsenem.' },
    cruise:  { title: 'Landausflug Agadir: Kameltour für Kreuzfahrer | Dar Souss Loisir', description: 'Kameltour für Kreuzfahrtgäste mit Landgang in Agadir. Zeiten passend zu Ihrem Schiff, Transfer vom Hafen wird separat bezahlt.' },
    food:    { title: 'Kameltour mit marokkanischem Abendessen | Dar Souss Loisir', description: 'Kameltour mit anschließendem Couscous mit Arganöl oder Barbecue auf der Ranch, von der Familie zubereitet. Vegetarisch auf Anfrage.' },
    faq:     { title: 'FAQ: Kamelritt in Agadir | Dar Souss Loisir', description: 'Kinder, Regen, Essen, Hafentransfer: Antworten auf häufige Fragen vor der Buchung einer Kameltour in Agadir.' },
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
