import { Link } from 'react-router-dom'
import { useL, usePaths, usePackages } from '../../i18n'
import { OWNER_EMAIL } from '../../utils/ownerMail'
import './Footer.css'

export default function Footer() {
  const L = useL()
  const P = usePaths()
  const pkgs = usePackages()
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <Link to={P.home} className="footer__logo">
              <span className="footer__logo-main">Dar Souss</span>
              <span className="footer__logo-sub">Loisir</span>
            </Link>
            <p className="footer__tagline">
              {L(<>Authentic camel experiences<br />in Agadir since 2005.</>,
                 <>Balades authentiques à dos de dromadaire<br />à Agadir depuis 2005.</>,
                 <>Authentische Kameltouren<br />in Agadir seit 2005.</>)}
            </p>
            <a href="https://wa.me/212615726781" target="_blank" rel="noreferrer" className="btn-whatsapp">
              {L('Chat on WhatsApp', 'Écrire sur WhatsApp', 'Per WhatsApp schreiben')}
            </a>
          </div>

          <div className="footer__col">
            <h4 className="footer__heading">{L('Experiences', 'Expériences', 'Erlebnisse')}</h4>
            <ul className="footer__list">
              {pkgs.map(pkg => (
                <li key={pkg.id}><Link to={P.exp(pkg.id)}>{pkg.name}</Link></li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h4 className="footer__heading">{L('Navigate', 'Navigation', 'Navigation')}</h4>
            <ul className="footer__list">
              <li><Link to={P.home}>{L('Home', 'Accueil', 'Startseite')}</Link></li>
              <li><Link to={P.about}>{L('Our Story', 'Notre histoire', 'Über uns')}</Link></li>
              <li><Link to={P.gallery}>{L('Gallery', 'Galerie', 'Galerie')}</Link></li>
              {P.faq && <li><Link to={P.faq}>FAQ</Link></li>}
              <li><Link to={P.contact}>{L('Contact', 'Contact', 'Kontakt')}</Link></li>
            </ul>
          </div>

          <div className="footer__col">
            <h4 className="footer__heading">{L('Contact', 'Contact', 'Kontakt')}</h4>
            <ul className="footer__list">
              <li><a href={`mailto:${OWNER_EMAIL}`}>{OWNER_EMAIL}</a></li>
              <li><a href="tel:+212615726781">+212 615 726 781</a></li>
              <li>{L('Aghroud Village, Agadir, Morocco', 'Village d’Aghroud, Agadir, Maroc', 'Dorf Aghroud, Agadir, Marokko')}</li>
              <li>{L('Daily departures 6:30 pm & 7:00 pm', 'Départs tous les jours à 18h30 et 19h00', 'Tägliche Abfahrten um 18:30 und 19:00 Uhr')}</li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>&copy; {new Date().getFullYear()} Dar Souss Loisir. {L('All rights reserved.', 'Tous droits réservés.', 'Alle Rechte vorbehalten.')}</p>
          <div style={{ width: 40, height: 1, background: 'var(--green-gold)', opacity: 0.6 }} />
        </div>
      </div>
    </footer>
  )
}
