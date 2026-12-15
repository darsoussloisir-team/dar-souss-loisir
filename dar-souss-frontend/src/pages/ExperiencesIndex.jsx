import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Clock, Users, MapPin, ChevronRight } from 'lucide-react'
import { useL, usePaths, usePackages, useMoney } from '../i18n'
import { useScrollReveal } from '../hooks/useScrollReveal'
import BookingModal from '../components/ui/BookingModal'
import './ExperiencesIndex.css'
import image18 from '../assets/images/GroupClients.webp'

export default function ExperiencesIndex() {
  const [bookingPkg, setBookingPkg] = useState(null)
  const L = useL()
  const PACKAGES = usePackages()
  return (
    <>
      <section className="page-hero">
        <div className="page-hero__bg">
          <img src={image18} alt={L('Camel rides in Agadir', 'Balades à dos de dromadaire à Agadir', 'Kameltouren in Agadir')} />
        </div>
        <div className="container page-hero__content">
          <span className="section-label page-hero__label">{L('What We Offer', 'Ce que nous proposons', 'Unser Angebot')}</span>
          <div className="divider-line" />
          <h1 className="page-hero__title">{L(<>Camel Ride Experiences<br /><em>in Agadir</em></>, <>Nos balades en dromadaire<br /><em>à Agadir</em></>, <>Unsere Kamelritte<br /><em>in Agadir</em></>)}</h1>
          <p className="page-hero__sub">{L('Four ways to experience the Souss countryside near Agadir. All include a professional guide and one camel per adult. Hotel pickup covers Agadir city centre and coast hotels; for the cruise excursion, the port transfer is arranged separately.', 'Quatre façons de découvrir la campagne du Souss près d’Agadir. Toutes incluent un guide professionnel et un dromadaire par adulte. La prise en charge couvre les hôtels du centre d’Agadir et de la côte ; pour l’excursion de croisière, le transfert depuis le port est organisé séparément.', 'Vier Möglichkeiten, die Landschaft des Souss bei Agadir zu erleben. Alle beinhalten einen professionellen Guide und ein Dromedar pro Erwachsenem. Die Abholung gilt für Hotels in Agadir-Zentrum und an der Küste; beim Kreuzfahrtausflug wird der Transfer vom Hafen separat organisiert.')}</p>
        </div>
      </section>

      <section className="exp-index">
        <div className="container">
          <div className="exp-index__list">
            {PACKAGES.map((pkg, i) => (
              <ExpRow key={pkg.id} pkg={pkg} reverse={i % 2 !== 0} delay={i} onBook={setBookingPkg} />
            ))}
          </div>
        </div>
      </section>

      <NoticeSection />

      {bookingPkg && <BookingModal pkg={bookingPkg} onClose={() => setBookingPkg(null)} />}
    </>
  )
}

function ExpRow({ pkg, reverse, onBook }) {
  const ref = useScrollReveal()
  const money = useMoney()
  const L = useL()
  const P = usePaths()
  return (
    <div className={`exp-row fade-up ${reverse ? 'exp-row--reverse' : ''}`} ref={ref}>
      <div className="exp-row__img">
        <img src={pkg.heroImage} alt={pkg.name} loading="lazy" />
        {pkg.featured && <div className="exp-row__badge">{L('Most Popular', 'Le plus demandé', 'Am beliebtesten')}</div>}
        <div className="exp-row__price-tag">
          <span className="exp-row__price-from">{L('from', 'dès', 'ab')}</span>
          <span className="exp-row__price-num">€{pkg.prices.adult}</span>
          <span className="exp-row__price-per">{L('per adult', 'par adulte', 'pro Erwachsenem')}</span>
        </div>
      </div>

      <div className="exp-row__content">
        <p className="exp-row__tagline">{pkg.tagline}</p>
        <h2 className="exp-row__name">{pkg.name}</h2>

        <div className="exp-row__meta">
          <span className="exp-row__meta-item"><Clock size={14} />{pkg.duration}</span>
          <span className="exp-row__meta-item"><MapPin size={14} />{pkg.time}</span>
          <span className="exp-row__meta-item"><Users size={14} />{L(`Max ${pkg.maxGuests} guests`, `${pkg.maxGuests} voyageurs max.`, `Max. ${pkg.maxGuests} Gäste`)}</span>
        </div>

        <p className="exp-row__desc">{pkg.shortDesc}</p>

        <ul className="exp-row__includes">
          {pkg.includes.slice(0, 4).map(item => (
            <li key={item} className="exp-row__include">
              <span className="exp-row__dot" />{item}
            </li>
          ))}
          {pkg.includes.length > 4 && (
            <li className="exp-row__include exp-row__include--more">
              {L(`+${pkg.includes.length - 4} more inclusions`, `+${pkg.includes.length - 4} autres prestations incluses`, `+${pkg.includes.length - 4} weitere Leistungen`)}
            </li>
          )}
        </ul>

        <div className="exp-row__prices">
          <div className="exp-row__price-row"><span>{L('Adult', 'Adulte', 'Erwachsene')}</span><strong>€{pkg.prices.adult}</strong></div>
          <div className="exp-row__price-row"><span>{L('Child', 'Enfant', 'Kind')}</span><strong>{money(pkg.prices.child)}</strong></div>
          <div className="exp-row__price-row"><span>{L('Infant', 'Bébé', 'Baby')}</span><strong>{L('Free', 'Gratuit', 'Kostenlos')}</strong></div>
        </div>

        <div className="exp-row__actions">
          <button className="btn-primary" onClick={() => onBook(pkg)}>
            <span>{L('Book Now', 'Réserver', 'Jetzt buchen')}</span>
          </button>
          <Link to={P.exp(pkg.id)} className="exp-row__detail-link">
            {L('Full Details', 'Tous les détails', 'Alle Details')} <ChevronRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  )
}

function NoticeSection() {
  const ref = useScrollReveal()
  const L = useL()
  const P = usePaths()
  return (
    <section className="exp-notice fade-up" ref={ref}>
      <div className="container">
        <div className="exp-notice__inner">
          <span className="section-label">{L('Important Information', 'Informations importantes', 'Wichtige Informationen')}</span>
          <div className="exp-notice__grid">
            <div className="exp-notice__block">
              <h4>{L('Pickup Coverage', 'Zone de prise en charge', 'Abholgebiet')}</h4>
              <p>{L(<>Transport is included only from hotels in the Agadir city centre and on the Agadir coast. For Taghazout, Tamraght, Aourir and surrounding areas, a round-trip taxi can be arranged for €30 per vehicle, paid directly to the driver. Arriving by cruise ship? See our <Link to={P.exp('cruise')}>Cruise Ship Excursion</Link>: built around port schedules, with a round-trip port taxi at €30 per vehicle, paid directly to the driver and not included in the excursion price.</>, <>Le transport est inclus uniquement depuis les hôtels du centre d’Agadir et de la côte d’Agadir. Pour Taghazout, Tamraght, Aourir et les environs, un taxi aller-retour peut être organisé pour 30 € par véhicule, payé directement au chauffeur. Vous arrivez en croisière ? Découvrez notre <Link to={P.exp('cruise')}>excursion pour croisiéristes</Link>, pensée pour les horaires d’escale, avec un taxi aller-retour depuis le port à 30 € par véhicule, payé directement au chauffeur et non inclus dans le prix de l’excursion.</>, <>Der Transport ist nur ab Hotels im Zentrum von Agadir und an der Küste von Agadir inklusive. Für Taghazout, Tamraght, Aourir und Umgebung kann ein Taxi hin und zurück für 30 € pro Fahrzeug organisiert werden, direkt beim Fahrer zu bezahlen. Sie kommen mit dem Kreuzfahrtschiff? Sehen Sie sich unseren <Link to={P.exp('cruise')}>Landausflug für Kreuzfahrer</Link> an, der auf die Hafenzeiten abgestimmt ist, mit einem Taxi hin und zurück ab dem Hafen für 30 € pro Fahrzeug, direkt beim Fahrer zu bezahlen und nicht im Ausflugspreis enthalten.</>)}</p>
            </div>
            <div className="exp-notice__block">
              <h4>{L('Health & Safety', 'Santé et sécurité', 'Gesundheit & Sicherheit')}</h4>
              <p>{L('Tours are cancelled in rainy conditions. Not recommended for travelers with serious back, hip, or heart conditions, or for pregnant women. Most travelers can participate without difficulty.', 'Les balades sont annulées en cas de pluie. Déconseillé en cas de problèmes graves de dos, de hanche ou de cœur, ainsi qu’aux femmes enceintes. La plupart des voyageurs peuvent participer sans difficulté.', 'Bei Regen werden die Touren abgesagt. Nicht empfohlen bei schweren Rücken-, Hüft- oder Herzproblemen sowie für Schwangere. Die meisten Reisenden können ohne Schwierigkeiten teilnehmen.')}</p>
            </div>
            <div className="exp-notice__block">
              <h4>{L('Children', 'Enfants', 'Kinder')}</h4>
              <p>{L('Children under 12 share a camel with a parent for their safety; please tell us your children\'s ages when you book. Infants ride with a parent at no charge. Children are welcome on all our experiences.', 'Les enfants de moins de 12 ans partagent un dromadaire avec un parent, pour leur sécurité ; indiquez-nous l’âge de vos enfants lors de la réservation. Les bébés montent avec un parent, gratuitement. Les enfants sont les bienvenus sur toutes nos expériences.', 'Kinder unter 12 Jahren reiten aus Sicherheitsgründen mit einem Elternteil; bitte nennen Sie uns bei der Buchung das Alter Ihrer Kinder. Babys reiten kostenlos mit einem Elternteil. Kinder sind bei allen unseren Erlebnissen willkommen.')}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}