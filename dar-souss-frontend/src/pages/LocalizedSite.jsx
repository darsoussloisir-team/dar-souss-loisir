import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Check, ChevronRight, Clock, Mail, MapPin, Phone } from 'lucide-react'
import { LOCALIZED_CONTENT } from '../data/localizedContent'
import { submitContact } from '../services/api'
import { ROUTES, SEO, SITE_URL } from '../data/seo'
import { OWNER_EMAIL, mailtoUrl, whatsappUrl as buildWhatsapp } from '../utils/ownerMail'
import './LocalizedSite.css'

const pageMap = { fr: Object.fromEntries(Object.entries(ROUTES).map(([k, v]) => [k, v.fr])), de: Object.fromEntries(Object.entries(ROUTES).map(([k, v]) => [k, v.de])) }
const slugToPage = {
  fr: { 'balade-dromadaire-agadir': 'ride', 'excursion-croisiere-agadir': 'cruise', 'dromadaire-diner-marocain': 'food', faq: 'faq', contact: 'contact' },
  de: { 'kamelreiten-agadir': 'ride', 'kreuzfahrt-ausflug-agadir': 'cruise', 'kamelreiten-mit-abendessen': 'food', faq: 'faq', kontakt: 'contact' },
}

function Seo({ lang, page }) {
  useEffect(() => {
    const prevTitle = document.title
    const metaDesc = document.querySelector('meta[name="description"]')
    const prevDesc = metaDesc?.getAttribute('content')
    const prevCanonical = document.querySelector('link[rel="canonical"]')?.getAttribute('href')
    const { title, description } = SEO[lang][page]
    document.documentElement.lang = lang
    document.title = title
    const description_el = metaDesc || document.head.appendChild(Object.assign(document.createElement('meta'), { name: 'description' }))
    description_el.setAttribute('content', description)
    document.querySelectorAll('link[rel="alternate"][hreflang]').forEach(node => node.remove())
    const alt = ROUTES[page]
    const entries = Object.entries(alt)
    entries.push(['x-default', alt.en || alt.fr])
    entries.forEach(([code, path]) => {
      const link = document.createElement('link')
      link.rel = 'alternate'; link.hreflang = code; link.href = `${SITE_URL}${path}`; link.dataset.localizedAlternate = 'true'
      document.head.appendChild(link)
    })
    let canonical = document.querySelector('link[rel="canonical"]')
    if (!canonical) canonical = document.head.appendChild(Object.assign(document.createElement('link'), { rel: 'canonical' }))
    canonical.href = `${SITE_URL}${alt[lang]}`
    return () => {
      document.querySelectorAll('link[data-localized-alternate]').forEach(node => node.remove())
      document.documentElement.lang = 'en'
      document.title = prevTitle
      if (metaDesc && prevDesc) metaDesc.setAttribute('content', prevDesc)
      const c = document.querySelector('link[rel="canonical"]')
      if (c) { if (prevCanonical) c.href = prevCanonical; else c.remove() }
    }
  }, [lang, page])
  return null
}

export function getLocalizedRoute(lang, page) {
  return pageMap[lang]?.[page] || pageMap[lang]?.home || '/'
}

function LanguageSwitcher({ lang, page }) {
  return (
    <div className="localized-language-switcher" aria-label="Language selection">
      <span>{lang.toUpperCase()}</span>
      <Link to={pageMap.fr[page] || pageMap.fr.home} className={lang === 'fr' ? 'active' : ''}>FR</Link>
      <Link to={pageMap.de[page] || pageMap.de.home} className={lang === 'de' ? 'active' : ''}>DE</Link>
      <Link to={ROUTES[page]?.en || '/'} className="en-link" hrefLang="en">EN</Link>
    </div>
  )
}

function LocalizedHeader({ lang, page, t }) {
  const [open, setOpen] = useState(false)
  const links = [['ride', t.nav.ride], ['cruise', t.nav.cruise], ['food', t.nav.food], ['faq', t.nav.faq], ['contact', t.nav.contact]]
  return (
    <header className="localized-header">
      <div className="localized-header__inner">
        <Link to={t.homePath} className="localized-logo"><strong>Dar Souss</strong><small>Loisir</small></Link>
        <nav className="localized-nav">
          <Link to={t.homePath}>{t.nav.home}</Link>
          {links.map(([key, label]) => <Link key={key} to={pageMap[lang][key]}>{label}</Link>)}
        </nav>
        <div className="localized-header__actions"><LanguageSwitcher lang={lang} page={page} /><Link className="localized-book" to={pageMap[lang].contact}>{t.nav.book}</Link></div>
        <button className="localized-menu" onClick={() => setOpen(value => !value)} aria-label="Menu">{open ? '×' : '☰'}</button>
      </div>
      {open && <nav className="localized-mobile-nav"><Link to={t.homePath}>{t.nav.home}</Link>{links.map(([key, label]) => <Link key={key} to={pageMap[lang][key]}>{label}</Link>)}<LanguageSwitcher lang={lang} page={page} /></nav>}
    </header>
  )
}

function LocalizedFooter({ lang, t }) {
  return <footer className="localized-footer"><div><strong>Dar Souss Loisir</strong><p>{lang === 'fr' ? 'Balades authentiques à dos de dromadaire à Agadir.' : 'Authentische Kameltouren in Agadir.'}</p></div><div><a href="tel:+212615726781"><Phone size={14} /> +212 615 726 781</a><a href={`mailto:${OWNER_EMAIL}`}><Mail size={14} /> {OWNER_EMAIL}</a><span><MapPin size={14} /> {t.contact.location}</span></div></footer>
}

function Hero({ t, page, lang }) {
  const data = page === 'home' ? t.home : t[page]
  return <section className="localized-hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(26,18,8,.82), rgba(26,18,8,.3)), url(${data.image || t.home.cards[0].image})` }}><div className="localized-shell"><span className="localized-eyebrow">{data.eyebrow}</span><h1>{data.title}</h1><p>{data.intro || t.home.intro}</p><div className="localized-hero__actions"><Link className="localized-button" to={pageMap[lang].contact}>{page === 'home' ? t.home.primary : data.cta}</Link><a className="localized-button localized-button--outline" href="https://wa.me/212615726781">{page === 'home' ? t.home.secondary : t.nav.contact}</a></div></div></section>
}

function HomePage({ t, lang }) {
  return <><Hero t={t} lang={lang} page="home" /><section className="localized-facts">{t.home.facts.map(fact => <div key={fact}><Check size={16} />{fact}</div>)}</section><section className="localized-section"><div className="localized-shell"><p className="localized-kicker">{t.home.cardsTitle}</p><h2>{t.home.promiseTitle}</h2><p className="localized-lead">{t.home.promise}</p><div className="localized-cards">{t.home.cards.map(card => <article className="localized-card" key={card.href}><img src={card.image} alt={card.title} loading="lazy" /><div><span>{card.price}</span><h3>{card.title}</h3><p>{card.text}</p><Link to={card.href}>{lang === 'fr' ? 'En savoir plus' : 'Mehr erfahren'} <ChevronRight size={15} /></Link></div></article>)}</div></div></section><Cta t={t} lang={lang} /></>
}

function DetailPage({ t, lang, page }) {
  const data = t[page]
  return <><Hero t={t} lang={lang} page={page} /><section className="localized-section localized-detail"><div className="localized-shell"><p className="localized-lead">{data.intro}</p>{data.details && <aside className="localized-details"><h2>{lang === 'fr' ? 'En bref' : 'Auf einen Blick'}</h2><ul>{data.details.map(item => <li key={item}>{item}</li>)}</ul></aside>}<div className="localized-detail__grid">{data.sections.map(([title, text]) => <article key={title}><h2>{title}</h2><p>{text}</p></article>)}</div></div></section><Cta t={t} lang={lang} label={data.cta} /></>
}

function FaqPage({ t, lang }) {
  return <><Hero t={t} lang={lang} page="faq" /><section className="localized-section"><div className="localized-shell localized-faq">{t.faq.questions.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section><Cta t={t} lang={lang} label={t.faq.cta} /></>
}

function ContactPage({ t, lang }) {
  const [sent, setSent] = useState(false); const [error, setError] = useState(''); const [busy, setBusy] = useState(false); const [mailLink, setMailLink] = useState(''); const [waLink, setWaLink] = useState('')
  const submit = async event => {
    event.preventDefault(); setBusy(true); setError('')
    const values = Object.fromEntries(new FormData(event.currentTarget).entries())
    try { await submitContact(values) } catch (err) {   // best-effort copy saved in the database
      const status = err?.response?.status
      if (status >= 400 && status < 500) {
        setError(lang === 'fr' ? 'Vérifiez vos informations puis réessayez.' : 'Bitte prüfen Sie Ihre Angaben und versuchen Sie es erneut.')
        setBusy(false); return
      }
    }
    const url = mailtoUrl(`Website message (${lang.toUpperCase()}) from ${values.name}`, [
      'Hello Dar Souss Loisir,', '', values.message, '',
      `Name: ${values.name}`, `Email: ${values.email}`, values.phone ? `Phone / WhatsApp: ${values.phone}` : '',
    ])
    setMailLink(url); setWaLink(buildWhatsapp(`${values.message} (${values.name})`)); setSent(true); setBusy(false)
    window.location.href = url
  }
  return <><Hero t={t} lang={lang} page="contact" /><section className="localized-section"><div className="localized-shell localized-contact"><div className="localized-contact__info"><h2>{t.contact.title}</h2><p>{t.contact.intro}</p><a className="localized-button" href="https://wa.me/212615726781">{t.contact.whatsapp}</a><div className="localized-contact__details"><span><Phone size={16} />{t.contact.phoneLabel}: +212 615 726 781</span><span><Mail size={16} />{t.contact.emailLabel}: <a href={`mailto:${OWNER_EMAIL}`}>{OWNER_EMAIL}</a></span><span><MapPin size={16} />{t.contact.locationLabel}: {t.contact.location}</span></div></div><div className="localized-form"><h2>{t.contact.formTitle}</h2>{sent ? <div className="localized-success"><Check size={25} /><p>{lang === 'fr' ? 'Dernière étape : votre application e-mail devrait s’ouvrir avec le message prêt à envoyer. Appuyez sur « Envoyer » pour terminer. Pas d’application e-mail ? Écrivez-nous à ' : 'Letzter Schritt: Ihre E-Mail-App sollte sich mit der fertigen Nachricht öffnen. Tippen Sie auf „Senden“, um abzuschließen. Keine E-Mail-App? Schreiben Sie an '}<strong>{OWNER_EMAIL}</strong>{lang === 'fr' ? ' ou sur WhatsApp.' : ' oder per WhatsApp.'}</p><a className="localized-button" href={mailLink}>{lang === 'fr' ? 'Ouvrir l’e-mail' : 'E-Mail öffnen'}</a> <a className="localized-button" href={waLink} target="_blank" rel="noreferrer">WhatsApp</a></div> : <form onSubmit={submit}><label>{t.contact.name}<input name="name" required minLength="2" /></label><label>{t.contact.email}<input name="email" type="email" required /></label><label>{t.contact.phone}<input name="phone" type="tel" /></label><label>{t.contact.message}<textarea name="message" required minLength="10" rows="6" /></label>{error && <p className="localized-error">{error}</p>}<button className="localized-button" disabled={busy}>{busy ? '…' : t.contact.send}</button></form>}</div></div></section></>
}

function Cta({ t, lang, label }) { return <section className="localized-cta"><div><h2>{t.home.ctaTitle}</h2><p>{t.home.ctaText}</p></div><Link className="localized-button" to={pageMap[lang].contact}>{label || t.home.primary}</Link></section> }

export default function LocalizedSite({ lang }) {
  const location = useLocation(); const navigate = useNavigate(); const t = LOCALIZED_CONTENT[lang]
  const slug = location.pathname.replace(/^\/(fr|de)\/?/, '').replace(/\/$/, '')
  const safePage = slug ? (slugToPage[lang][slug] || 'home') : 'home'
  useEffect(() => { if (slug && !slugToPage[lang][slug]) navigate(t.homePath, { replace: true }) }, [slug, lang, navigate, t.homePath])
  const content = safePage === 'home' ? t.home : t[safePage]
  return <div className="localized-site"><Seo lang={lang} page={safePage} /><LocalizedHeader lang={lang} page={safePage} t={t} />{safePage === 'home' ? <HomePage t={t} lang={lang} /> : safePage === 'faq' ? <FaqPage t={t} lang={lang} /> : safePage === 'contact' ? <ContactPage t={t} lang={lang} /> : <DetailPage t={t} lang={lang} page={safePage} />}<LocalizedFooter lang={lang} t={t} /></div>
}
