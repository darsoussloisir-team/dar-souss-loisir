import { useState } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { Clock, Users, MapPin, Check, X, AlertTriangle, ChevronRight } from 'lucide-react'
import { useL, usePaths, usePackages, useMoney } from '../../i18n'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import BookingModal from '../../components/ui/BookingModal'
import './ExperienceDetail.css'

export default function ExperienceDetail({ packageId: forcedId }) {
  const params = useParams()
  const packageId = forcedId || params.packageId
  const L = useL()
  const P = usePaths()
  const PACKAGES = usePackages()
  const pkg = PACKAGES.find(p => p.id === packageId)
  const [booking, setBooking] = useState(false)
  const [activeImg, setActiveImg] = useState(0)

  if (!pkg) return <Navigate to={P.experiences} replace />

  const others = PACKAGES.filter(p => p.id !== packageId)

  return (
    <>
      {/* Hero */}
      <section className="det-hero">
        <div className="det-hero__bg">
          <img src={pkg.heroImage} alt={pkg.name} />
          <div className="det-hero__overlay" />
        </div>
        <div className="container det-hero__content">
          <div className="det-hero__breadcrumb">
            <Link to={P.experiences}>{L('Experiences', 'Expériences', 'Erlebnisse')}</Link>
            <ChevronRight size={13} />
            <span>{pkg.name}</span>
          </div>
          <p className="det-hero__tagline">{pkg.tagline}</p>
          <h1 className="det-hero__title">{pkg.name}</h1>
          <div className="det-hero__meta">
            <span className="det-hero__meta-item"><Clock size={14} />{pkg.duration}</span>
            <span className="det-hero__meta-item"><MapPin size={14} />{pkg.time}</span>
            <span className="det-hero__meta-item"><Users size={14} />{L(`Max ${pkg.maxGuests} guests`, `${pkg.maxGuests} voyageurs max.`, `Max. ${pkg.maxGuests} Gäste`)}</span>
          </div>
          <button className="btn-primary det-hero__book" onClick={() => setBooking(true)}>
            <span>{L('Book This Experience', 'Réserver cette expérience', 'Dieses Erlebnis buchen')}</span>
          </button>
        </div>
      </section>

      {/* Main content */}
      <section className="det-body">
        <div className="container">
          <div className="det-body__layout">

            {/* Left column */}
            <div className="det-body__main">
              <DescSection pkg={pkg} />
              <GallerySection pkg={pkg} activeImg={activeImg} setActiveImg={setActiveImg} />
              <HealthSection pkg={pkg} />
            </div>

            {/* Right sidebar */}
            <div className="det-body__sidebar">
              <PricingCard pkg={pkg} onBook={() => setBooking(true)} />
              <IncludesCard pkg={pkg} />
            </div>
          </div>
        </div>
      </section>

      {/* Other experiences */}
      <OtherExperiences others={others} />

      {booking && <BookingModal pkg={pkg} onClose={() => setBooking(false)} />}
    </>
  )
}

function DescSection({ pkg }) {
  const ref = useScrollReveal()
  const L = useL()
  return (
    <div className="det-section fade-up" ref={ref}>
      <h2 className="det-section__title">{L('About This Experience', 'À propos de cette expérience', 'Über dieses Erlebnis')}</h2>
      <div className="divider-line" />
      <p className="det-desc">{pkg.shortDesc}</p>
      <p className="det-desc">
        {pkg.id === 'cruise'
          ? L(`A round-trip taxi between Agadir port and our ranch in Aghroud Bensergao can be arranged separately. It costs €30 per vehicle, is paid directly to the driver, and is not included in the excursion price. At the ranch, your camel guide introduces you to your dromedary: domestic and calm.`,
              `Un taxi aller-retour peut être organisé séparément entre le port d’Agadir et notre ranch d’Aghroud Bensergao. Il coûte 30 € par véhicule, payé directement au chauffeur, et n’est pas inclus dans le prix de l’excursion. Au ranch, votre guide vous présente votre dromadaire : un animal domestique et calme.`,
              `Ein Taxi hin und zurück zwischen dem Hafen von Agadir und unserer Ranch in Aghroud Bensergao kann separat organisiert werden. Es kostet 30 € pro Fahrzeug, wird direkt beim Fahrer bezahlt und ist nicht im Ausflugspreis enthalten. Auf der Ranch stellt Ihnen Ihr Kamelführer Ihr Dromedar vor: zahm und ruhig.`)
          : L(`Your guide meets you at your hotel reception in Agadir. The drive to our ranch in Aghroud Bensergao takes approximately ten minutes. Once at the ranch, your camel guide introduces you to your dromedary — domestic, calm, and yours alone for the ride.`,
           `Votre guide vous retrouve à la réception de votre hôtel à Agadir. Dix minutes de route plus tard, vous arrivez à notre ranch d’Aghroud Bensergao, où il vous présente votre dromadaire : un animal domestique et calme, qui sera le vôtre pendant toute la balade.`,
           `Ihr Guide holt Sie an der Hotelrezeption in Agadir ab. Nach rund zehn Minuten Fahrt erreichen Sie unsere Ranch in Aghroud Bensergao, wo er Ihnen Ihr Dromedar vorstellt: zahm, ruhig und für die ganze Tour allein Ihres.`)}
      </p>
      <p className="det-desc">
        {L(`From the ranch you will cross the village of Aghroud, pass through a eucalyptus forest, and arrive at the mouth of the Souss Massa River, known for its birdlife. Depending on the tide and the day, you may be able to spot flamingos or migratory birds. Your guide will photograph the sunset for you on your own device.`,
           `La balade traverse le village d’Aghroud, puis une forêt d’eucalyptus, avant de rejoindre l’embouchure du Souss Massa, connue pour ses oiseaux. Selon la marée et le jour, vous pourrez peut-être observer des flamants roses ou des oiseaux migrateurs. Votre guide prend les photos du coucher de soleil avec votre propre téléphone ou appareil.`,
           `Der Weg führt durch das Dorf Aghroud und einen Eukalyptuswald zur Mündung des Souss Massa, die für ihre Vogelwelt bekannt ist. Je nach Gezeiten und Tag können Sie mit etwas Glück Flamingos oder Zugvögel beobachten. Zum Sonnenuntergang fotografiert Ihr Guide Sie mit Ihrem eigenen Handy oder Fotoapparat.`)}
      </p>
      {pkg.id !== 'cruise' && (
        <p className="det-desc">
          <strong>{L('Departure time: ', 'Heure de départ : ', 'Abfahrtszeit: ')}</strong>
          {L('The departure time varies with the season so you can make the most of the light and the sunset. The exact time is confirmed when you book. We adapt the departure time to your chosen date and the local sunset time. Weather and the day\'s organisation can also affect it.',
             'L’heure de départ varie selon la saison afin de profiter au mieux de la lumière et du coucher du soleil. L’horaire exact est confirmé lors de la réservation. Nous adaptons l’heure du départ à la date choisie et à l’heure locale du coucher du soleil. La météo et l’organisation de la journée peuvent aussi l’influencer.',
             'Die Abfahrtszeit richtet sich nach der Jahreszeit, damit Sie das Licht und den Sonnenuntergang bestmöglich genießen. Die genaue Uhrzeit wird bei der Buchung bestätigt. Wir passen die Abfahrtszeit an das gewählte Datum und die örtliche Sonnenuntergangszeit an. Auch Wetter und Tagesablauf können sie beeinflussen.')}
        </p>
      )}
      {(pkg.id === 'bbq' || pkg.id === 'couscous') && (
        <p className="det-desc">
          {L(`On your return to the ranch, our family chef — a culinary professional with over 40 years of experience — will have prepared ${pkg.id === 'bbq' ? 'a full barbecue dinner' : 'a traditional couscous with argan oil'} for your group. Vegetarian options are available on request at the time of booking.`,
             `Au retour au ranch, le chef de la famille, qui cuisine depuis plus de 40 ans, a préparé pour votre groupe ${pkg.id === 'bbq' ? 'un dîner barbecue marocain' : 'un couscous traditionnel à l’huile d’argan'}. Une option végétarienne est possible : il suffit de nous le dire au moment de la réservation.`,
             `Zurück auf der Ranch wartet ${pkg.id === 'bbq' ? 'ein marokkanisches Barbecue-Abendessen' : 'ein traditioneller Couscous mit Arganöl'}, zubereitet vom Familienkoch mit über 40 Jahren Erfahrung. Eine vegetarische Variante ist möglich – sagen Sie uns einfach bei der Buchung Bescheid.`)}
        </p>
      )}
      {pkg.id === 'cruise' && (
        <p className="det-desc">
          {L(`We know port time is tight. Rather than a fixed departure slot, we organise your ride around your ship's arrival, disembarkation, port formalities, all-aboard time and traffic, and build in a time margin. These things are outside our control, so please tell us your all-aboard time when you book.`,
             `Quand on est en escale, chaque heure compte. Nous ne proposons donc pas de créneau fixe : la balade est organisée selon l’arrivée du navire, le débarquement, les formalités portuaires, l’heure de rembarquement et la circulation, avec une marge de temps. Ces éléments ne dépendent pas de nous : indiquez-nous votre heure de rembarquement lors de la réservation.`,
             `Beim Landgang zählt jede Stunde. Deshalb gibt es keinen festen Starttermin: Wir planen die Tour nach Ankunft des Schiffes, Ausschiffung, Hafenformalitäten, Alle-an-Bord-Zeit und Verkehr und lassen einen Zeitpuffer. Das liegt nicht in unserer Hand; nennen Sie uns daher bei der Buchung Ihre Alle-an-Bord-Zeit.`)}
        </p>
      )}
    </div>
  )
}

function GallerySection({ pkg, activeImg, setActiveImg }) {
  const ref = useScrollReveal()
  const L = useL()
  return (
    <div className="det-section fade-up" ref={ref}>
      <h2 className="det-section__title">{L('Gallery', 'Galerie', 'Galerie')}</h2>
      <div className="divider-line" />
      <div className="det-gallery">
        <div className="det-gallery__main">
          <img src={pkg.gallery[activeImg]} alt={`${pkg.name} — ${L('photo', 'photo', 'Foto')} ${activeImg + 1}`} />
        </div>
        <div className="det-gallery__thumbs">
          {pkg.gallery.map((src, i) => (
            <button
              key={i}
              className={`det-gallery__thumb ${i === activeImg ? 'det-gallery__thumb--active' : ''}`}
              onClick={() => setActiveImg(i)}
            >
              <img src={src} alt="" />
            </button>
          ))}
        </div>
      </div>
    
    </div>
  )
}

function HealthSection({ pkg }) {
  const ref = useScrollReveal()
  const L = useL()
  return (
    <div className="det-section fade-up" ref={ref}>
      <h2 className="det-section__title">{L('Health & Accessibility', 'Santé et accessibilité', 'Gesundheit & Barrierefreiheit')}</h2>
      <div className="divider-line" />
      <div className="det-health">
        {pkg.healthNotes.map(note => (
          <div key={note} className="det-health__item">
            <AlertTriangle size={14} color="var(--green-gold)" style={{ flexShrink: 0, marginTop: 2 }} />
            <span>{note}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function PricingCard({ pkg, onBook }) {
  const ref = useScrollReveal()
  const L = useL()
  const money = useMoney()
  return (
    <div className="det-card fade-up" ref={ref}>
      <div className="det-card__header">
        <span className="det-card__label">{L('Pricing', 'Tarifs', 'Preise')}</span>
        <span className="det-card__time">{pkg.time}</span>
      </div>
      <div className="det-card__prices">
        {[
          { label: L('Adult', 'Adulte', 'Erwachsene'),   price: money(pkg.prices.adult) },
          { label: L('Child', 'Enfant', 'Kind'),   price: money(pkg.prices.child) },
          { label: L('Infant', 'Bébé', 'Baby'),  price: L('Free', 'Gratuit', 'Kostenlos') },
        ].map(r => (
          <div key={r.label} className="det-card__price-row">
            <span>{r.label}</span><strong>{r.price}</strong>
          </div>
        ))}
      </div>
      <button className="btn-primary det-card__book" onClick={onBook}>
        <span>{L('Book Now', 'Réserver', 'Jetzt buchen')}</span>
      </button>
      
       <a href={`https://wa.me/212615726781?text=${encodeURIComponent(L('Hello, I would like to book the ', 'Bonjour, je souhaite réserver : ', 'Hallo, ich möchte buchen: ') + pkg.name + '.')}`}
        target="_blank"
        rel="noreferrer"
        className="btn-whatsapp det-card__wa"
      >
        {L('Book via WhatsApp', 'Réserver sur WhatsApp', 'Per WhatsApp buchen')}
      </a>
      <p className="det-card__note">
        {pkg.id === 'cruise'
          ? L(`Max ${pkg.maxGuests} guests per tour. Port taxi: €30 per vehicle, paid separately to the driver.`, `${pkg.maxGuests} voyageurs maximum par balade. Taxi depuis le port : 30 € par véhicule, réglé séparément au chauffeur.`, `Max. ${pkg.maxGuests} Gäste pro Tour. Taxi vom Hafen: 30 € pro Fahrzeug, separat beim Fahrer zu bezahlen.`)
          : L(`Max ${pkg.maxGuests} guests per tour. Transport included from the relevant Agadir hotels only.`, `${pkg.maxGuests} voyageurs maximum par balade. Transport inclus uniquement depuis les hôtels d’Agadir concernés.`, `Max. ${pkg.maxGuests} Gäste pro Tour. Transport nur ab den betreffenden Hotels in Agadir inklusive.`)}
      </p>
    </div>
  )
}

function IncludesCard({ pkg }) {
  const ref = useScrollReveal()
  const L = useL()
  return (
    <div className="det-card det-card--includes fade-up d2" ref={ref}>
      <div className="det-card__header">
        <span className="det-card__label">{L('What\'s Included', 'Ce qui est inclus', 'Das ist inklusive')}</span>
      </div>
      <ul className="det-inc__list">
        {pkg.includes.map(item => (
          <li key={item} className="det-inc__item det-inc__item--yes">
            <Check size={13} color="var(--green-deep)" style={{ flexShrink: 0, marginTop: 2 }} />
            <span>{item}</span>
          </li>
        ))}
      </ul>
      {pkg.excludes.length > 0 && (
        <>
          <div className="det-card__header" style={{ marginTop: '1.25rem', borderTop: '1px solid var(--sand-200)', paddingTop: '1.25rem' }}>
            <span className="det-card__label">{L('Not Included', 'Non inclus', 'Nicht inklusive')}</span>
          </div>
          <ul className="det-inc__list">
            {pkg.excludes.map(item => (
              <li key={item} className="det-inc__item det-inc__item--no">
                <X size={13} color="var(--terra-400)" style={{ flexShrink: 0, marginTop: 2 }} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}

function OtherExperiences({ others }) {
  const ref = useScrollReveal()
  const L = useL()
  return (
    <section className="det-others">
      <div className="container">
        <div className="det-others__header fade-up" ref={ref}>
          <span className="section-label">{L('Also Available', 'Également disponible', 'Ebenfalls verfügbar')}</span>
          <div className="divider-line" />
          <h2>{L('Other Experiences', 'Autres expériences', 'Weitere Erlebnisse')}</h2>
        </div>
        <div className="det-others__grid">
          {others.map((pkg, i) => (
            <OtherCard key={pkg.id} pkg={pkg} delay={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function OtherCard({ pkg, delay }) {
  const ref = useScrollReveal()
  const L = useL()
  const P = usePaths()
  return (
    <div className={`other-card fade-up d${delay + 1}`} ref={ref}>
      <div className="other-card__img">
        <img src={pkg.cardImage} alt={pkg.name} loading="lazy" />
        <div className="other-card__overlay" />
      </div>
      <div className="other-card__body">
        <p className="other-card__tag">{pkg.tagline}</p>
        <h3 className="other-card__name">{pkg.name}</h3>
        <p className="other-card__price">{L(`from €${pkg.prices.adult} per adult`, `dès ${pkg.prices.adult} € par adulte`, `ab ${pkg.prices.adult} € pro Erwachsenem`)}</p>
        <Link to={P.exp(pkg.id)} className="other-card__link">
          {L('View Details', 'Voir les détails', 'Details ansehen')} <ChevronRight size={13} />
        </Link>
      </div>
    </div>
  )
}