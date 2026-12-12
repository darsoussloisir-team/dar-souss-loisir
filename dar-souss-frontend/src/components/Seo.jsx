import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { ROUTES, SEO, SITE_URL, lookupPath } from '../data/seo'

// Keeps <title>, description, canonical and hreflang correct while visitors browse.
// (The static HTML written at build time already has them for the first page load.)
const EN_TITLE = 'Dar Souss Loisir — Camel Rides in Agadir'
const EN_DESC = 'Dar Souss Loisir — Authentic camel rides in Agadir since 2005. Sunset rides, barbecue dinners, and couscous experiences.'

export default function Seo() {
  const { pathname } = useLocation()
  useEffect(() => {
    const hit = lookupPath(pathname)
    const lang = hit?.lang || (pathname.startsWith('/fr') ? 'fr' : pathname.startsWith('/de') ? 'de' : 'en')
    document.documentElement.lang = lang

    const text = hit && lang !== 'en' ? SEO[lang][hit.page] : null
    document.title = text ? text.title : EN_TITLE
    let meta = document.querySelector('meta[name="description"]')
    if (!meta) { meta = document.createElement('meta'); meta.name = 'description'; document.head.appendChild(meta) }
    meta.setAttribute('content', text ? text.description : EN_DESC)

    document.querySelectorAll('link[rel="alternate"][hreflang]').forEach(n => n.remove())
    let canonical = document.querySelector('link[rel="canonical"]')
    if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.appendChild(canonical) }
    if (hit) {
      const alt = ROUTES[hit.page]
      Object.entries(alt).concat([['x-default', alt.en || alt.fr]]).forEach(([code, path]) => {
        const link = document.createElement('link')
        link.rel = 'alternate'; link.hreflang = code; link.href = `${SITE_URL}${path}`
        document.head.appendChild(link)
      })
      canonical.href = `${SITE_URL}${ROUTES[hit.page][lang]}`
    } else {
      canonical.href = `${SITE_URL}${pathname}`
    }
  }, [pathname])
  return null
}
