import { useState } from 'react'


const FOUNDING_YEAR = 2005
const YEARS_OF_EXPERIENCE = new Date().getFullYear() - FOUNDING_YEAR
import { Link } from 'react-router-dom'
import { ChevronDown, Star, ExternalLink } from 'lucide-react'
import { REVIEWS, REVIEW_LINKS } from '../data/content'
import { useL, usePaths, usePackages } from '../i18n'
import { useScrollReveal } from '../hooks/useScrollReveal'
import BookingModal from '../components/ui/BookingModal'
import './Home.css'
import image1 from '../assets/images/Barbecue.jpg'
import image2 from '../assets/images/Barbecue.webp'
import image3 from '../assets/images/camel2.jpg'
import image4 from '../assets/images/Camel.jpg'
import image5 from '../assets/images/camelsRiver.jpg'
import image6 from '../assets/images/GroupOfClients.jpg'
import image7 from '../assets/images/Clients.jpg'
import image8 from '../assets/images/ClientsOnCamels.webp'
import image9 from '../assets/images/ClientsRiver.jpg'
import image10 from '../assets/images/ClientsWearingTraditionalAtires.jpg'
import image11 from '../assets/images/Couscous.jpg'
import image12 from '../assets/images/fresh-bread.webp'
import image13 from '../assets/images/Group2.jpg'
import image14 from '../assets/images/group2.webp'
import image15 from '../assets/images/Group3.jpeg'
import image16 from '../assets/images/group4.jpg'
import image17 from '../assets/images/GroupClients.webp'
import image18 from '../assets/images/GroupOfClients.webp'
import image19 from '../assets/images/river.jpg'
import image20 from '../assets/images/river2.jpg'
import image21 from '../assets/images/sunset.jpg'
import image22 from '../assets/images/sunset-at-the-lake.jpg'
import image23 from '../assets/images/SunsetByTheRiver.jpg'
import image24 from '../assets/images/TeaCakes.webp'

export default function Home() {
  const [bookingPkg, setBookingPkg] = useState(null)
  return (
    <>
      <Hero onBook={setBookingPkg} />
      <TrustStrip />
      <PackagesPreview onBook={setBookingPkg} />
      <StoryStrip />
      <Reviews />
      <CtaBanner />
      {bookingPkg && <BookingModal pkg={bookingPkg} onClose={() => setBookingPkg(null)} />}
    </>
  )
}

function Hero({ onBook }) {
  const L = useL()
  const [loaded, setLoaded] = useState(false)
  return (
    <section className="hero">
      <div className="hero__bg">
        {/* Replace this src with your own hero photo */}
        <img src={image6} alt={L('Camel ride at sunset in Agadir', 'Balade à dos de dromadaire au coucher du soleil à Agadir', 'Kameltour bei Sonnenuntergang in Agadir')} onLoad={() => setLoaded(true)} className="hero__img" />
        <div className="hero__overlay" />
        <div className="hero__grain" />
      </div>
      <div className={`hero__content container ${loaded ? 'hero__content--in' : ''}`}>
        <div className="hero__meta">
          <span className="hero__line" /><span className="hero__meta-text">{L('Agadir, Morocco — Since 2005', 'Agadir, Maroc — Depuis 2005', 'Agadir, Marokko — Seit 2005')}</span><span className="hero__line" />
        </div>
        <h1 className="hero__title">{L(<>Camel Rides in<br /><em>Agadir, Morocco</em></>, <>Balade à dos de dromadaire<br /><em>à Agadir</em></>, <>Kamelreiten<br /><em>in Agadir</em></>)}</h1>
        <p className="hero__sub">{L(<>A guided camel ride and a taste of nomadic life.<br />One memory that outlasts every other souvenir.</>, <>Une sortie en famille ou entre amis, au rythme du dromadaire, avec une famille d’Agadir qui fait ce métier depuis 2005.<br />Village d’Aghroud, forêt d’eucalyptus et embouchure du Souss Massa.</>, <>Ein Kamelritt mit einer Familie aus Agadir, die seit 2005 Gäste begleitet.<br />Durch das Dorf Aghroud und den Eukalyptuswald bis zur Mündung des Souss Massa.</>)}</p>
        <div className="hero__actions">
          <button className="btn-primary" onClick={() => document.getElementById('packages')?.scrollIntoView({ behavior: 'smooth' })}>
            <span>{L('Discover Our Experiences', 'Découvrir nos expériences', 'Unsere Erlebnisse entdecken')}</span>
          </button>
          <a href={`https://wa.me/212615726781?text=${encodeURIComponent(L('Hello, I would like to book a camel ride.', 'Bonjour, je souhaite réserver une balade à dos de dromadaire.', 'Hallo, ich möchte eine Kameltour buchen.'))}`} target="_blank" rel="noreferrer" className="btn-outline-light">{L('Book via WhatsApp', 'Réserver sur WhatsApp', 'Per WhatsApp buchen')}</a>
        </div>
        <div className="hero__stats">
          {[[YEARS_OF_EXPERIENCE, L('Years of Experience', 'Ans d’expérience', 'Jahre Erfahrung')], ['1', L('Camel per Adult', 'Dromadaire par adulte', 'Dromedar pro Erwachsenem')], ['15', L('Max Guests per Tour', 'Voyageurs max. par balade', 'Max. Gäste pro Tour')]].map(([n, l], i) => (
            <div key={i} className="hero__stat-wrap">
              {i > 0 && <div className="hero__stat-div" />}
              <div className="hero__stat"><span className="hero__stat-n">{n}</span><span className="hero__stat-l">{l}</span></div>
            </div>
          ))}
        </div>
      </div>
      <button className="hero__scroll" onClick={() => document.getElementById('trust')?.scrollIntoView({ behavior: 'smooth' })} aria-label="Scroll">
        <ChevronDown size={20} />
      </button>
    </section>
  )
}

function TrustStrip() {
  const ref = useScrollReveal()
  const L = useL()
  return (
    <div id="trust" className="trust fade-up" ref={ref}>
      <div className="container trust__inner">
        {[L('One camel per adult', 'Un dromadaire par adulte', 'Ein Dromedar pro Erwachsenem'), L('Transport included from the relevant Agadir hotels', 'Transport inclus depuis les hôtels d’Agadir concernés', 'Transport inklusive ab den betreffenden Hotels in Agadir'), L('No shopping stops or hidden agendas', 'Aucun arrêt shopping imposé', 'Keine erzwungenen Shoppingstopps'), L(`Family-run for ${YEARS_OF_EXPERIENCE} years`, `Entreprise familiale depuis ${YEARS_OF_EXPERIENCE} ans`, `Seit ${YEARS_OF_EXPERIENCE} Jahren ein Familienbetrieb`)].map(t => (
          <div key={t} className="trust__item">
            <span className="trust__dot" />{t}
          </div>
        ))}
      </div>
    </div>
  )
}

function PackagesPreview({ onBook }) {
  const ref = useScrollReveal()
  const L = useL()
  const PACKAGES = usePackages()
  return (
    <section id="packages" className="packages-preview">
      <div className="container">
        <div className="packages-preview__header fade-up" ref={ref}>
          <span className="section-label">{L('Our Experiences', 'Nos expériences', 'Unsere Erlebnisse')}</span>
          <div className="divider-line" />
          <h2>{L(<>Four ways to live<br /><em>the nomadic life</em></>, <>Quatre façons de profiter<br /><em>d’une balade en dromadaire</em></>, <>Vier Möglichkeiten für<br /><em>Ihren Kamelritt in Agadir</em></>)}</h2>
        </div>
        <div className="pkg-grid">
          {PACKAGES.map((pkg, i) => <PkgCard key={pkg.id} pkg={pkg} delay={i} onBook={onBook} />)}
        </div>
      </div>
    </section>
  )
}

function PkgCard({ pkg, delay, onBook }) {
  const ref = useScrollReveal()
  const L = useL()
  const P = usePaths()
  return (
    <div className={`pkg-card fade-up d${delay + 1} ${pkg.featured ? 'pkg-card--featured' : ''}`} ref={ref}>
      {pkg.featured && <div className="pkg-card__badge">{L('Most Popular', 'Le plus demandé', 'Am beliebtesten')}</div>}
      <div className="pkg-card__img">
        <img src={pkg.cardImage} alt={pkg.name} loading="lazy" />
        <div className="pkg-card__img-ov" />
        <div className="pkg-card__price-ov">
          <span className="pkg-card__from">{L('from', 'dès', 'ab')}</span>
          <span className="pkg-card__num">€{pkg.prices.adult}</span>
        </div>
      </div>
      <div className="pkg-card__body">
        <p className="pkg-card__tag">{pkg.tagline}</p>
        <h3 className="pkg-card__name">{pkg.name}</h3>
        <p className="pkg-card__desc">{pkg.shortDesc}</p>
        <div className="pkg-card__actions">
          <button className="btn-primary pkg-card__book" onClick={() => onBook(pkg)}>
            <span>{L('Book Now', 'Réserver', 'Jetzt buchen')}</span>
          </button>
          <Link to={P.exp(pkg.id)} className="pkg-card__more">
            {L('More Info', 'En savoir plus', 'Mehr Infos')}
          </Link>
        </div>
      </div>
    </div>
  )
}

function StoryStrip() {
  const ref = useScrollReveal()
  const L = useL()
  const P = usePaths()
  return (
    <section className="story-strip">
      <div className="story-strip__img">
        <img src={image4} alt={L('Camel silhouettes at dusk', 'Silhouettes de dromadaires au crépuscule', 'Kamelsilhouetten in der Dämmerung')} />
        <div className="story-strip__img-ov" />
      </div>
      <div className="story-strip__text fade-up" ref={ref}>
        <span className="section-label" style={{ color: 'var(--green-gold)' }}>{L('Our Promise', 'Notre promesse', 'Unser Versprechen')}</span>
        <div className="divider-line" />
        <h2 style={{ color: 'var(--sand-50)' }}>{L(<>{YEARS_OF_EXPERIENCE} years of<br /><em style={{ color: 'var(--terra-400)' }}>one singular craft</em></>, <>{YEARS_OF_EXPERIENCE} ans consacrés<br /><em style={{ color: 'var(--terra-400)' }}>à un seul métier</em></>, <>{YEARS_OF_EXPERIENCE} Jahre für<br /><em style={{ color: 'var(--terra-400)' }}>ein einziges Handwerk</em></>)}</h2>
        <p style={{ color: 'var(--sand-300)', marginBottom: '2rem' }}>
          {L(`We do nothing but camel rides. We have been doing this since 2005, we know this land, these animals, and what genuine hospitality looks like. One camel per adult (children under 12 share with a parent). No craft shops. No pressure. Just the Souss, the light, and your guide.`,
             `Chez nous, une seule activité : la balade à dos de dromadaire, proposée depuis 2005 autour d’Aghroud, près d’Agadir. Un dromadaire par adulte, aucun arrêt dans une boutique, aucune pression : le paysage, la lumière du soir et votre guide.`,
             `Wir machen nur eines: Kamelritte. Seit 2005 begleiten wir Gäste rund um Aghroud bei Agadir. Ein Dromedar pro Erwachsenem, keine Verkaufsstopps, kein Druck – nur Landschaft, Abendlicht und Ihr Guide.`)}
        </p>
        <Link to={P.about} className="btn-outline-light">{L('Our Full Story', 'Notre histoire complète', 'Unsere ganze Geschichte')}</Link>
      </div>
    </section>
  )
}

function Reviews() {
  const ref = useScrollReveal()
  const L = useL()
  const P = usePaths()
  const featured = REVIEWS.slice(0, 3)
  return (
    <section className="reviews">
      <div className="container">
        <div className="reviews__header fade-up" ref={ref}>
          <span className="section-label">{L('What Our Guests Say', 'Ce que disent nos voyageurs', 'Das sagen unsere Gäste')}</span>
          <div className="divider-line" />
          <h2>{L(<>Trusted by travelers<br /><em>from around the world</em></>, <>La confiance de voyageurs<br /><em>du monde entier</em></>, <>Das Vertrauen von Reisenden<br /><em>aus aller Welt</em></>)}</h2>
          <div className="reviews__platforms">
            <a href={REVIEW_LINKS.google} target="_blank" rel="noreferrer" className="reviews__platform-link">
              {L('Read all Google reviews', 'Lire tous les avis Google', 'Alle Google-Bewertungen lesen')} <ExternalLink size={13} />
            </a>
            <a href={REVIEW_LINKS.viator} target="_blank" rel="noreferrer" className="reviews__platform-link">
              {L('Read all Viator reviews', 'Lire tous les avis Viator', 'Alle Viator-Bewertungen lesen')} <ExternalLink size={13} />
            </a>
          </div>
        </div>
        <div className="reviews__grid">
          {featured.map((r, i) => <ReviewCard key={r.id} review={r} delay={i} />)}
        </div>
        <div className="reviews__all">
          <Link to={`${P.about}#reviews`} className="btn-outline">{L('See All Reviews', 'Voir tous les avis', 'Alle Bewertungen ansehen')}</Link>
        </div>
      </div>
    </section>
  )
}

function ReviewCard({ review, delay }) {
  const ref = useScrollReveal()
  return (
    <div className={`review-card fade-up d${delay + 1}`} ref={ref}>
      <div className="review-card__stars">
        {Array.from({ length: review.stars }).map((_, i) => <Star key={i} size={14} fill="var(--green-gold)" color="var(--green-gold)" />)}
      </div>
      <p className="review-card__text">"{review.text}"</p>
      <div className="review-card__footer">
        <div>
          <span className="review-card__name">{review.name}</span>
          <span className="review-card__country">{review.country}</span>
        </div>
        <div className="review-card__source">
          <span className="review-card__platform">{review.source}</span>
          <span className="review-card__date">{review.date}</span>
        </div>
      </div>
    </div>
  )
}

function CtaBanner() {
  const ref = useScrollReveal()
  const L = useL()
  const P = usePaths()
  return (
    <section className="cta-banner fade-up" ref={ref}>
      <div className="container cta-banner__inner">
        <div>
          <h2 className="cta-banner__title">{L('Ready to experience it?', 'Prêt à vivre cette expérience ?', 'Bereit für dieses Erlebnis?')}</h2>
          <p className="cta-banner__sub">{L('The departure time varies with the season and is confirmed when you book. Transport is included from the relevant Agadir hotels only.', 'L’heure de départ varie selon la saison et est confirmée lors de la réservation. Le transport est inclus uniquement depuis les hôtels d’Agadir concernés.', 'Die Abfahrtszeit richtet sich nach der Jahreszeit und wird bei der Buchung bestätigt. Der Transport ist nur ab den betreffenden Hotels in Agadir inklusive.')}</p>
        </div>
        <div className="cta-banner__actions">
          <Link to={P.experiences} className="btn-primary"><span>{L('Browse Experiences', 'Voir les expériences', 'Erlebnisse ansehen')}</span></Link>
          <a href={`https://wa.me/212615726781?text=${encodeURIComponent(L('Hello, I would like to book.', 'Bonjour, je souhaite réserver.', 'Hallo, ich möchte buchen.'))}`} target="_blank" rel="noreferrer" className="btn-whatsapp">{L('Book on WhatsApp', 'Réserver sur WhatsApp', 'Per WhatsApp buchen')}</a>
        </div>
      </div>
    </section>
  )
}