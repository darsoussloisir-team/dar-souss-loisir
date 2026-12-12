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
        {L(`Your guide meets you at your hotel reception in Agadir. The drive to our ranch in Aghroud Bensergao takes approximately ten minutes. Once at the ranch, your camel guide introduces you to your dromedary — domestic, calm, and yours alone for the ride.`,
           `Votre guide vous retrouve à la réception de votre hôtel à Agadir. Le trajet jusqu’à notre ranch d’Aghroud Bensergao dure environ dix minutes. Au ranch, votre guide vous présente votre dromadaire : un animal domestique, calme, qui sera le vôtre pour la balade.`,
           `Ihr Guide holt Sie an der Rezeption Ihres Hotels in Agadir ab. Die Fahrt zu unserer Ranch in Aghroud Bensergao dauert etwa zehn Minuten. Auf der Ranch stellt Ihnen Ihr Kamelführer Ihr Dromedar vor — zahm, ruhig und für die Tour ganz allein Ihres.`)}
      </p>
      <p className="det-desc">
        {L(`From the ranch you will cross the village of Aghroud, pass through an eucalyptus forest, and arrive at the mouth of the Souss Massa River — a major bird sanctuary. Depending on the tide, you may spot flamingos and migratory birds. Your guide will photograph the sunset for you on your own device.`,
           `Depuis le ranch, vous traversez le village d’Aghroud, passez par une forêt d’eucalyptus et arrivez à l’embouchure du Souss Massa, un important sanctuaire d’oiseaux. Selon la marée, vous pourrez apercevoir des flamants roses et des oiseaux migrateurs. Votre guide photographie le coucher de soleil pour vous avec votre propre appareil.`,
           `Von der Ranch aus durchqueren Sie das Dorf Aghroud, reiten durch einen Eukalyptuswald und erreichen die Mündung des Souss Massa — ein bedeutendes Vogelschutzgebiet. Je nach Gezeiten sehen Sie Flamingos und Zugvögel. Ihr Guide fotografiert den Sonnenuntergang für Sie mit Ihrem eigenen Gerät.`)}
      </p>
      {(pkg.id === 'bbq' || pkg.id === 'couscous') && (
        <p className="det-desc">
          {L(`On your return to the ranch, our family chef — a culinary professional with over 40 years of experience — will have prepared ${pkg.id === 'bbq' ? 'a full barbecue dinner' : 'a traditional couscous with argan oil'} for your group. Vegetarian options are available on request at the time of booking.`,
             `À votre retour au ranch, notre chef de famille — un professionnel de la cuisine avec plus de 40 ans d’expérience — aura préparé ${pkg.id === 'bbq' ? 'un dîner barbecue complet' : 'un couscous traditionnel à l’huile d’argan'} pour votre groupe. Des options végétariennes sont possibles sur demande lors de la réservation.`,
             `Wenn Sie zur Ranch zurückkehren, hat unser Familienkoch — ein Profi mit über 40 Jahren Erfahrung — ${pkg.id === 'bbq' ? 'ein komplettes Barbecue-Abendessen' : 'einen traditionellen Couscous mit Arganöl'} für Ihre Gruppe zubereitet. Vegetarische Optionen sind auf Anfrage bei der Buchung möglich.`)}
        </p>
      )}
      {pkg.id === 'cruise' && (
        <p className="det-desc">
          {L(`We know port time is tight. Rather than a fixed departure slot, we schedule your ride around your ship's arrival and all-aboard time, so you're never rushing back. If you'd like us to arrange your transfer from the port, just ask when you book — it's a flat rate paid directly on the day, with nothing added to the tour price.`,
             `Nous savons que le temps d’escale est court. Plutôt qu’un créneau fixe, nous organisons votre balade autour de l’arrivée de votre navire et de l’heure de rembarquement, pour que vous n’ayez pas à courir. Si vous souhaitez que nous organisions votre transfert depuis le port, demandez-le lors de la réservation : c’est un tarif fixe payé directement sur place, sans supplément sur le prix de l’excursion.`,
             `Wir wissen, dass die Zeit im Hafen knapp ist. Statt eines festen Abfahrtstermins planen wir Ihre Tour rund um die Ankunft Ihres Schiffes und die Alle-an-Bord-Zeit, damit Sie nicht hetzen müssen. Wenn wir Ihren Transfer vom Hafen organisieren sollen, fragen Sie einfach bei der Buchung: Es ist ein Festpreis, der direkt vor Ort bezahlt wird und nicht zum Tourpreis hinzukommt.`)}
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
        {L(`Max ${pkg.maxGuests} guests per tour. Hotel pickup from Agadir only.`, `${pkg.maxGuests} voyageurs maximum par balade. Prise en charge à l’hôtel à Agadir uniquement.`, `Max. ${pkg.maxGuests} Gäste pro Tour. Hotelabholung nur in Agadir.`)}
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