import { useState, useEffect, useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, ChevronDown } from 'lucide-react'
import { useL, usePaths, usePackages, useLang } from '../../i18n'
import { ROUTES, lookupPath } from '../../data/seo'
import './Navbar.css'

const strip = p => p.replace(/\/$/, '')

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)
  const [dropOpen, setDropOpen]   = useState(false)
  const dropRef = useRef(null)
  const { pathname } = useLocation()
  const L = useL()
  const P = usePaths()
  const lang = useLang()
  const pkgs = usePackages()
  const isHome = strip(pathname) === strip(P.home)
  const inExperiences = strip(pathname).startsWith(strip(P.experiences)) || pkgs.some(p => strip(pathname) === strip(P.exp(p.id)))

  // Same page in another language (falls back to that language's home page)
  const current = lookupPath(pathname)
  const switchTo = code => (current && ROUTES[current.page][code]) || ROUTES.home[code]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const handler = (e) => { if (dropRef.current && !dropRef.current.contains(e.target)) setDropOpen(false) }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  useEffect(() => { setMenuOpen(false); setDropOpen(false) }, [pathname])

  const solid = scrolled || !isHome
  const linkCls = ({ isActive }) => `navbar__link ${isActive ? 'navbar__link--active' : ''}`
  const fromWord = L('from', 'dès', 'ab')

  const Languages = () => (
    <>
      {[['en', 'EN'], ['fr', 'FR'], ['de', 'DE']].map(([code, label], i) => (
        <span key={code}>
          {i > 0 && ' · '}
          {code === lang ? <strong>{label}</strong> : <Link to={switchTo(code)} hrefLang={code} lang={code}>{label}</Link>}
        </span>
      ))}
    </>
  )

  return (
    <header className={`navbar ${solid ? 'navbar--solid' : ''}`}>
      <div className="navbar__inner container">

        <Link to={P.home} className="navbar__logo">
          <span className="navbar__logo-main">Dar Souss</span>
          <span className="navbar__logo-sub">Loisir</span>
        </Link>

        <nav className="navbar__links">
          <NavLink to={P.home} className={linkCls} end>{L('Home', 'Accueil', 'Startseite')}</NavLink>
          <NavLink to={P.about} className={linkCls}>{L('Our Story', 'Notre histoire', 'Über uns')}</NavLink>

          <div className="navbar__dropdown" ref={dropRef}>
            <button
              className={`navbar__link navbar__drop-trigger ${inExperiences ? 'navbar__link--active' : ''}`}
              onClick={() => setDropOpen(v => !v)}
            >
              {L('Experiences', 'Expériences', 'Erlebnisse')} <ChevronDown size={13} className={`navbar__chevron ${dropOpen ? 'navbar__chevron--open' : ''}`} />
            </button>
            {dropOpen && (
              <div className="navbar__drop-menu">
                <Link to={P.experiences} className="navbar__drop-item navbar__drop-all" onClick={() => setDropOpen(false)}>
                  {L('All Experiences', 'Toutes les expériences', 'Alle Erlebnisse')}
                </Link>
                {pkgs.map(pkg => (
                  <Link key={pkg.id} to={P.exp(pkg.id)} className="navbar__drop-item" onClick={() => setDropOpen(false)}>
                    <span className="navbar__drop-name">{pkg.name}</span>
                    <span className="navbar__drop-price">{fromWord} €{pkg.prices.adult}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <NavLink to={P.gallery} className={linkCls}>{L('Gallery', 'Galerie', 'Galerie')}</NavLink>
          {P.faq && <NavLink to={P.faq} className={linkCls}>FAQ</NavLink>}
          <NavLink to={P.contact} className={linkCls}>{L('Contact', 'Contact', 'Kontakt')}</NavLink>
        </nav>

        <div className="navbar__languages" aria-label={L('Language selection', 'Choix de la langue', 'Sprachauswahl')}>
          {[['en', 'EN'], ['fr', 'FR'], ['de', 'DE']].map(([code, label]) => (
            code === lang
              ? <span key={code}>{label}</span>
              : <Link key={code} to={switchTo(code)} hrefLang={code} lang={code}>{label}</Link>
          ))}
        </div>

        <Link to={P.experiences} className="navbar__book-btn">{L('Book Now', 'Réserver', 'Jetzt buchen')}</Link>

        <button className="navbar__burger" onClick={() => setMenuOpen(v => !v)} aria-label="Menu">
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <div className={`navbar__mobile ${menuOpen ? 'navbar__mobile--open' : ''}`}>
        <Link to={P.home}  className="navbar__mobile-link">{L('Home', 'Accueil', 'Startseite')}</Link>
        <Link to={P.about} className="navbar__mobile-link">{L('Our Story', 'Notre histoire', 'Über uns')}</Link>
        <Link to={P.experiences} className="navbar__mobile-link">{L('All Experiences', 'Toutes les expériences', 'Alle Erlebnisse')}</Link>
        {pkgs.map(pkg => (
          <Link key={pkg.id} to={P.exp(pkg.id)} className="navbar__mobile-link navbar__mobile-sub">{pkg.name}</Link>
        ))}
        <Link to={P.gallery} className="navbar__mobile-link">{L('Gallery', 'Galerie', 'Galerie')}</Link>
        {P.faq && <Link to={P.faq} className="navbar__mobile-link">FAQ</Link>}
        <Link to={P.contact} className="navbar__mobile-link">{L('Contact', 'Contact', 'Kontakt')}</Link>
        <div className="navbar__mobile-languages"><span>{L('Language:', 'Langue :', 'Sprache:')}</span> <Languages /></div>
        <Link to={P.experiences} className="btn-primary" style={{ margin: '1rem 1.5rem' }}>
          <span>{L('Book an Experience', 'Réserver une expérience', 'Erlebnis buchen')}</span>
        </Link>
      </div>
    </header>
  )
}
