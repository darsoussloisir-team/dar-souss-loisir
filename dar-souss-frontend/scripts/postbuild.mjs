// Runs after `vite build`. Writes real HTML files for every language page with the
// correct <title>, description, canonical and hreflang tags already in the HTML
// (so search engines don't need to run JavaScript), plus sitemap.xml.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { SITE_URL, ROUTES, SEO } from '../src/data/seo.js'

const dist = new URL('../dist/', import.meta.url).pathname
const template = readFileSync(join(dist, 'index.html'), 'utf8')
const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const abs = p => SITE_URL + p

function alternates(page) {
  const langs = ROUTES[page]
  const tags = Object.entries(langs).map(([l, p]) => `<link rel="alternate" hreflang="${l}" href="${abs(p)}" />`)
  const def = langs.en || langs.fr
  tags.push(`<link rel="alternate" hreflang="x-default" href="${abs(def)}" />`)
  return tags.join('\n    ')
}


// Truthful business data only: no opening hours, no ratings, no invented profiles.
function businessData(lang) {
  const description = {
    en: 'Family-run camel rides in Agadir, Morocco, since 2005.',
    fr: 'Balades à dos de dromadaire à Agadir, entreprise familiale depuis 2005.',
    de: 'Kameltouren in Agadir, Familienbetrieb seit 2005.',
  }[lang]
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${SITE_URL}/#business`,
    name: 'Dar Souss Loisir',
    url: `${SITE_URL}/`,
    description,
    telephone: '+212615726781',
    email: 'darsouss@gmail.com',
    image: [`${abs('/og-image.jpg')}`],
    logo: `${abs('/web-app-manifest-512x512.png')}`,
    foundingDate: '2005',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Aghroud Village, Bensergao',
      addressLocality: 'Agadir',
      addressCountry: 'MA',
    },
    areaServed: { '@type': 'City', name: 'Agadir' },
  }
}

function render(lang, page) {
  let html = template.replace(/<html lang="[^"]*"/, `<html lang="${lang}"`)
  {
    const { title, description } = SEO[lang][page]
    html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`)
    html = html.replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${esc(description)}" />`)
  }
  const canonical = `<link rel="canonical" href="${abs(ROUTES[page][lang])}" />`
  const meta = SEO[lang][page]
  const imageAlt = { en: 'Camel ride at sunset in Agadir', fr: 'Balade à dos de dromadaire au coucher du soleil à Agadir', de: 'Kameltour bei Sonnenuntergang in Agadir' }[lang]
  const og = `
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Dar Souss Loisir" />
    <meta property="og:url" content="${abs(ROUTES[page][lang])}" />
    <meta property="og:title" content="${esc(meta.title)}" />
    <meta property="og:description" content="${esc(meta.description)}" />
    <meta property="og:locale" content="${lang === 'fr' ? 'fr_FR' : lang === 'de' ? 'de_DE' : 'en_US'}" />
    <meta property="og:image" content="${abs('/og-image.jpg')}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${esc(imageAlt)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(meta.title)}" />
    <meta name="twitter:description" content="${esc(meta.description)}" />
    <meta name="twitter:image" content="${abs('/og-image.jpg')}" />
    <meta name="twitter:image:alt" content="${esc(imageAlt)}" />
    <script type="application/ld+json">${JSON.stringify(businessData(lang)).replace(/</g, '\\u003c')}</script>`
  return html.replace('</head>', `    ${canonical}\n    ${alternates(page)}${og}\n  </head>`)
}

const urls = []
for (const [page, langs] of Object.entries(ROUTES)) {
  for (const lang of Object.keys(langs)) {
    const path = langs[lang]
    const html = render(lang, page)
    const out = path === '/' ? join(dist, 'index.html') : join(dist, path.replace(/^\//, ''), 'index.html')
    if (path !== '/') mkdirSync(join(out, '..'), { recursive: true })
    writeFileSync(out, html)
    urls.push({ page, lang, path })
  }
}

// English pages that have no translation: still write a real HTML file for each,
// so they open directly (and for Google) even without a server rewrite rule.
const extra = ['/about', '/experiences', '/experiences/sunset', '/experiences/bbq', '/experiences/couscous', '/experiences/cruise', '/gallery']
const translatedEn = new Set(urls.filter(u => u.lang === 'en').map(u => u.path))
for (const p of extra) {
  if (translatedEn.has(p)) continue
  const html = template.replace('</head>', `    <link rel="canonical" href="${abs(p)}" />\n  </head>`)
  mkdirSync(join(dist, p.replace(/^\//, '')), { recursive: true })
  writeFileSync(join(dist, p.replace(/^\//, ''), 'index.html'), html)
}
const sm = []
for (const { page, lang, path } of urls) {
  const links = Object.entries(ROUTES[page]).map(([l, p]) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${abs(p)}"/>`).join('\n')
  sm.push(`  <url>\n    <loc>${abs(path)}</loc>\n${links}\n  </url>`)
}
for (const p of extra.filter(p => !translatedEn.has(p))) sm.push(`  <url>\n    <loc>${abs(p)}</loc>\n  </url>`)
writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${sm.join('\n')}\n</urlset>\n`)
console.log(`postbuild: ${urls.length} pages + sitemap.xml written`)
