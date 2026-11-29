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

function render(lang, page) {
  let html = template.replace(/<html lang="[^"]*"/, `<html lang="${lang}"`)
  if (lang !== 'en') {
    const { title, description } = SEO[lang][page]
    html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`)
    html = html.replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${esc(description)}" />`)
  }
  const canonical = `<link rel="canonical" href="${abs(ROUTES[page][lang])}" />`
  const og = lang !== 'en' ? `\n    <meta property="og:title" content="${esc(SEO[lang][page].title)}" />\n    <meta property="og:description" content="${esc(SEO[lang][page].description)}" />\n    <meta property="og:locale" content="${lang === 'fr' ? 'fr_FR' : 'de_DE'}" />` : ''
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
